#include "livetiles.h"
#include "theme.h"

#include <QLinearGradient>
#include <QPainter>
#include <QPainterPath>

#include <algorithm>
#include <cmath>
#include <limits>
#include <utility>

namespace livetiles {

Sparkline::Sparkline(QWidget *parent)
    : QWidget(parent), warn_(std::numeric_limits<double>::infinity()), danger_(std::numeric_limits<double>::infinity()) {
    setSizePolicy(QSizePolicy::Ignored, QSizePolicy::Expanding);
    setAttribute(Qt::WA_TransparentForMouseEvents);
}

QSize Sparkline::minimumSizeHint() const { return {0, std::max(20, fontMetrics().height() + 4)}; }
QSize Sparkline::sizeHint() const { return {60, minimumSizeHint().height()}; }

void Sparkline::push(std::optional<double> value) {
    // Keep the history, but never present the old endpoint as a live reading.
    if (!value || !std::isfinite(*value)) {
        if (!isHidden()) hide();
        return;
    }
    if (isHidden() && parentWidget()) show();
    values_.append(*value);
    while (values_.size() > history_) values_.removeFirst();
    update();
}

void Sparkline::paintEvent(QPaintEvent *) {
    if (values_.isEmpty()) return;
    double lo = values_.first(), hi = lo;
    for (double v : std::as_const(values_)) { lo = std::min(lo, v); hi = std::max(hi, v); }
    // A flat reading draws a level line in the middle instead of noise blown up to full height.
    const double span = std::max(hi - lo, std::max(1.0, std::abs(hi) * 0.05));
    const double mid = (hi + lo) / 2;
    const QRectF r = QRectF(rect()).adjusted(3, 3, -3, -3);
    QPainter p(this);
    p.setRenderHint(QPainter::Antialiasing);
    if (r.width() <= 0 || r.height() <= 0) return;
    QPainterPath path;
    for (int i = 0; i < values_.size(); ++i) {
        const double x = r.right() - r.width() * (values_.size() - 1 - i) / (history_ - 1);
        const double y = r.center().y() - (values_.at(i) - mid) / span * r.height();
        if (i == 0) path.moveTo(x, y); else path.lineTo(x, y);
    }
    const double last = values_.last();
    const QColor ink(last >= danger_ ? theme::DANGER : last >= warn_ ? theme::WARN : theme::ACCENT);
    const QPointF end = path.currentPosition();
    if (values_.size() > 1) {
        QPainterPath area(path);
        area.lineTo(end.x(), height());
        area.lineTo(path.elementAt(0).x, height());
        area.closeSubpath();
        QLinearGradient wash(0, r.top(), 0, height());
        QColor tint = ink;
        tint.setAlpha(52);
        wash.setColorAt(0, tint);
        tint.setAlpha(0);
        wash.setColorAt(1, tint);
        p.fillPath(area, wash);
        p.setPen(QPen(ink, 1.6, Qt::SolidLine, Qt::FlatCap, Qt::BevelJoin));
        p.drawPath(path);
    }
    p.setPen(Qt::NoPen);
    p.setBrush(ink);
    p.drawEllipse(end, 2.4, 2.4);
}

}  // namespace livetiles
