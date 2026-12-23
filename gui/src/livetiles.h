#pragma once

#include <QList>
#include <QWidget>

#include <optional>

namespace livetiles {

// A short trace of the last readings. The line turns WARN at `warn` and DANGER at
// `danger` (same unit as the readings; unset = never).
class Sparkline : public QWidget {
public:
    explicit Sparkline(QWidget *parent = nullptr);
    void push(std::optional<double> value);
    void setLimits(double warn, double danger) { warn_ = warn; danger_ = danger; }
    void setHistory(int samples) { history_ = samples; }
    QSize sizeHint() const override;
    QSize minimumSizeHint() const override;
protected:
    void paintEvent(QPaintEvent *event) override;
private:
    QList<double> values_;
    double warn_, danger_;
    int history_ = 60;
};

}  // namespace livetiles
