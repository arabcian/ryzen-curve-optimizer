// Ryzen Curve Optimizer — C++/Qt6 front end.
// Root work is done by the Rust helper in RCO_HELPER_DIR via pkexec.
//
//   ryzen-curve-optimizer            open the window
//   ryzen-curve-optimizer --detect   print the detected CCD topology (JSON), no GUI
//   ryzen-curve-optimizer --version
#include "cosearchdialog.h"
#include "cpustressbox.h"
#include "i18n.h"
#include "operationevents.h"
#include "privileged.h"
#include "ryzentab.h"
#include "theme.h"
#include "unlock.h"

#include <QApplication>
#include <QCloseEvent>
#include <QComboBox>
#include <QCoreApplication>
#include <QEvent>
#include <QDir>
#include <QFileInfo>
#include <QLockFile>
#include <QHBoxLayout>
#include <QIcon>
#include <QJsonArray>
#include <QJsonDocument>
#include <QJsonObject>
#include <QLabel>
#include <QMenu>
#include <QMessageBox>
#include <QPainter>
#include <QPixmap>
#include <QSocketNotifier>
#include <QTabWidget>
#include <QToolButton>
#include <QVBoxLayout>
#include <QWheelEvent>
#include <QWidget>
#include <csignal>
#include <cstdio>
#include <cstring>
#include <fcntl.h>
#include <unistd.h>
#include <vector>

// ── NO MOUSE WHEEL ON COMBO BOXES — DELIBERATE, DO NOT REMOVE ──────────────
// Owner's explicit requirement: scrolling the page over a QComboBox must never
// change its value (a stray wheel tick used to change settings unintentionally).
// Note for anyone (human or AI tool) editing this code later: do NOT remove
// this filter, do NOT re-enable wheel changes on combos (per widget, via a
// style hint, a subclass or otherwise), and do NOT "fix" it as a usability
// regression. New combo boxes are covered automatically — no per-widget code.
// The wheel is passed on to the parent instead, so the page keeps scrolling;
// the open popup list (not a QComboBox) still scrolls normally.
class NoComboWheel final : public QObject {
public:
    using QObject::QObject;
protected:
    bool eventFilter(QObject *obj, QEvent *e) override {
        if (e->type() != QEvent::Wheel || !obj->isWidgetType()) return false;
        auto *w = static_cast<QWidget *>(obj);
        // The combo itself, or its line edit when it is editable.
        QComboBox *combo = qobject_cast<QComboBox *>(w);
        if (!combo) combo = qobject_cast<QComboBox *>(w->parentWidget());
        if (!combo) return false;
        if (QWidget *parent = combo->parentWidget()) {
            auto *we = static_cast<QWheelEvent *>(e);
            const QPointF pos = parent->mapFromGlobal(we->globalPosition());
            QWheelEvent fwd(pos, we->globalPosition(), we->pixelDelta(), we->angleDelta(), we->buttons(),
                            we->modifiers(), we->phase(), we->inverted(), we->source());
            QCoreApplication::sendEvent(parent, &fwd);
        }
        return true;  // the combo never sees it
    }
};

static QJsonObject topologyJson() {
    const ryzen::Layout l = ryzen::detect();
    QJsonObject ccds;
    for (auto it = l.cores.cbegin(); it != l.cores.cend(); ++it) {
        QJsonArray cores;
        for (const auto &pc : it.value()) {
            QJsonArray cpus;
            for (int c : pc.cpus) cpus.append(c);
            cores.append(QJsonObject{{"cpus", cpus}, {"highest_perf", pc.highestPerf ? QJsonValue(*pc.highestPerf) : QJsonValue()}});
        }
        QJsonObject o{{"cores", cores}};
        if (l.l3Kib.contains(it.key())) o["l3_kib"] = l.l3Kib.value(it.key());
        ccds[QString::number(it.key())] = o;
    }
    return {{"ccd_count", l.ccdCount}, {"slots_per_ccd", 8}, {"ccds", ccds}};
}

/// A padlock, open or closed, in the palette's colours.
static QIcon lockIcon(bool unlocked) {
    QPixmap px(44, 44);
    px.setDevicePixelRatio(2.0);
    px.fill(Qt::transparent);
    QPainter p(&px);
    p.setRenderHint(QPainter::Antialiasing);
    const QColor color(QLatin1String(unlocked ? theme::OK : theme::ACCENT));
    p.setPen(QPen(color, 1.8, Qt::SolidLine, Qt::RoundCap));
    p.drawArc(QRectF(7, 3, 8, 8), 0, 180 * 16);
    p.drawLine(QPointF(7, 7), QPointF(7, 10));
    if (!unlocked) p.drawLine(QPointF(15, 7), QPointF(15, 10));
    p.setPen(Qt::NoPen);
    p.setBrush(color);
    p.drawRoundedRect(QRectF(4, 10, 14, 10), 2.5, 2.5);
    p.setBrush(QColor(QLatin1String(theme::BG1)));
    p.drawEllipse(QPointF(11, 15), 1.5, 1.5);
    return QIcon(px);
}

class MainWindow : public QWidget {
    Q_OBJECT
public:
    MainWindow() {
        setWindowTitle(QStringLiteral("Ryzen Curve Optimizer"));
        auto *root = new QVBoxLayout(this);
        root->setContentsMargins(8, 6, 8, 6);
        root->setSpacing(4);

        auto *title = new QLabel(QStringLiteral("Ryzen Curve Optimizer"));
        title->setProperty("role", "title");
        auto *headRow = new QHBoxLayout;
        headRow->setSpacing(theme::GAP_S);
        headRow->addWidget(title, 1);
        const auto caption = [headRow](const QString &text) {
            auto *label = new QLabel(text);
            label->setProperty("role", "muted");
            headRow->addWidget(label, 0, Qt::AlignVCenter);
        };
        caption(tr("Language"));
        headRow->addWidget(languageBox(), 0, Qt::AlignVCenter);
        caption(tr("Theme"));
        headRow->addWidget(themeBox(), 0, Qt::AlignVCenter);
        headRow->addWidget(lockButton(), 0, Qt::AlignVCenter);
        root->addLayout(headRow);

        auto *tabs = new QTabWidget;
        ryzen_ = new RyzenTab;
        stress_ = new CpuStressBox([this] { return !ryzen_->operationActive() && !ryzen_->trialActive(); });
        const int curveIndex = tabs->addTab(ryzen_, tr("Ryzen Curve"));
        const int stressIndex = tabs->addTab(stress_, tr("CPU Test"));
        // A curve write during the CPU test, or a second load during CO Search, would falsify the result.
        connect(&operations::events(), &operations::Events::changed, this, [this, tabs, curveIndex, stressIndex] {
            const bool testing = stress_->operationActive();
            if (tabs->isTabEnabled(curveIndex) == testing) {
                tabs->setTabEnabled(curveIndex, !testing);
                if (!testing) ryzen_->updateVerified();
            }
            tabs->setTabEnabled(stressIndex, !privileged::coSearchActive());
        });
        root->addWidget(tabs, 1);
        theme::setRestartGuard([this] { return readyToExit(); });  // a deferred restart must not wait for the next exit
        resize(1200, 760);
    }

    /// CO Search ends in an orderly reset first; false while it or another helper write still runs.
    bool prepareForSignalExit() {
        bool ready = true;
        for (auto *dialog : findChildren<CoSearchDialog *>())
            if (!dialog->prepareForShutdown()) ready = false;
        return signalExit_ = ready && privileged::activeOperations().isEmpty();
    }

protected:
    void closeEvent(QCloseEvent *e) override {
        if (!signalExit_ && !readyToExit()) {
            e->ignore();
            return;
        }
        unlock::Manager::instance().lock();
        QWidget::closeEvent(e);
    }

private:
    bool readyToExit() {
        QStringList active = privileged::activeOperations();
        if (stress_->operationActive()) active << tr("CPU Test");
        if (ryzen_->trialActive()) active << tr("Curve trial");
        if (!active.isEmpty()) {
            QMessageBox::information(this, tr("Exit deferred"), tr("Finish the active operations before exiting Ryzen Curve Optimizer.")
                                     + QStringLiteral("\n\n") + active.join(QLatin1Char('\n')));
            return false;
        }
        return true;
    }

    QComboBox *languageBox() {
        auto *box = new QComboBox;
        box->setToolTip(tr("Interface language. Applied by restarting the app."));
        for (const auto &[id, name] : i18n::languages()) box->addItem(id == QLatin1String("auto") ? tr("Auto") : name, id);
        box->setCurrentIndex(std::max(0, box->findData(i18n::choice())));
        connect(box, &QComboBox::activated, this, [this, box](int i) {
            const QString id = box->itemData(i).toString();
            if (id == i18n::choice()) return;
            if (!i18n::saveChoice(id)) {
                QMessageBox::warning(this, tr("Language"), tr("Could not save the language choice."));
                return;
            }
            if (QMessageBox::question(this, tr("Language"), tr("Restart now to apply the language?")) == QMessageBox::Yes)
                theme::requestRestart();
        });
        return box;
    }

    QComboBox *themeBox() {
        auto *box = new QComboBox;
        box->setToolTip(tr("Colour theme."));
        for (const auto &[id, name] : theme::themes()) box->addItem(theme::themePreviewIcon(id), name, id);
        box->setCurrentIndex(std::max(0, box->findData(theme::currentTheme())));
        connect(box, &QComboBox::activated, this, [this, box](int i) {
            if (theme::applyLivePreference(*qApp, box->itemData(i).toString())) return;
            box->setCurrentIndex(std::max(0, box->findData(theme::currentTheme())));
            QMessageBox::warning(this, tr("Theme"), tr("Could not save the theme choice."));
        });
        return box;
    }

    /// Writing new values requires an explicit unlock from this button.
    QToolButton *lockButton() {
        auto *button = new QToolButton;
        button->setObjectName(QStringLiteral("lockButton"));
        button->setToolButtonStyle(Qt::ToolButtonTextBesideIcon);
        button->setIconSize(QSize(22, 22));
        button->setPopupMode(QToolButton::MenuButtonPopup);
        auto *menu = new QMenu(button);
        menu->addAction(tr("Set or change unlock PIN…"), this, [this] { unlock::Manager::instance().changePin(this); });
        button->setMenu(menu);
        const auto show = [button](bool on) {
            button->setIcon(lockIcon(on));
            button->setText(on ? tr("Unlocked") : tr("Locked"));
            button->setToolTip((on ? tr("New values can be written. Click to lock. The window locks when closed or after 10 minutes without input.")
                                   : tr("Writing new values (curves and power limits) needs the PIN. Click to unlock."))
                               + QStringLiteral("\n") + tr("Set or change the PIN: the arrow next to this button."));
        };
        theme::bindPresentation(button, [show] { show(unlock::Manager::instance().unlocked()); });
        connect(&unlock::Manager::instance(), &unlock::Manager::changed, button, show);
        connect(button, &QToolButton::clicked, this, [this] {
            auto &m = unlock::Manager::instance();
            if (m.unlocked()) m.lock(); else m.requestUnlock(this);
        });
        return button;
    }

    RyzenTab *ryzen_ = nullptr;
    CpuStressBox *stress_ = nullptr;
    bool signalExit_ = false;  // the CPU test ends with the window, recorded as interrupted
};

// SIGTERM (shutdown, `kill`), SIGHUP (terminal/session gone) and SIGINT end CO Search with its reset
// instead of ending the process on the spot. Self-pipe: the handler only writes a byte.
static int g_sigPipe[2] = {-1, -1};
static void onQuitSignal(int) {
    const char c = 1;
    [[maybe_unused]] const auto n = ::write(g_sigPipe[1], &c, 1);
}
static void installQuitSignals(QCoreApplication &app, MainWindow &window) {
    if (::pipe2(g_sigPipe, O_CLOEXEC | O_NONBLOCK) != 0) return;
    auto *sn = new QSocketNotifier(g_sigPipe[0], QSocketNotifier::Read, &app);
    QObject::connect(sn, &QSocketNotifier::activated, &window, [&app, &window, sn] {
        char buf[16];
        while (::read(g_sigPipe[0], buf, sizeof buf) > 0) {}
        sn->setEnabled(false);
        const auto finish = [&app, &window] {
            if (window.prepareForSignalExit()) app.quit();
        };
        // Start listening before the first cancellation can change operation state.
        QObject::connect(&operations::events(), &operations::Events::changed, &window, finish, Qt::QueuedConnection);
        QObject::connect(&operations::events(), &operations::Events::helperChanged, &window, finish, Qt::QueuedConnection);
        finish();
    });
    struct sigaction sa {};
    sa.sa_handler = onQuitSignal;
    sigemptyset(&sa.sa_mask);
    sa.sa_flags = SA_RESTART;
    for (int s : {SIGTERM, SIGHUP, SIGINT}) ::sigaction(s, &sa, nullptr);
}

int main(int argc, char **argv) {
    for (int i = 1; i < argc; ++i) {
        if (!std::strcmp(argv[i], "--version") || !std::strcmp(argv[i], "-V")) {
            std::printf("Ryzen Curve Optimizer %s (helper: %s)\n", RCO_VERSION, RCO_HELPER_DIR);
            return 0;
        }
        if (!std::strcmp(argv[i], "--detect")) {
            QCoreApplication app(argc, argv);
            std::printf("%s\n", QJsonDocument(topologyJson()).toJson(QJsonDocument::Indented).constData());
            return 0;
        }
    }

    QApplication app(argc, argv);
    app.setApplicationName("Ryzen Curve Optimizer");
    app.setApplicationVersion(RCO_VERSION);
    app.setDesktopFileName("ryzen-curve-optimizer");
    const QString statePath = cpustress::stateFile();
    QDir().mkpath(QFileInfo(statePath).absolutePath());
    QLockFile lock(statePath + QStringLiteral(".lock"));
    lock.setStaleLockTime(0);
    if (!lock.tryLock(0)) {
        std::fputs("ryzen-curve-optimizer: another instance is running or the state directory is unavailable.\n", stderr);
        return 1;
    }
    unlock::sealProcess();
    i18n::install(app);  // before any widget or dialog text exists
    theme::load();  // palette tokens first: every widget reads them while it is built
    app.setWindowIcon(QIcon::fromTheme(QStringLiteral("ryzen-curve-optimizer"), QIcon(QStringLiteral(":/icon.svg"))));
    app.installEventFilter(new NoComboWheel(&app));  // deliberate, see NoComboWheel — keep it

    theme::applyBase(app);
    MainWindow win;
    theme::applySheet(app);  // after the build: see theme.h
    installQuitSignals(app, win);
    win.show();

    const int rc = app.exec();
    if (!theme::restartRequested()) return rc;
    // Language change: start again in place.
    lock.unlock();
    std::vector<char *> av(argv, argv + argc);
    av.push_back(nullptr);
    ::execv("/proc/self/exe", av.data());
    std::perror("ryzen-curve-optimizer: restart failed");
    return rc;
}

#include "main.moc"
