//! State files shared by the helper's modules, and the platform power mode that the advanced
//! settings (smu/advanced.rs) are bound to.
use std::path::{Path, PathBuf};

/// What the SMU now holds (tmpfs: a reboot resets both).
pub const CO_STATE: &str = "/run/ryzen-curve-optimizer/co-state.json";
/// Lock name of every SMU writer of this app.
pub const CO_LOCK: &str = "ryzen-curve-optimizer-helper";
pub fn hardware_lock() -> Result<std::fs::File,String> {
    let lock = crate::helper_lock(CO_LOCK)?;
    match std::fs::symlink_metadata(CO_TRIAL) {
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => Ok(lock),
        Err(e) => Err(format!("Cannot verify CO trial state: {e}")),
        Ok(_) => {
            let state=crate::read_root_file(CO_TRIAL,65536)
                .and_then(|s|serde_json::from_str::<serde_json::Value>(&s).ok());
            if trial_allows_hardware(state.as_ref()) { Ok(lock) }
            else {Err("Finish or revert the active Ryzen CO trial first (a stock reset stays available)".into())}
        }
    }
}

pub(crate) fn trial_allows_hardware(state: Option<&serde_json::Value>) -> bool {
    state.is_some_and(|v| v["restored"]["state"]=="original" && v["restored"]["rollback_verification"]=="verified")
}

/// The active 30 s trial and its rollback baseline (tmpfs).
pub const CO_TRIAL: &str = "/run/ryzen-curve-optimizer/ryzen-co-trial.json";

/// The platform-profile node the GUI uses (Custom-capable first).
pub fn profile_node() -> Option<String> {
    let dir = Path::new("/sys/class/platform-profile");
    let rd = |n: &str, f: &str| std::fs::read_to_string(dir.join(n).join(f)).ok().map(|s| s.trim().to_owned());
    let mut v: Vec<(bool, usize, String)> = std::fs::read_dir(dir).ok()?.flatten().filter_map(|e| {
        let node = e.file_name().to_string_lossy().into_owned();
        let (name, choices) = (rd(&node, "name")?, rd(&node, "choices")?);
        let choices: Vec<&str> = choices.split_whitespace().collect();
        let name = name.to_lowercase();
        let custom = choices.contains(&"custom") || ["lenovo", "gamezone", "legion", "ideapad"].iter().any(|h| name.contains(h));
        Some((custom, choices.len(), node))
    }).collect();
    v.sort_by(|a, b| b.0.cmp(&a.0).then(b.1.cmp(&a.1)).then(a.2.cmp(&b.2)));
    v.into_iter().next().map(|x| x.2)
}

/// A named mode must have actually settled. An unchanged scene inherits the
/// effective mode. This checks mode identity only. Each target must also
/// pass advanced_key_allowed, including an inherited Custom mode.
pub fn advanced_mode(requested: &str, actual: Option<&str>) -> bool {
    matches!(actual, Some("low-power" | "cool" | "quiet" | "balanced" |
        "balanced-performance" | "performance" | "max-power" | "custom"))
        && (requested.is_empty() || actual == Some(requested))
}

// Keep in sync with RyzenAdvanced::keyAllowed. New SMU controls need
// explicit review before being made available in Custom.
const SHARED_KEYS: &[&str] = &["tdc", "edc", "shaper", "igpu", "fmax", "scalar"];
const FIRMWARE_KEYS: &[&str] = &["tctl", "ppt", "fast", "slow", "stapm"];

pub fn advanced_key_known(key: &str) -> bool {
    SHARED_KEYS.contains(&key) || FIRMWARE_KEYS.contains(&key)
}

pub fn advanced_key_allowed(mode: &str, key: &str) -> bool {
    advanced_mode(mode, Some(mode))
        && (SHARED_KEYS.contains(&key) || (mode != "custom" && FIRMWARE_KEYS.contains(&key)))
}

pub fn current_profile() -> Option<String> {
    let p = match profile_node() {
        Some(n) => PathBuf::from(format!("/sys/class/platform-profile/{n}/profile")),
        None => PathBuf::from("/sys/firmware/acpi/platform_profile"),
    };
    std::fs::read_to_string(p).ok().map(|s| s.trim().to_owned()).filter(|s| !s.is_empty())
}


#[cfg(test)]
mod trial_hold_tests {
    use super::trial_allows_hardware;
    use serde_json::json;
    #[test]
    fn hold_follows_trial_state() {
        assert!(!trial_allows_hardware(None), "unreadable journal");
        assert!(!trial_allows_hardware(Some(&json!({"restored": null}))), "trial running");
        assert!(!trial_allows_hardware(Some(&json!({"restored": {"state":"unknown","rollback_verification":"failed"}}))));
        assert!(trial_allows_hardware(Some(&json!({"restored": {"state":"original","rollback_verification":"verified"}}))));
    }
}
