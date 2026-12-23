# Advanced Ryzen trials: Curve Shaper, iGPU CO, PBO and mobile power limits

The **Curve Shaper / PBO** page shows the live value of every setting beside a target and tests the ticked targets
together for 30 seconds. Unless you press *Keep*, the previous values come back, also when the window is closed.

## Which CPUs

| CPU group | Settings |
|---|---|
| Dragon Range HX/HX3D (Ryzen 7000/8000 mobile, CPUID 19h/61h) | PPT/fast PPT, slow PPT, STAPM, TDC, EDC, Tctl, Scalar, Fmax, iGPU CO. No Curve Shaper |
| Fire Range HX/HX3D (Ryzen 9000 mobile, CPUID 1Ah/44h or 47h) | PPT, TDC, EDC, Tctl, Scalar, Fmax, Curve Shaper, iGPU CO |
| Granite Ridge (selected Ryzen 9000 desktop) | The same settings, after manual qualification |
| Cezanne | iGPU CO, after manual qualification |
| Rembrandt, Phoenix, Hawk Point, Strix Point, Krackan Point, Strix Halo | iGPU CO, STAPM, fast and slow PPT, after manual qualification |

The mobile HX families need no setup. The helper derives the experimental candidate from the CPU brand and CPUID,
the driver's codename and a recognised PM table version; the laptop maker does not matter. Every other CPU needs a
line in the root-owned file `/etc/ryzen-curve-optimizer/verified-rsmu`, one per setting:

    <product name> <BIOS version> <CPU family>:<model> <ryzen_smu version> <PM table version> <setting>

`<setting>` is one of `shaper igpu fmax ppt tdc edc tctl scalar stapm fast slow`, the PM table version is eight hex
digits. Settings qualified this way can only be reduced (iGPU CO and Curve Shaper: small steps in both directions),
and they cannot be kept: the trial always ends with the previous values.

Without the `ryzen_smu` driver (0.1.9 or newer) and `/dev/ryzen_smu` the page stays read-only.

## The active power mode

A trial belongs to the power mode it ran in, read from `/sys/firmware/acpi/platform_profile`. When the machine does
not report one, advanced values can be read but not tested or applied. The Curve Optimizer page does not need it.

| Setting | Custom mode | Other modes |
|---|---|---|
| Curve Optimizer | yes | yes |
| Curve Shaper, iGPU CO, TDC, EDC, Fmax, Scalar | yes | yes |
| Tctl, PPT, STAPM, fast PPT, slow PPT | skipped: the firmware manages them | yes |

Skipped targets stay in the profile and are used again in the other modes. Skipping a value sends no reset command.

## Limits of one trial (mobile HX)

- PPT, fast PPT, TDC and EDC move by at most 40 units, below 230 W, 180 A and 240 A. They can be **raised only up to
  the maximum the BIOS itself states** in its ACPI AOD table. When the table is missing or does not state one, they
  can be lowered, never raised: this app runs on any maker's laptop and does not know what its power delivery takes.
- STAPM and slow PPT move by at most 40 W, and STAPM ≤ slow PPT ≤ fast PPT always holds.
- Tctl stays within 79–100 °C and Scalar within 1–7. A factory value outside these can be kept or lowered.
- Fmax moves by 200 MHz and is raised only where the stock boost clock is known (at present one checked firmware).
- iGPU CO and each Curve Shaper cell move by five points.

The page shows these windows as *Trial range*; they come from the helper, which enforces them. They are not
firmware limits and not a verified stable range.

## Using the page

1. Select the power mode you want to tune. **Read live** reads everything again.
2. Edit a target or tick its box. **Clear selection** removes the targets from the editor; it writes nothing.
3. **Test selected for 30 s** (unlock with your PIN first). Review the whole group. **Revert now** restores it early.
4. **Keep live setting** keeps the values until the next restart. Tick **Approve for profiles in this mode** before
   it to let a saved profile apply exactly these values again in this mode without a new trial.
5. **Save** stores the ticked targets in the profile; **Save CPU offsets too** adds the Curve Optimizer offsets.

Another set of targets, another value or another power mode needs a new trial. Nothing here is applied at boot.

## Recovery

- A detached root worker is armed and a journal is written before the first write. It restores the previous values
  in reverse order after 30 seconds, also when the GUI is gone.
- Rollback writes only settings that still hold the baseline, the target or a step between them. A value that another
  tool changed meanwhile is reported as a conflict and left alone. Do not run two tuning tools during a trial.
- When a value cannot be read back, the state is reported as uncertain and further writes wait for a manual revert,
  a reset to stock or a restart.
- The worker cannot help after a freeze or a kernel failure. A restart clears every value set here.

A mailbox command is sent only after the driver's self-test, and the MP1 alternative of a command only after an
explicit "unknown command" answer, never after a timeout. Every write is read back.

Protocol reference: [ZenSMU a634ccf](https://github.com/brauliobo/zensmu/tree/a634ccfb310a36cdc338f2e00647e6e724a7965a) (MIT, see `NOTICE`).
