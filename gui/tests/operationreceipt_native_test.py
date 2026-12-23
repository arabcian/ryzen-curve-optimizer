#!/usr/bin/env python3
"""Exercise actual registry transitions without Qt."""
from pathlib import Path
import os, subprocess, tempfile
root=Path(__file__).resolve().parents[1]
code=r'''
#include "operationregistry.h"
#include <cassert>
int main() {
    using namespace operations;
    Registry r;
    const auto begin=[&r](const char *name){ return *r.tryBegin(name,{}); };
    const auto a=begin("ryzen-curve-optimizer-helper"), b=begin("health-reader");
    assert(a!=b && r.active().size()==2);
    assert(r.transition(a,Phase::TimedOut));
    assert(!r.transition(a,Phase::OwnerGone));
    assert(r.active().size()==2);
    assert(r.finish(b));
    assert(r.active().size()==1);
    assert(r.finish(a) && r.active().empty());
    assert(!r.finish(a));
    const auto c=begin("restore");
    assert(r.transition(c,Phase::OwnerGone) && r.active().size()==1);
    assert(r.finish(c) && r.active().empty());
}
'''
with tempfile.TemporaryDirectory() as d:
    p=Path(d)/'test.cpp'; p.write_text(code)
    flags=os.environ.get('RCO_TEST_CXXFLAGS','-O2').split()
    subprocess.run([os.environ.get('CXX','g++'),'-std=c++20','-Wall','-Wextra','-Werror',*flags,'-I',str(root/'src'),str(p),'-o',str(Path(d)/'test')],check=True)
    subprocess.run([str(Path(d)/'test')],check=True)
print('PASS helper lifetime')
