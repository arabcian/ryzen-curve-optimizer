// Isolated offscreen presentation and settings; no hardware access or real user config writes.
#include "../src/theme.h"
#include <QApplication>
#include <QDir>
#include <QElapsedTimer>
#include <QEvent>
#include <QLabel>
#include <QLineEdit>
#include <QFile>
#include <QSaveFile>
#include <QSettings>
#include <QStyle>
#include <QTemporaryDir>
#include <QThread>
#include <QByteArray>
#include <cstdio>
#define CHECK(x) do { if (!(x)) { std::fprintf(stderr, "Failed: %s\n", #x); return 1; } } while (false)
class StyleProbe final : public QLabel {
public:
    using QLabel::QLabel;
    int changes = 0;
protected:
    void changeEvent(QEvent *event) override {
        if (event->type() == QEvent::StyleChange) ++changes;
        QLabel::changeEvent(event);
    }
};

static bool storeTheme(const QString &id) {
    QSettings s(QSettings::IniFormat, QSettings::UserScope, QStringLiteral("ryzen-curve-optimizer"), QStringLiteral("gui"));
    s.setValue(QStringLiteral("theme"), id);
    s.sync();
    return s.status() == QSettings::NoError;
}

int main(int argc, char **argv) {
    QApplication app(argc, argv);
    QTemporaryDir tmp;
    CHECK(tmp.isValid());
    QSettings::setPath(QSettings::IniFormat, QSettings::UserScope, tmp.path());
    theme::load();
    theme::setRestartGuard([] { return false; });
    theme::requestRestart();
    CHECK(!theme::restartRequested());
    theme::setRestartGuard({});
    CHECK(storeTheme(QStringLiteral("oled-black"))); theme::load();
    CHECK(QByteArray(theme::BG0) == QByteArray("#000000"));
    const auto original = theme::paletteColors(QStringLiteral("graphite"));
    CHECK(original.size() == 19);
    const auto oled = theme::paletteColors(QStringLiteral("oled-black"));
    // An unknown saved theme, such as the former "custom", falls back to graphite.
    CHECK(storeTheme(QStringLiteral("custom")));
    theme::load();
    CHECK(theme::currentTheme() == QStringLiteral("graphite"));
    CHECK(theme::paletteColors(theme::currentTheme()) == original);
    const char *const address = theme::FG;
    for (int i=0; i<20; ++i) {
        CHECK(storeTheme(i%2 ? QStringLiteral("graphite") : QStringLiteral("oled-black")));
        theme::load(); CHECK(theme::FG == address);
        CHECK(QByteArray(theme::BG0) == (i%2 ? original[0] : oled[0]).toLatin1());
    }
    CHECK(theme::contrastRatio(QColor(Qt::black), QColor(Qt::white)) > 20.99);
    CHECK(theme::contrastRatio(QColor(Qt::black), QColor(Qt::black)) == 1.0);
    for (const auto &entry : theme::themes()) {
        const auto checks = theme::contrastChecks(theme::paletteColors(entry.first));
        CHECK(!checks.isEmpty());
        bool disabled = false;
        for (const auto &check : checks) {
            CHECK(check.ratio >= 1 && check.ratio <= 21.00001);
            if (check.exempt) disabled = true;
        }
        CHECK(disabled);
        const QColor accent(theme::paletteColors(entry.first).at(11));
        CHECK(theme::contrastRatio(theme::contrastingTextColor(accent), accent) >= 4.5);
    }
    auto lowContrast=original;
    for (int i : {8,9,10,11,12,13,14,15,17,18}) lowContrast[i]=lowContrast[2];
    const auto repaired=theme::repairPaletteContrast(lowContrast);
    CHECK(repaired.has_value());
    for (int i=0;i<8;++i) CHECK((*repaired)[i]==lowContrast[i]);
    CHECK((*repaired)[16]==lowContrast[16]);
    for (const auto &c:theme::contrastChecks(*repaired)) CHECK(c.exempt || c.ratio>=c.target);
    CHECK(theme::repairPaletteContrast(*repaired)==repaired);
    auto impossible=lowContrast;
    impossible[0]=QStringLiteral("#ffffff"); impossible[1]=QStringLiteral("#000000"); impossible[2]=QStringLiteral("#808080");
    CHECK(!theme::repairPaletteContrast(impossible));
    for (const auto &entry:theme::themes()) {
        for(const auto &c:theme::contrastChecks(theme::paletteColors(entry.first))) CHECK(c.exempt || c.ratio>=c.target);
    }
    theme::applyBase(app);
    theme::applySheet(app);
    CHECK(app.style()->pixelMetric(QStyle::PM_LayoutHorizontalSpacing) == 4);
    int revision = 0;
    QObject::connect(&theme::events(), &theme::ThemeEvents::themeChanged, &app, [&] { ++revision; });
    QLabel label;
    QLineEdit draft;
    draft.setText(QStringLiteral("unchanged")); draft.setSelection(1,3);
    int calls=0; int nestedRejected=0;
    theme::bindPresentation(&label,[&] {
        ++calls; theme::setSheet(&label,QStringLiteral("color:%1").arg(theme::WARN));
        if(calls>1 && !theme::applyLivePreference(app,QStringLiteral("graphite"))) ++nestedRejected;
    });
    auto settingsBytes=[&] {
        QSettings s(QSettings::IniFormat,QSettings::UserScope,QStringLiteral("ryzen-curve-optimizer"),QStringLiteral("gui"));
        QFile f(s.fileName()); return f.open(QIODevice::ReadOnly)?f.readAll():QByteArray{};
    };
    CHECK(!settingsBytes().isEmpty());
    const int initial=revision;
    for (int i=0;i<20;++i) {
        const QString id=i%2?QStringLiteral("graphite"):QStringLiteral("pastel-mint-cream");
        CHECK(theme::applyLivePreference(app,id)); app.processEvents();
        CHECK(label.styleSheet()==QStringLiteral("color:%1").arg(theme::WARN));
        CHECK(draft.text()==QStringLiteral("unchanged") && draft.selectionStart()==1 && draft.selectedText()==QStringLiteral("nch"));
        CHECK(revision==initial+i+1);
    }
    CHECK(calls==21 && nestedRejected==20);
    int deletedCalls=0;
    auto *deleted=new QLabel;
    theme::bindPresentation(deleted,[&]{++deletedCalls;}); delete deleted;
    CHECK(theme::applyLivePreference(app,QStringLiteral("oled-black")) && deletedCalls==1);
    CHECK(!theme::restartRequested());
    // Normal-shell preference APIs use the same snapshot as the visible palette.
    QWidget bound;
    int oldBinding=0, newBinding=0;
    theme::setLiveSheet(&bound,[&]{++oldBinding; return QStringLiteral("color:%1").arg(theme::WARN);});
    theme::setLiveSheet(&bound,[&]{++newBinding; return QStringLiteral("color:%1").arg(theme::OK);});
    const auto children=bound.children().size();
    draft.setText(QStringLiteral("draft")); draft.end(false); draft.insert(QStringLiteral(" edit"));
    CHECK(draft.isUndoAvailable());
    for(int i=0;i<20;++i) {
        const auto id=i%2?QStringLiteral("graphite"):QStringLiteral("pastel-mint-cream");
        CHECK(theme::applyLivePreference(app,id));
        CHECK(theme::currentTheme()==id);
        QSettings s(QSettings::IniFormat,QSettings::UserScope,QStringLiteral("ryzen-curve-optimizer"),QStringLiteral("gui"));
        CHECK(s.value(QStringLiteral("theme")).toString()==id);
        CHECK(bound.styleSheet()==QStringLiteral("color:%1").arg(theme::OK));
        CHECK(bound.children().size()==children && draft.text()==QStringLiteral("draft edit"));
    }
    CHECK(oldBinding==1 && newBinding==21);
    draft.undo(); CHECK(draft.text()==QStringLiteral("draft"));
    // Depth used to multiply StyleChange deliveries on each switch. Check
    // work, not wall time, so this also runs on slow CI hosts.
    {
        QWidget root;
        QWidget *parent = &root;
        for (int i = 0; i < 12; ++i) parent = new QWidget(parent);
        StyleProbe leaf(parent);
        leaf.setText(QStringLiteral("nested"));
        root.show();
        app.processEvents();
        leaf.changes = 0;
        const auto previous = revision;
        CHECK(theme::applyLivePreference(app, theme::currentTheme()));
        CHECK(leaf.changes == 0 && revision == previous);
        CHECK(theme::applyLivePreference(app, QStringLiteral("oled-black")));
        app.processEvents();
        CHECK(revision == previous + 1);
        CHECK(leaf.changes > 0 && leaf.changes <= 4);
        CHECK(leaf.palette().windowText().color() == QColor(oled[8]));
    }
    const auto committed=settingsBytes(); const auto committedRevision=revision;
    CHECK(!theme::applyLivePreference(app,QStringLiteral("not-a-theme")));
    CHECK(settingsBytes()==committed && revision==committedRevision);
    CHECK(theme::currentTheme()==QStringLiteral("oled-black") && QByteArray(theme::BG0)==oled[0].toLatin1());
    CHECK(!theme::restartRequested());

    const QString configDir = tmp.filePath(QStringLiteral("config"));
    const QString dataDir = tmp.filePath(QStringLiteral("data"));
    CHECK(QDir().mkpath(configDir));
    CHECK(QDir().mkpath(dataDir + QStringLiteral("/color-schemes")));
    qputenv("XDG_CONFIG_HOME", QFile::encodeName(configDir));
    qputenv("XDG_CONFIG_DIRS", QFile::encodeName(configDir));
    qputenv("XDG_DATA_HOME", QFile::encodeName(dataDir));
    qputenv("XDG_DATA_DIRS", QFile::encodeName(dataDir));
    qunsetenv("KDE_FULL_SESSION");
    const QString plasma = QStringLiteral("plasma");
    const auto hasPlasma = [&] {
        for (const auto &entry : theme::themes()) if (entry.first == plasma) return true;
        return false;
    };
    qputenv("XDG_CURRENT_DESKTOP", "GNOME");
    CHECK(!hasPlasma() && !theme::applyLivePreference(app, plasma));
    qputenv("XDG_CURRENT_DESKTOP", "KDE:Plasma");
    CHECK(hasPlasma());
    const QString globals = configDir + QStringLiteral("/kdeglobals");
    const auto write = [](const QString &path, const QByteArray &contents) {
        QSaveFile file(path);
        return file.open(QIODevice::WriteOnly) && file.write(contents) == contents.size() && file.commit();
    };
    CHECK(write(dataDir + QStringLiteral("/color-schemes/TestDark.colors"),
        "[Colors:Window]\nBackgroundNormal=24,25,26\nForegroundNormal=240,241,242\n"
        "[Colors:Selection]\nBackgroundNormal=115,196,232\n"));
    CHECK(write(globals, "[General]\nColorScheme=TestDark\nAccentColor=0,0,0,0\n"));
    CHECK(theme::applyLivePreference(app, plasma));
    theme::load();
    CHECK(theme::currentTheme() == plasma);
    CHECK(QByteArray(theme::BG0) == "#18191a" && QByteArray(theme::ACCENT) == "#73c4e8");
    const QByteArray followSettings = settingsBytes();
    const auto waitFor = [&](auto ready, int timeout = 3000) {
        QElapsedTimer timer;
        timer.start();
        do {
            app.processEvents();
            if (ready()) return true;
            QThread::msleep(10);
        } while (timer.elapsed() < timeout);
        return false;
    };
    CHECK(write(globals, "[General]\nColorScheme=TestDark\nAccentColor=190,210,145\n"));
    CHECK(waitFor([] { return QByteArray(theme::ACCENT) == "#bed291"; }));
    const int darkRevision = revision;
    CHECK(write(globals,
        "[General]\nColorScheme=TestDark\nAccentColor=61,174,233\n"
        "[Colors:Window]\nBackgroundNormal=245,246,247\nForegroundNormal=28,29,30\n"
        "[Colors:View]\nBackgroundNormal=255,255,255\n"
        "[Colors:Selection]\nBackgroundNormal=100,120,140\n"));
    CHECK(waitFor([] { return QByteArray(theme::BG0) == "#f5f6f7"; }));
    CHECK(revision == darkRevision + 1 && settingsBytes() == followSettings);
    CHECK(app.palette().window().color() == QColor("#f5f6f7"));
    CHECK(theme::contrastRatio(QColor(theme::ACCENT), QColor(theme::BG0)) >= 4.5);
    CHECK(draft.text() == QStringLiteral("draft"));
    CHECK(theme::applyLivePreference(app, QStringLiteral("graphite")));
    const int fixedRevision = revision;
    CHECK(write(globals, "[General]\nColorScheme=TestDark\n"));
    CHECK(!waitFor([&] { return revision != fixedRevision; }, 400));
    CHECK(QByteArray(theme::BG0) == original.at(0).toLatin1());
    return 0;
}
