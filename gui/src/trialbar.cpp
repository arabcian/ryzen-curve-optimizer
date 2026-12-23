#include "operationevents.h"
#include "trialbar.h"
#include "theme.h"
#include <QCheckBox>
#include <QHBoxLayout>
#include <QLabel>
#include <QPushButton>
#include <QSettings>
#include <QStandardPaths>
#include <QTimer>
#include <ctime>
#include <utility>

static std::function<qint64()> &clockOverride() {
    static std::function<qint64()> f;
    return f;
}

void TrialBar::setClockForTest(std::function<qint64()> clock) { clockOverride() = std::move(clock); }

qint64 TrialBar::nowMs() {
    if (clockOverride()) return clockOverride()();
    timespec now{};
    if (::clock_gettime(CLOCK_BOOTTIME, &now) != 0) return -1;
    return qint64(now.tv_sec) * 1000 + now.tv_nsec / 1000000;
}

static QSettings guiIni() {
    return QSettings(QStandardPaths::writableLocation(QStandardPaths::GenericConfigLocation) + QStringLiteral("/ryzen-curve-optimizer/gui.ini"),
                     QSettings::IniFormat);
}

TrialBar::TrialBar(const QString &key, QWidget *parent) : QFrame(parent), key_(key) {
    setObjectName("trialBar");
    auto *h = new QHBoxLayout(this);
    h->setContentsMargins(6, 2, 6, 2);
    on_ = new QCheckBox(tr("Trial apply"));
    on_->setToolTip(tr("The helper restores the previous curve when the trial expires unless you press Keep."));
    on_->setChecked(guiIni().value(key_, false).toBool());
    connect(on_, &QCheckBox::toggled, this, [this](bool value) {
        guiIni().setValue(key_, value);
        // Unticking during a trial is not a Keep: only the Keep button keeps the tested setting.
        if (!value && running()) finish(false);
    });
    h->addWidget(on_);
    text_ = new QLabel;
    text_->setTextFormat(Qt::PlainText);
    h->addWidget(text_, 1);
    keep_ = new QPushButton(tr("Keep"));
    keep_->setObjectName("btnAccent");
    revert_ = new QPushButton(tr("Revert now"));
    for (QPushButton *b : {keep_, revert_}) { b->setObjectName(b == keep_ ? "btnAccent" : "btnMini"); b->hide(); h->addWidget(b); }
    connect(keep_, &QPushButton::clicked, this, [this] { finish(true); });
    connect(revert_, &QPushButton::clicked, this, [this] { finish(false); });
    timer_ = new QTimer(this);
    timer_->setInterval(1000);
    connect(timer_, &QTimer::timeout, this, &TrialBar::updateCountdown);
}

bool TrialBar::wanted() const { return on_->isChecked(); }
bool TrialBar::running() const { return timer_->isActive(); }

void TrialBar::offerManaged(qint64 deadlineMs, std::function<void(Decision)> decide) {
    deadlineMs_ = deadlineMs;
    decide_ = std::move(decide);
    theme::setLiveSheet(text_, [] { return QStringLiteral("color:%1;font-weight:700;").arg(theme::WARN); });
    keep_->show();
    revert_->show();
    timer_->start();
    operations::notifyChanged();
    updateCountdown();
}

void TrialBar::showManagedResult(const QString &text, bool ok) {
    theme::setLiveSheet(text_, [ok] { return QStringLiteral("color:%1;").arg(ok ? theme::OK : theme::WARN); });
    text_->setText(text);
}

void TrialBar::updateCountdown() {
    if (!running()) return;
    const qint64 now = nowMs();
    if (now < 0) {
        text_->setText(tr("Trial active. The helper will restore the previous curve at expiry."));
        return;
    }
    const qint64 remaining = deadlineMs_ - now;
    if (remaining <= 0) {
        auto decide = std::exchange(decide_, {});
        endCountdown();
        text_->setText(tr("Trial expired. Checking restoration…"));
        decide(Decision::Expired);
        return;
    }
    text_->setText(tr("Testing — previous curve restored in %1 s unless you keep it.").arg((remaining + 999) / 1000));
}

void TrialBar::endCountdown() {
    timer_->stop();
    keep_->hide();
    revert_->hide();
    operations::notifyChanged();
}

void TrialBar::cancel() {
    if (!running()) return;
    decide_ = {};
    endCountdown();
    text_->clear();
}

void TrialBar::finish(bool keep) {
    if (!running()) return;  // one decision per trial: Keep, Revert, untick and expiry cannot both run
    auto decide = std::exchange(decide_, {});
    endCountdown();
    text_->setText(keep ? tr("Keep requested; see the curve panel for the result.")
                        : tr("Revert requested; see the curve panel for the result."));
    decide(keep ? Decision::Keep : Decision::Revert);
}
