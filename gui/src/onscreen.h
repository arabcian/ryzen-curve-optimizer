#pragma once
// A minimized window's widgets stay visible to Qt (isVisible() is true), so work gated on isVisible() alone
// went on while nobody could see it. whenShown() calls back once a widget can be
// seen again.
#include <QEvent>
#include <QObject>
#include <QWidget>
#include <QWindow>
#include <functional>
#include <utility>

namespace onscreen {

/// Calls `f` after `w` is shown, and each time its window is exposed again or leaves the minimized state,
/// for as long as `w` exists.
inline void whenShown(QWidget *w, std::function<void()> f) {
    struct Filter : QObject {
        QWidget *widget = nullptr;
        std::function<void()> f;
        QWindow *handle = nullptr;
        bool exposed = false, minimized = false;
        bool eventFilter(QObject *o, QEvent *e) override {
            if (o == widget && e->type() == QEvent::Show) {
                watchWindow();
                f();
            } else if (o == handle && e->type() == QEvent::Expose) {
                const bool now = handle->isExposed();
                if (now && !std::exchange(exposed, now)) f();
                exposed = now;
            }
            return false;
        }
        // The window exists once the widget has been shown.
        void watchWindow() {
            if (handle || !(handle = widget->window()->windowHandle())) return;
            exposed = handle->isExposed();
            minimized = handle->windowStates() & Qt::WindowMinimized;
            handle->installEventFilter(this);
            QObject::connect(handle, &QWindow::windowStateChanged, this, [this](Qt::WindowState state) {
                const bool now = state == Qt::WindowMinimized;
                if (std::exchange(minimized, now) && !now) f();
            });
        }
    };
    auto *filter = new Filter;
    filter->widget = w;
    filter->f = std::move(f);
    filter->setParent(w);
    w->installEventFilter(filter);
}

} // namespace onscreen
