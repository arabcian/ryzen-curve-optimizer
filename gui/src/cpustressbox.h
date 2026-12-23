#pragma once
#include "cpustress.h"

#include <QElapsedTimer>
#include <QHash>
#include <QJsonObject>
#include <QWidget>
#include <functional>

class QCheckBox;
class QComboBox;
class QLabel;
class QProcess;
class QPushButton;
class QSpinBox;
class QTimer;
class QTreeWidget;

class CpuStressBox : public QWidget {
    Q_OBJECT
public:
    explicit CpuStressBox(std::function<bool()> canStart, QWidget *parent = nullptr);
    ~CpuStressBox() override;
    bool operationActive() const { return proc_ || starting_ || settling_; }
    static QString loadName(const QString &load);

Q_SIGNALS:
    void alert(const QString &title, const QString &message);

private:
    double tempMin_ = 1e9, tempMax_ = -1e9;  // CPU temperature range seen during the running test
    void start();
    void launch();
    void scanKernel(std::function<void(bool ok, const QJsonArray &events, double last)> then);
    /// A new kernel event: machine checks and lockups count against the test.
    void onFault(const QJsonObject &e);
    void readOutput();
    void finished(int exitCode, bool crashed);
    void conclude(int exitCode, bool crashed, qint64 seconds);
    QJsonObject record(const QString &verdict) const;
    void tick();
    void fill();
    void fillDurations();
    void loadChanged();
    void setIdle(bool idle);
    void note(const QString &text, const char *color);
    static QString loadTip(const QString &load);
    QString cpuName(int cpu) const;
    QString cpuList(const QList<int> &cpus) const;
    int totalSeconds() const;

    std::function<bool()> canStart_;
    QString program_;
    cpustress::Info info_;
    QComboBox *mode_ = nullptr, *load_ = nullptr, *duration_ = nullptr;
    QSpinBox *cycles_ = nullptr;
    QLabel *cyclesLabel_ = nullptr, *durationLabel_ = nullptr, *status_ = nullptr, *klogNote_ = nullptr;
    QCheckBox *transitions_ = nullptr;
    QPushButton *run_ = nullptr;
    QTreeWidget *results_ = nullptr;
    QProcess *proc_ = nullptr;
    QTimer *ticker_ = nullptr;
    QElapsedTimer elapsed_;
    QByteArray partial_;
    cpustress::Run run_state_;
    cpustress::Plan plan_;
    cpustress::Mode runMode_ = cpustress::Mode::PerCore;
    QString load_name_, curve_, profileHash_;
    QJsonObject curveRecord_;  // curvestate::record at the start: fingerprint and values of the curve under test
    QHash<int, std::pair<int, int>> coreOf_;  // logical CPU -> (CCD, core slot), the keys of the Curve Optimizer values
    qint64 id_ = 0;
    int durationKind_ = -1;  // which list duration_ holds: 0 whole run, 1 per core
    int seconds_ = 0, cycles_n_ = 1, faults_ = 0;
    QList<int> faultCpus_;
    double kmsgSeq_ = 0;  // last kernel log record before the test
    bool cancelled_ = false, settling_ = false, kernelLive_ = true, starting_ = false;
};
