//! CPU topology from sysfs: online / present CPUs and the L3 domains (CCDs) in SMU die order.

use std::path::{Path, PathBuf};

pub const CPU_DIR: &str = "/sys/devices/system/cpu";

fn read(p: &Path) -> Option<String> { crate::read_trimmed(p).ok() }

pub fn cpu_list(s: &str) -> Vec<usize> {
    let mut v: Vec<usize> = s.split(',').flat_map(|part| {
        let mut it = part.trim().splitn(2, '-');
        let lo: Option<usize> = it.next().and_then(|x| x.parse().ok());
        let hi: Option<usize> = it.next().map_or(lo, |x| x.parse().ok());
        match (lo, hi) { (Some(a), Some(b)) if b >= a && b - a < 4096 => (a..=b).collect(), _ => vec![] }
    }).collect();
    v.sort_unstable();
    v.dedup();
    v
}

/// One L3 domain: its position in SMU die order and its online CPUs.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct Ccx { pub index: usize, pub cpus: Vec<usize> }

pub fn present_cpus() -> Vec<usize> { read(&Path::new(CPU_DIR).join("present")).map(|s| cpu_list(&s)).unwrap_or_default() }
pub fn online_cpus() -> Vec<usize> { read(&Path::new(CPU_DIR).join("online")).map(|s| cpu_list(&s)).unwrap_or_default() }

/// L3 domains of the online CPUs. A parked CCD has no online CPU and does not appear.
/// Groups whose L3 lists overlap are merged: while CPUs are hot-plugged, two CPUs of one L3 can
/// report different lists.
pub fn ccx_groups() -> Vec<Ccx> {
    let online = online_cpus();
    let mut l3 = Vec::new();
    for &n in &online {
        let idx: PathBuf = Path::new(CPU_DIR).join(format!("cpu{n}/cache/index3"));
        if read(&idx.join("level")).as_deref() != Some("3") { continue; }
        let Some(list) = read(&idx.join("shared_cpu_list")) else { continue };
        l3.push((n, cpu_list(&list)));
    }
    let mut out = group_l3(l3, &online);
    // CCD order = L3 cache id (the die order the SMU's Curve Optimizer slots follow), the rule the
    // GUI uses. First-CPU order only when an id is unreadable.
    let l3_id = |g: &Ccx| g.cpus.iter()
        .find_map(|c| read(&Path::new(CPU_DIR).join(format!("cpu{c}/cache/index3/id"))).and_then(|s| s.parse::<u64>().ok()));
    let ids: Vec<Option<u64>> = out.iter().map(l3_id).collect();
    if ids.iter().all(Option::is_some) && ids.iter().collect::<std::collections::BTreeSet<_>>().len() == ids.len() {
        let mut keyed: Vec<(u64, Ccx)> = ids.into_iter().flatten().zip(out).collect();
        keyed.sort_by_key(|(id, _)| *id);
        out = keyed.into_iter().map(|(_, g)| g).collect();
    } else {
        out.sort_by_key(|g| g.cpus.first().copied().unwrap_or(0));
    }
    for (i, g) in out.iter_mut().enumerate() { g.index = i; }
    out
}

fn group_l3(entries: Vec<(usize, Vec<usize>)>, online: &[usize]) -> Vec<Ccx> {
    let mut out: Vec<Ccx> = Vec::new();
    for (n, list) in entries {
        let mut cpus: Vec<usize> = list.into_iter().filter(|c| online.contains(c)).collect();
        if !cpus.contains(&n) { cpus.push(n); }
        // A CPU list can bridge two existing groups only transiently; absorb all it touches.
        let (hit, mut rest): (Vec<Ccx>, Vec<Ccx>) = out.into_iter().partition(|g| g.cpus.iter().any(|c| cpus.contains(c)));
        for g in hit { cpus.extend(g.cpus); }
        cpus.sort_unstable();
        cpus.dedup();
        rest.push(Ccx { index: 0, cpus });
        out = rest;
    }
    out
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn lists() {
        assert_eq!(cpu_list("0-3,8"), [0, 1, 2, 3, 8]);
        assert!(cpu_list("junk").is_empty());
    }
    #[test]
    fn transient_l3_lists_are_one_ccd() {
        let g = group_l3(vec![(0, vec![0, 1, 8, 9]), (1, vec![0, 1]), (2, vec![2, 3])], &[0, 1, 2, 3]);
        assert_eq!(g.iter().map(|g| g.cpus.clone()).collect::<Vec<_>>(), [vec![0, 1], vec![2, 3]]);
    }
}
