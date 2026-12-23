//! rco-pin-helper: sets the unlock PIN (unlock.rs). Its polkit action asks for the administrator
//! password every time, at every security level; the Curve Optimizer helper cannot set a PIN.
//!
//! stdin: {"op": "pin_set", "pin": "1234"}

use ryzen_curve_optimizer_helper::{finish, init, stream, unlock};
use serde_json::{json, Value};

fn run() -> Value {
    let req = match stream::read_request_line(4096) { Ok(v) => v, Err(e) => return e };
    match req["op"].as_str() {
        Some("pin_set") => unlock::set_pin(req["pin"].as_str().unwrap_or("")),
        _ => json!({"ok": false, "error": "unknown op"}),
    }
}

fn main() {
    init();
    std::process::exit(finish(run()));
}
