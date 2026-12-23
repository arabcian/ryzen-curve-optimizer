//! The one machine whose firmware was checked for the Fire Range settings outside the HX chiplet
//! table: Lenovo Legion Pro 7 16AFR10H (83RU) with BIOS SMCN19WW or SMCN20WW. Every other machine
//! is judged by its CPU, driver and PM table alone (smu/advanced.rs).
use std::path::Path;

fn read(dmi: &Path, name: &str) -> String { crate::read_trimmed(&dmi.join(name)).unwrap_or_default() }

fn verified_at(dmi: &Path) -> bool {
    let product = read(dmi, "product_name");
    read(dmi, "sys_vendor").eq_ignore_ascii_case("LENOVO")
        && matches!(product.len(), 4 | 10) && product.starts_with("83RU")
        && product.bytes().all(|b| b.is_ascii_alphanumeric())
        && ["product_version", "product_family"].iter()
            .any(|key| read(dmi, key).split_whitespace().any(|word| word.eq_ignore_ascii_case("16AFR10H")))
        && matches!(read(dmi, "bios_version").as_str(), "SMCN19WW" | "SMCN20WW")
}

pub fn verified_firmware() -> bool { verified_at(Path::new("/sys/class/dmi/id")) }

/// The CPU's stock boost clock (SMBIOS type 4 "Max Speed", MHz). Vendors fill the field freely, so it
/// is only used on the verified firmware, where it equals what the firmware's own interface states.
pub fn cpu_frequency_mhz() -> Option<u32> {
    if !verified_firmware() { return None; }
    let raw = std::fs::read("/sys/firmware/dmi/entries/4-0/raw").ok()?;
    Some(u32::from(u16::from_le_bytes(raw.get(0x14..0x16)?.try_into().ok()?)))
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn only_the_checked_board_and_bios() {
        let dir = std::env::temp_dir().join(format!("rco-dmi-{}", std::process::id()));
        std::fs::create_dir_all(&dir).unwrap();
        let set = |k: &str, v: &str| std::fs::write(dir.join(k), v).unwrap();
        set("sys_vendor", "LENOVO\n"); set("product_name", "83RU0012AB\n");
        set("product_version", "Legion Pro 7 16AFR10H\n"); set("bios_version", "SMCN20WW\n");
        assert!(verified_at(&dir));
        set("bios_version", "SMCN21WW\n");
        assert!(!verified_at(&dir));
        set("bios_version", "SMCN20WW\n"); set("sys_vendor", "ASUS\n");
        assert!(!verified_at(&dir));
        std::fs::remove_dir_all(&dir).unwrap();
    }
}
