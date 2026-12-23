#pragma once

#include "theme.h"

#include <QPainter>
#include <QPaintEvent>
#include <QWidget>

// A small two-tone picture of a processor on a tinted tile. Drawn at paint time
// from the palette, so it follows theme and scale.
class AreaIcon final : public QWidget {
public:
    explicit AreaIcon(int size = 44, QWidget *parent = nullptr) : QWidget(parent) {
        setFixedSize(size, size);
        setAttribute(Qt::WA_TransparentForMouseEvents);
    }

protected:
    void paintEvent(QPaintEvent *) override {
        // Decoration only: the state of a card is told by its word, never by this colour.
        const bool light = QColor(QLatin1String(theme::BG0)).lightnessF() > 0.5;
        const auto tone = [light](int h) { return QColor::fromHsl(h, light ? 150 : 175, light ? 82 : 172); };
        const QColor ink = tone(205), detail = tone(35);
        const auto wash = [&ink](int alpha) { QColor c = ink; c.setAlpha(alpha); return c; };
        QPainter p(this);
        p.setRenderHint(QPainter::Antialiasing);
        p.scale(width() / 44.0, height() / 44.0);
        QLinearGradient tile(0, 0, 0, 44);
        tile.setColorAt(0, wash(58));
        tile.setColorAt(1, wash(22));
        p.setPen(QPen(wash(80), 1));
        p.setBrush(tile);
        p.drawRoundedRect(QRectF(0.5, 0.5, 43, 43), 11, 11);

        const QPen line(ink, 2, Qt::SolidLine, Qt::RoundCap, Qt::RoundJoin);
        const QBrush soft(wash(75));
        p.setPen(line);
        p.setBrush(soft);
        // A chip with its pins.
        for (double at : {16.0, 22.0, 28.0}) {
            p.drawLine(QPointF(at, 7.5), QPointF(at, 36.5));
            p.drawLine(QPointF(7.5, at), QPointF(36.5, at));
        }
        p.setBrush(QColor(QLatin1String(theme::BG2)));
        p.drawRoundedRect(QRectF(11.5, 11.5, 21, 21), 4, 4);
        p.setBrush(soft);
        p.drawRoundedRect(QRectF(11.5, 11.5, 21, 21), 4, 4);
        p.setBrush(detail);
        p.setPen(Qt::NoPen);
        p.drawRoundedRect(QRectF(17.5, 17.5, 9, 9), 2, 2);
    }
};
