// TrialBar decisions with a fake CLOCK_BOOTTIME (findings 01 and 04).
#include "../src/trialbar.h"
#include <QApplication>
#include <QCheckBox>
#include <QPushButton>
#include <QSettings>
#include <QStandardPaths>
#include <QTemporaryDir>
#include <QTimer>
#include <cstdio>

static int failures = 0;
#define CHECK(c) do { if (!(c)) { std::fprintf(stderr, "FAIL %s:%d %s\n", __FILE__, __LINE__, #c); ++failures; } } while (0)

static qint64 fakeNow = 1'000'000;

static void tick(TrialBar &bar) { QMetaObject::invokeMethod(bar.findChild<QTimer *>(), "timeout"); }

int main(int argc, char **argv) {
    qputenv("QT_QPA_PLATFORM", "offscreen");
    QTemporaryDir home;
    qputenv("XDG_CONFIG_HOME", home.path().toUtf8());
    QApplication app(argc, argv);
    TrialBar::setClockForTest([] { return fakeNow; });

    // 01: unticking requests Revert, once.
    {
        TrialBar bar(QStringLiteral("test/helper"));
        auto *box = bar.findChild<QCheckBox *>();
        box->setChecked(true);
        QList<TrialBar::Decision> got;
        bar.offerManaged(fakeNow + 30'000, [&](TrialBar::Decision d) { got << d; });
        box->setChecked(false);
        CHECK(got.size() == 1 && got.first() == TrialBar::Decision::Revert);
        fakeNow += 60'000; tick(bar);
        CHECK(got.size() == 1);
    }
    // 01 Keep and time-out racing: only one decision is processed.
    {
        TrialBar bar(QStringLiteral("test/race"));
        QList<TrialBar::Decision> got;
        bar.offerManaged(fakeNow + 30'000, [&](TrialBar::Decision d) { got << d; });
        QPushButton *keep = nullptr;
        for (auto *b : bar.findChildren<QPushButton *>()) if (b->text() == QStringLiteral("Keep")) keep = b;
        CHECK(keep);
        if (keep) keep->click();
        fakeNow += 31'000; tick(bar);
        CHECK(got == QList{TrialBar::Decision::Keep});
        CHECK(!bar.running());
    }
    // 04: 35 s pass while the GUI delivers a single tick (frozen event loop or suspend): expired at once, one time.
    {
        TrialBar bar(QStringLiteral("test/clock"));
        QList<TrialBar::Decision> got;
        bar.offerManaged(fakeNow + 30'000, [&](TrialBar::Decision d) { got << d; });
        fakeNow += 35'000;
        tick(bar);
        CHECK(!bar.running());
        tick(bar);
        CHECK(got == QList{TrialBar::Decision::Expired});
    }
    // 04: ticks that arrive faster than real time do not shorten the trial either.
    {
        TrialBar bar(QStringLiteral("test/fast"));
        QList<TrialBar::Decision> got;
        bar.offerManaged(fakeNow + 30'000, [&](TrialBar::Decision d) { got << d; });
        for (int i = 0; i < 40; ++i) tick(bar);
        CHECK(got.isEmpty());
        CHECK(bar.running());
    }
    if (failures) { std::fprintf(stderr, "%d failure(s)\n", failures); return 1; }
    std::puts("trialbar: ok");
    return 0;
}
