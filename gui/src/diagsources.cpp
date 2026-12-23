#include "diagsources.h"

#include <QCoreApplication>
#include <QDir>
#include <QFile>
#include <QFileDevice>
#include <QFileInfo>
#include <QJsonDocument>
#include <QSaveFile>
#include <cerrno>
#include <fcntl.h>
#include <sys/stat.h>
#include <unistd.h>

namespace diagsrc {

static QString tr(const char *s) { return QCoreApplication::translate("diagsrc", s); }

static bool openRegular(QFile &f, const QString &path, bool *missing) {
    const QByteArray encoded = QFile::encodeName(path);
    const int fd = ::open(encoded.constData(), O_RDONLY | O_CLOEXEC | O_NONBLOCK | O_NOFOLLOW);
    if (missing) *missing = fd < 0 && errno == ENOENT;
    if (fd < 0) return false;
    struct stat st{};
    if (::fstat(fd, &st) != 0 || !S_ISREG(st.st_mode) || !f.open(fd, QIODevice::ReadOnly, QFileDevice::AutoCloseHandle)) {
        ::close(fd); return false;
    }
    return true;
}

static bool sameVersion(const struct stat &before, const struct stat &after) {
    return before.st_size == after.st_size
        && before.st_mtim.tv_sec == after.st_mtim.tv_sec && before.st_mtim.tv_nsec == after.st_mtim.tv_nsec
        && before.st_ctim.tv_sec == after.st_ctim.tv_sec && before.st_ctim.tv_nsec == after.st_ctim.tv_nsec;
}

static std::optional<QByteArray> readRecordImpl(const QString &path, qint64 limit, bool *missing) {
    if (missing) *missing = false;
    QFile f;
    if (limit < 0 || limit > (32LL << 20) || !openRegular(f, path, missing)) return std::nullopt;
    struct stat before{}, after{};
    if (::fstat(f.handle(), &before) != 0 || before.st_size < 0 || before.st_size > limit) return std::nullopt;
    const auto data = f.read(limit + 1);
    if (f.error() != QFileDevice::NoError || data.size() != before.st_size || !f.atEnd()
        || ::fstat(f.handle(), &after) != 0 || !sameVersion(before, after)) {
        return std::nullopt;
    }
    return data;
}

std::optional<QByteArray> readRecord(const QString &path, qint64 limit) {
    return readRecordImpl(path, limit, nullptr);
}

QJsonObject loadJson(const QString &path, qint64 limit, bool *missing, bool *validObject) {
    const auto data = readRecordImpl(path, limit, missing);
    const auto document = data ? QJsonDocument::fromJson(*data) : QJsonDocument{};
    if (validObject) *validObject = document.isObject();
    return document.object();
}

QString saveJson(const QString &path, const QJsonObject &o) {
    const QByteArray b = QJsonDocument(o).toJson(QJsonDocument::Compact);
    if (b.size() > (1 << 20)) return tr("record too large");
    if (!QDir().mkpath(QFileInfo(path).absolutePath())) return tr("cannot create %1").arg(QFileInfo(path).absolutePath());
    QSaveFile f(path);
    if (!f.open(QIODevice::WriteOnly)) return f.errorString();
    if (!f.setPermissions(QFileDevice::ReadOwner | QFileDevice::WriteOwner) || f.write(b) != b.size() || !f.commit())
        return tr("could not write %1").arg(path);
    return {};
}

}  // namespace diagsrc
