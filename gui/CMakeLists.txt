cmake_minimum_required(VERSION 3.19)
project(ryzen-curve-optimizer VERSION 2.1.0 LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_AUTOMOC ON)

find_package(Qt6 6.4 REQUIRED COMPONENTS Widgets Svg DBus)
# Optional: compiles the translations into the executable. Without it the interface is English only.
find_package(Qt6 6.4 OPTIONAL_COMPONENTS LinguistTools)

# Where the root helper lives. Must match the polkit exec.path annotation.
set(RCO_HELPER_DIR "/usr/lib/ryzen-curve-optimizer" CACHE PATH "Installed root helper directory")

add_executable(ryzen-curve-optimizer
    src/main.cpp
    src/theme.cpp      src/theme.h
    src/privileged.cpp src/privileged.h
    src/trialbar.cpp   src/trialbar.h
    src/ryzentab.cpp   src/ryzentab.h
    src/cosearchdialog.cpp src/cosearchdialog.h
    src/costrategy.cpp src/costrategy.h
    src/coevidence.cpp src/coevidence.h
    src/coinsights.cpp src/coinsights.h
    src/cpustress.cpp  src/cpustress.h
    src/cpustressbox.cpp src/cpustressbox.h
    src/ryzenadvanced.cpp src/ryzenadvanced.h
    src/smutelemetrytab.cpp src/smutelemetrytab.h
    src/smulayout.cpp  src/smulayout.h
    src/livetiles.cpp  src/livetiles.h
    src/operationevents.h
    src/pagerefresh.h
    src/unlock.cpp     src/unlock.h
    src/i18n.cpp       src/i18n.h
    src/diagsources.cpp src/diagsources.h
    src/curvestate.cpp src/curvestate.h
    src/notify.cpp     src/notify.h
    src/platformprofile.cpp src/platformprofile.h
    src/sysinfo.cpp    src/sysinfo.h
    src/userhelper.cpp src/userhelper.h
    src/sysfs.h
)

# Theme glyphs (checkbox tick, spin/combo chevrons), @2x for HiDPI. Compiled
# with qt_add_resources, not AUTORCC: CMake's Makefile generator runs the
# AUTORCC step through /bin/sh without escaping '(' — a checkout under a path
# like "files (1)" failed with a shell syntax error.
qt_add_resources(ryzen-curve-optimizer theme
    PREFIX /theme
    BASE data/theme
    FILES
        data/theme/check.png data/theme/check@2x.png
        data/theme/check-light.png data/theme/check-light@2x.png
        data/theme/chev-down.png data/theme/chev-down@2x.png
        data/theme/chev-up.png data/theme/chev-up@2x.png
        data/theme/chev-down-off.png data/theme/chev-down-off@2x.png
        data/theme/chev-up-off.png data/theme/chev-up-off@2x.png)
# App icon (window fallback when the icon theme has none): the same SVG that is installed to hicolor.
qt_add_resources(ryzen-curve-optimizer appicon
    PREFIX /
    BASE ${CMAKE_CURRENT_SOURCE_DIR}/..
    FILES ../icon.svg)

# Translations: i18n/ryzen-curve-optimizer_<lang>.ts -> :/i18n/*.qm. Keep src/i18n.cpp (AVAILABLE) in step.
if(Qt6LinguistTools_FOUND)
    qt_add_translations(ryzen-curve-optimizer TS_FILES i18n/ryzen-curve-optimizer_tr.ts RESOURCE_PREFIX /i18n)
else()
    message(STATUS "Qt6 LinguistTools not found: building without translations (English only)")
endif()

target_compile_definitions(ryzen-curve-optimizer PRIVATE
    RCO_VERSION="${PROJECT_VERSION}"
    RCO_HELPER_DIR="${RCO_HELPER_DIR}"
    QT_NO_KEYWORDS)
target_compile_options(ryzen-curve-optimizer PRIVATE -Wall -Wextra -Wpedantic)

# Hardening. PIE via -pie on the link only: POSITION_INDEPENDENT_CODE put -fPIE on the link line,
# and with LTO the final codegen followed it (copy relocations of Qt data, which Qt6 does not
# support). The objects are already -fPIC (Qt6::Core adds it), which a PIE executable accepts.
option(RCO_HARDEN "Stack protector, FORTIFY_SOURCE=3, CET, full RELRO, PIE" ON)
if(RCO_HARDEN)
    target_link_options(ryzen-curve-optimizer PRIVATE -pie -Wl,-z,relro,-z,now -Wl,-z,noexecstack)
    target_compile_options(ryzen-curve-optimizer PRIVATE
        -fstack-protector-strong -fstack-clash-protection
        $<$<NOT:$<CONFIG:Debug>>:-U_FORTIFY_SOURCE -D_FORTIFY_SOURCE=3>)
    target_compile_definitions(ryzen-curve-optimizer PRIVATE _GLIBCXX_ASSERTIONS)
    include(CheckCXXCompilerFlag)
    check_cxx_compiler_flag(-fcf-protection=full _cet)
    if(_cet)
        target_compile_options(ryzen-curve-optimizer PRIVATE -fcf-protection=full)
    endif()
endif()

target_link_libraries(ryzen-curve-optimizer PRIVATE Qt6::Widgets Qt6::Svg Qt6::DBus)

# ── Unit tests: CO Search, the CPU stress logic, the PIN lock and the pages' own behaviour ──
option(RCO_BUILD_TESTS "Build the unit tests" OFF)
if(RCO_BUILD_TESTS)
    enable_testing()
    foreach(spec IN ITEMS
            "cpustress|src/cpustress.cpp"
            "costrategy|src/costrategy.cpp"
            "coinsights|src/coinsights.cpp+src/costrategy.cpp"
            "coevidence|src/coevidence.cpp+src/costrategy.cpp"
            "coarchive|src/diagsources.cpp"
            "cohistory|"
            "slotmap|"
            "smulayout|src/smulayout.cpp+src/smulayout.h"
            "curvevalues|"
            "tunejournal|src/diagsources.cpp"
            "tlpprofile|src/platformprofile.cpp+src/platformprofile.h"
            "i18n|src/i18n.cpp+src/i18n.h")
        string(REPLACE "|" ";" parts "${spec}")
        list(GET parts 0 test)
        list(GET parts 1 extra)
        string(REPLACE "+" ";" extra "${extra}")
        add_executable(rco-${test}-test tests/${test}_test.cpp ${extra})
        target_link_libraries(rco-${test}-test PRIVATE Qt6::Core)
        target_compile_definitions(rco-${test}-test PRIVATE QT_NO_KEYWORDS)
        add_test(NAME ${test} COMMAND rco-${test}-test)
    endforeach()
    # Qt Widgets tests, without a display.
    foreach(spec IN ITEMS
            "ryzenadvanced|src/ryzenadvanced.cpp+src/ryzenadvanced.h+src/theme.cpp+src/theme.h"
            "cpuinventory|src/theme.cpp+src/theme.h"
            "columnbox|src/theme.cpp+src/theme.h"
            "theme_runtime|src/theme.cpp+src/theme.h"
            "trialbar|src/trialbar.cpp+src/trialbar.h+src/operationevents.h+src/theme.cpp+src/theme.h"
            "unlock|src/unlock.cpp+src/unlock.h")
        string(REPLACE "|" ";" parts "${spec}")
        list(GET parts 0 test)
        list(GET parts 1 extra)
        string(REPLACE "+" ";" extra "${extra}")
        add_executable(rco-${test}-test tests/${test}_test.cpp ${extra})
        target_link_libraries(rco-${test}-test PRIVATE Qt6::Widgets)
        target_compile_definitions(rco-${test}-test PRIVATE QT_NO_KEYWORDS RCO_HELPER_DIR="/nonexistent-rco-test")
        add_test(NAME ${test} COMMAND rco-${test}-test)
        set_tests_properties(${test} PROPERTIES ENVIRONMENT "QT_QPA_PLATFORM=offscreen" TIMEOUT 60)
    endforeach()
    add_executable(rco-corecovery-test tests/corecovery_test.cpp src/diagsources.cpp)
    target_link_libraries(rco-corecovery-test PRIVATE Qt6::Core)
    target_compile_definitions(rco-corecovery-test PRIVATE QT_NO_KEYWORDS)
    foreach(record IN ITEMS boot lookup per all journal changes limits)
        add_test(NAME corecovery-${record} COMMAND rco-corecovery-test ${record})
    endforeach()
    add_executable(rco-privileged-lifecycle-test tests/privileged_lifecycle_test.cpp src/privileged.cpp src/operationevents.h)
    target_link_libraries(rco-privileged-lifecycle-test PRIVATE Qt6::Core)
    target_compile_definitions(rco-privileged-lifecycle-test PRIVATE QT_NO_KEYWORDS
        RCO_HELPER_DIR="/nonexistent-rco-test" RCO_VERSION="fixture" RCO_PRIVILEGED_FIXTURE)
    add_test(NAME privileged-lifecycle COMMAND rco-privileged-lifecycle-test)
    set_tests_properties(privileged-lifecycle PROPERTIES TIMEOUT 40)
    # Notifications against a fake service on a private session bus (skipped without dbus-run-session).
    add_executable(rco-notifyorder-test tests/notifyorder_test.cpp src/notify.cpp src/notify.h)
    target_link_libraries(rco-notifyorder-test PRIVATE Qt6::DBus Qt6::Gui)
    target_compile_definitions(rco-notifyorder-test PRIVATE QT_NO_KEYWORDS)
    add_test(NAME notifyorder COMMAND rco-notifyorder-test)
    find_program(DBUS_RUN_SESSION dbus-run-session)
    if(DBUS_RUN_SESSION)
        foreach(test IN ITEMS notify notifyowner)
            add_executable(rco-${test}-test tests/${test}_test.cpp src/notify.cpp src/notify.h)
            target_link_libraries(rco-${test}-test PRIVATE Qt6::DBus Qt6::Gui)
            target_compile_definitions(rco-${test}-test PRIVATE QT_NO_KEYWORDS)
            add_test(NAME ${test} COMMAND ${DBUS_RUN_SESSION} --config-file=${CMAKE_CURRENT_SOURCE_DIR}/tests/dbus-session.conf
                     -- $<TARGET_FILE:rco-${test}-test>)
            set_tests_properties(${test} PROPERTIES TIMEOUT 60)
        endforeach()
    endif()
    # Qt-free tests that compile the search and operation registry sources as they are.
    find_package(Python3 COMPONENTS Interpreter)
    if(Python3_FOUND)
        foreach(test IN ITEMS co_reboot co_walk operationlease operationreceipt palettecontrast)
            add_test(NAME ${test} COMMAND Python3::Interpreter ${CMAKE_CURRENT_SOURCE_DIR}/tests/${test}_native_test.py)
        endforeach()
    endif()
endif()
