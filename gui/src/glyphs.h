#pragma once
// Small line pictures for card titles, tabs and tile captions.
// Drawn from the palette at paint time, so they follow theme and scale.
// Decoration beside a text that says the same: never the only carrier of a state.
#include "theme.h"

#include <QEvent>
#include <QGroupBox>
#include <QIcon>
#include <QIconEngine>
#include <QLabel>
#include <QPainter>
#include <QPainterPath>
#include <QPixmap>
#include <QStyle>
#include <QStyleOptionGroupBox>

#include <algorithm>
#include <initializer_list>

namespace glyphs {

inline const char *color(const QString &name) {
    const auto any = [&name](std::initializer_list<const char *> names) {
        for (const char *n : names) if (name == QLatin1String(n)) return true;
        return false;
    };
    if (any({"temp"})) return theme::DANGER;
    if (any({"offset", "power"})) return theme::WARN;
    if (any({"pulse", "chip"})) return theme::OK;
    if (any({"boost", "ranges"})) return theme::PURPLE;
    if (any({"sync", "shaper", "clock"})) return theme::INFO;
    if (any({"terminal"})) return theme::FG_DIM;
    return theme::ACCENT;
}

inline void paint(QPainter &p, const QRectF &box, const QString &name, const QColor &ink) {
    const auto is = [&name](const char *n) { return name == QLatin1String(n); };
    p.save();
    p.setRenderHint(QPainter::Antialiasing);
    p.translate(box.topLeft());
    p.scale(box.width() / 16.0, box.height() / 16.0);
    p.setPen(QPen(ink, 1.5, Qt::SolidLine, Qt::RoundCap, Qt::RoundJoin));
    p.setBrush(Qt::NoBrush);
    const auto dot = [&](double x, double y, double r) {
        p.save();
        p.setPen(Qt::NoPen);
        p.setBrush(ink);
        p.drawEllipse(QPointF(x, y), r, r);
        p.restore();
    };
    if (is("offset")) {  // a level line with an arrow down from it
        p.drawLine(QPointF(2, 3), QPointF(14, 3));
        p.drawLine(QPointF(8, 6), QPointF(8, 13.5));
        p.drawPolyline(QPolygonF{{4.8, 10.4}, {8, 13.6}, {11.2, 10.4}});
    } else if (is("sync")) {
        p.drawArc(QRectF(2.5, 2.5, 11, 11), 30 * 16, 130 * 16);
        p.drawArc(QRectF(2.5, 2.5, 11, 11), 210 * 16, 130 * 16);
        p.drawPolyline(QPolygonF{{13.6, 2}, {13.2, 5.6}, {9.8, 5}});
        p.drawPolyline(QPolygonF{{2.4, 14}, {2.8, 10.4}, {6.2, 11}});
    } else if (is("pulse")) {
        p.drawPolyline(QPolygonF{{1.5, 8.5}, {4.5, 8.5}, {6.3, 3}, {9.4, 13}, {11.3, 8.5}, {14.5, 8.5}});
    } else if (is("cores")) {
        for (const QPointF &at : {QPointF(2, 2), QPointF(9, 2), QPointF(2, 9), QPointF(9, 9)})
            p.drawRoundedRect(QRectF(at, QSizeF(5, 5)), 1.2, 1.2);
    } else if (is("terminal")) {
        p.drawRoundedRect(QRectF(1.5, 2.5, 13, 11), 2, 2);
        p.drawPolyline(QPolygonF{{4.2, 6}, {6.6, 8}, {4.2, 10}});
        p.drawLine(QPointF(8.4, 10.4), QPointF(11.6, 10.4));
    } else if (is("power")) {
        p.drawPolygon(QPolygonF{{9.2, 1.8}, {3.4, 9}, {7.4, 9}, {6.6, 14.2}, {12.6, 6.8}, {8.5, 6.8}});
    } else if (is("boost")) {  // a gauge
        p.drawArc(QRectF(1.8, 3, 12.4, 12.4), -10 * 16, 200 * 16);
        p.drawLine(QPointF(8, 9.6), QPointF(11, 6));
        dot(8, 9.6, 1.4);
    } else if (is("shaper")) {  // bands of different height
        const double tops[] = {9, 6, 3.5, 5.5, 8.5};
        for (int i = 0; i < 5; ++i) p.drawLine(QPointF(2.5 + i * 2.75, tops[i]), QPointF(2.5 + i * 2.75, 13.5));
    } else if (is("chip")) {
        p.drawRoundedRect(QRectF(4, 4, 8, 8), 1.4, 1.4);
        for (double at : {6.3, 9.7}) {
            p.drawLine(QPointF(at, 1.6), QPointF(at, 4));
            p.drawLine(QPointF(at, 12), QPointF(at, 14.4));
            p.drawLine(QPointF(1.6, at), QPointF(4, at));
            p.drawLine(QPointF(12, at), QPointF(14.4, at));
        }
    } else if (is("ranges")) {  // a ruler
        p.drawRoundedRect(QRectF(1.5, 5, 13, 6.5), 1.2, 1.2);
        for (int i = 0; i < 4; ++i) p.drawLine(QPointF(4.1 + i * 2.6, 5), QPointF(4.1 + i * 2.6, i % 2 ? 7 : 8.4));
    } else if (is("temp")) {
        p.drawArc(QRectF(5.6, 1.5, 4.8, 4.8), 0, 180 * 16);
        p.drawLine(QPointF(5.6, 3.9), QPointF(5.6, 9));
        p.drawLine(QPointF(10.4, 3.9), QPointF(10.4, 9));
        p.drawArc(QRectF(4.4, 8.1, 7.2, 7.2), 132 * 16, 276 * 16);
        dot(8, 11.7, 1.7);
    } else if (is("clock")) {  // a square wave
        p.drawPolyline(QPolygonF{{1.5, 12}, {4, 12}, {4, 4}, {8, 4}, {8, 12}, {12, 12}, {12, 4}, {14.5, 4}});
    } else if (is("limit")) {  // a line held under a ceiling
        p.drawLine(QPointF(2, 3), QPointF(14, 3));
        p.drawPolyline(QPolygonF{{2, 13}, {5.5, 9}, {8.5, 11}, {13.5, 6}});
    } else {  // "table"
        p.drawRoundedRect(QRectF(2, 2.5, 12, 11), 1.5, 1.5);
        p.drawLine(QPointF(2, 6.4), QPointF(14, 6.4));
        p.drawLine(QPointF(6.4, 6.4), QPointF(6.4, 13.5));
    }
    p.restore();
}

inline void paint(QPainter &p, const QRectF &box, const QString &name, bool enabled = true) {
    paint(p, box, name, QColor(QLatin1String(enabled ? color(name) : theme::MUTED)));
}

// Paints at the size and in the palette of the moment, so an icon set once follows theme and scale.
class Engine final : public QIconEngine {
public:
    explicit Engine(const QString &name) : name_(name) {}
    void paint(QPainter *p, const QRect &rect, QIcon::Mode mode, QIcon::State) override {
        const int side = std::min(rect.width(), rect.height());
        const QRectF box(rect.x() + (rect.width() - side) / 2.0, rect.y() + (rect.height() - side) / 2.0, side, side);
        glyphs::paint(*p, box, name_, mode != QIcon::Disabled);
    }
    QPixmap pixmap(const QSize &size, QIcon::Mode mode, QIcon::State state) override {
        QPixmap px(size);
        px.fill(Qt::transparent);
        QPainter p(&px);
        paint(&p, px.rect(), mode, state);
        return px;
    }
    QIconEngine *clone() const override { return new Engine(*this); }
private:
    const QString name_;
};

inline QIcon icon(const QString &name) { return QIcon(new Engine(name)); }

/// A caption with its glyph in front.
class Caption final : public QLabel {
public:
    explicit Caption(const QString &text, const QString &glyph, int size = 12) : QLabel(text), glyph_(glyph), size_(size) {
        setIndent(size_ + 5);
        setMinimumHeight(size_);
    }
protected:
    void paintEvent(QPaintEvent *event) override {
        QLabel::paintEvent(event);
        QPainter p(this);
        paint(p, QRectF(0, (height() - size_) / 2.0, size_, size_), glyph_, isEnabled());
    }
private:
    const QString glyph_;
    const int size_;
};

/// The glyph before a card's title. The style sheet leaves room for it: [titleGlyph="true"].
class CardGlyph final : public QWidget {
public:
    CardGlyph(QGroupBox *card, const QString &glyph) : QWidget(card), glyph_(glyph) {
        card->setProperty("titleGlyph", true);
        setAttribute(Qt::WA_TransparentForMouseEvents);
        resize(SIZE, SIZE);
        card->installEventFilter(this);
        place();
    }
    static constexpr int SIZE = 14;
protected:
    bool eventFilter(QObject *watched, QEvent *event) override {
        if (watched == parent() && (event->type() == QEvent::Show || event->type() == QEvent::Resize ||
                                    event->type() == QEvent::StyleChange)) place();
        return false;
    }
    void paintEvent(QPaintEvent *) override {
        QPainter p(this);
        paint(p, rect(), glyph_, isEnabled());
    }
private:
    void place() {
        const auto *card = static_cast<QGroupBox *>(parentWidget());
        QStyleOptionGroupBox option;
        option.initFrom(card);
        option.text = card->title();
        option.subControls = QStyle::SC_GroupBoxLabel | QStyle::SC_GroupBoxFrame;
        const QRect title = card->style()->subControlRect(QStyle::CC_GroupBox, &option, QStyle::SC_GroupBoxLabel, card);
        move(10, title.center().y() + 1 - SIZE / 2);
        raise();
    }
    const QString glyph_;
};

inline void title(QGroupBox *card, const char *glyph) {
    new CardGlyph(card, QString::fromLatin1(glyph));
}
}  // namespace glyphs
