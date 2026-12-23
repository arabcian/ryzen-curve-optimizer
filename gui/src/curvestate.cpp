#include "curvestate.h"

#include <QFile>
#include <QFileInfo>
#include <QDateTime>
#include <QJsonDocument>
#include <QJsonObject>

#include <algorithm>

namespace curvestate {

static const char *JOURNAL = "/var/lib/ryzen-curve-optimizer/oc-journal.jsonl";

static QString bootId() {
    QFile f(QStringLiteral("/proc/sys/kernel/random/boot_id"));
    return f.open(QIODevice::ReadOnly) ? QString::fromLatin1(f.readAll()).trimmed() : QString();
}

QJsonObject record(const QString &group) {
    const QJsonObject stock{{"state", QStringLiteral("stock")}};
    if (group != QLatin1String("cpu")) return stock;
    const QFileInfo localState(QStringLiteral("/run/ryzen-curve-optimizer/co-state.json"));
    const QFileInfo centurionState(QStringLiteral("/run/centurion/co-state.json"));
    if (centurionState.exists() && (!localState.exists() || centurionState.lastModified() >= localState.lastModified()))
        return {{"state", QStringLiteral("external")}};
    QFile f(QString::fromLatin1(JOURNAL));
    if (!f.open(QIODevice::ReadOnly) || f.size() > (1 << 20)) return stock;
    struct Rec { qint64 t; QJsonObject curve; };
    QList<Rec> recs;
    const QString boot = bootId();
    for (const QByteArray &line : f.readAll().split('\n')) {
        const QJsonObject o = QJsonDocument::fromJson(line).object();
        if (o.isEmpty() || o.value("boot").toString() != boot || o.value("kind").toString() == QLatin1String("gpu_curve")) continue;
        QString st = o.value("state").toString();
        if (st == QLatin1String("reset")) st = QStringLiteral("stock");
        QJsonObject curve{{"state", st}, {"kind", o.value("kind")}};
        if (const QString fp = o.value("fp").toString(); fp.size() == 8 && st != QLatin1String("stock")) curve["fp"] = fp;
        if (const QJsonValue v = o.value("values"); !v.isUndefined() && !v.isNull()) curve["values"] = v;
        recs.append({o.value("t").toInteger(), curve});
    }
    std::stable_sort(recs.begin(), recs.end(), [](const Rec &a, const Rec &b) { return a.t < b.t; });
    return recs.isEmpty() ? stock : recs.last().curve;
}

QString current(const QString &group) { return record(group).value("state").toString(); }

}  // namespace curvestate
