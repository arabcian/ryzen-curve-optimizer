#pragma once
// Bounded reads and atomic writes of this program's own records. Links, special files and files that
// change while they are read are refused.
#include <QByteArray>
#include <QJsonObject>
#include <QString>
#include <optional>

namespace diagsrc {
std::optional<QByteArray> readRecord(const QString &path, qint64 limit);
QJsonObject loadJson(const QString &path, qint64 limit = 1 << 20, bool *missing = nullptr, bool *validObject = nullptr);
/// Empty on success, else what went wrong.
QString saveJson(const QString &path, const QJsonObject &o);
}
