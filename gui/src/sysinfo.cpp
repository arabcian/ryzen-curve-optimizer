#include "sysinfo.h"

#include <QDir>
#include <QFile>
#include <algorithm>
#include <ctime>

namespace sysinfo {

Opt dmi(const QString &field) {
    // Field names are fixed identifiers (bios_version, ...): never a path.
    if (field.isEmpty() || field.contains(QLatin1Char('/'))) return std::nullopt;
    QFile f(QStringLiteral("/sys/class/dmi/id/") + field);
    if (!f.open(QIODevice::ReadOnly)) return std::nullopt;
    const QString v = QString::fromUtf8(f.read(256)).trimmed();
    return v.isEmpty() ? std::nullopt : Opt(v);
}

Opt cpuModel() {
    QFile f(QStringLiteral("/proc/cpuinfo"));
    if (!f.open(QIODevice::ReadOnly)) return std::nullopt;
    const QByteArray head = f.read(8192);  // the first processor block is enough
    for (const QByteArray &line : head.split('\n')) {
        if (!line.startsWith("model name")) continue;
        const int colon = line.indexOf(':');
        if (colon < 0) continue;
        const QString v = QString::fromUtf8(line.mid(colon + 1)).trimmed();
        if (!v.isEmpty()) return v;
    }
    return std::nullopt;
}

std::optional<double> cpuTempC() {
    const auto read = [](const QString &path) {
        QFile f(path);
        return f.open(QIODevice::ReadOnly) ? f.read(32).trimmed() : QByteArray();
    };
    const QDir hwmon(QStringLiteral("/sys/class/hwmon"));
    for (const QString &chip : hwmon.entryList(QDir::Dirs | QDir::NoDotAndDotDot | QDir::System)) {
        const QByteArray name = read(hwmon.filePath(chip) + QStringLiteral("/name"));
        if (name != "k10temp" && name != "zenpower") continue;
        bool ok = false;
        const double milli = read(hwmon.filePath(chip) + QStringLiteral("/temp1_input")).toDouble(&ok);
        if (ok) return milli / 1000;
    }
    return std::nullopt;
}

std::chrono::milliseconds presentationClock() {
    timespec ts{};
    if (::clock_gettime(CLOCK_BOOTTIME, &ts) != 0) return std::chrono::duration_cast<std::chrono::milliseconds>(std::chrono::steady_clock::now().time_since_epoch());
    return std::chrono::duration_cast<std::chrono::milliseconds>(std::chrono::seconds(ts.tv_sec) + std::chrono::nanoseconds(ts.tv_nsec));
}

qint64 suspendOffsetNs() {
    timespec before{}, boot{}, after{};
    if (::clock_gettime(CLOCK_MONOTONIC, &before) != 0 ||
        ::clock_gettime(CLOCK_BOOTTIME, &boot) != 0 ||
        ::clock_gettime(CLOCK_MONOTONIC, &after) != 0) return -1;
    const auto ns = [](const timespec &t) { return qint64(t.tv_sec) * 1000000000LL + t.tv_nsec; };
    const auto samplingNs = ns(after) - ns(before);
    // A deschedule or suspend between the clock reads makes this sample ambiguous.
    if (samplingNs < 0 || samplingNs > 10000000) return -1;
    return std::max(0LL, ns(boot) - ns(before) - samplingNs / 2);
}

}  // namespace sysinfo
