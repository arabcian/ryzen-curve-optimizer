#pragma once
// What the curve tools read of the machine: CPU model, DMI fields, CPU temperature and the boot clock.
#include <QString>
#include <chrono>
#include <optional>

namespace sysinfo {
using Opt = std::optional<QString>;
/// Raw /sys/class/dmi/id/<field>, trimmed; empty when missing or unreadable.
Opt dmi(const QString &field);
/// "model name" of the first processor in /proc/cpuinfo.
Opt cpuModel();
/// Tctl of the k10temp / zenpower sensor in °C.
std::optional<double> cpuTempC();
/// CLOCK_BOOTTIME: includes suspend.
std::chrono::milliseconds presentationClock();
/// CLOCK_BOOTTIME - CLOCK_MONOTONIC: the time spent suspended since boot, or -1 when it could not be sampled.
qint64 suspendOffsetNs();
}
