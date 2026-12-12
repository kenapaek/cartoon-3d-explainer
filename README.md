# 3D Cartoon Explainer — GitHub Repo Template

A reusable **Hypit + rea-video** project template reverse-engineered from the *"Brad Wilson $3M Coin Loophole"* vertical 3D cartoon explainer (`720x1280`, `30fps`, `9:16`).

**Cloned from reference:**
- **Visual Style:** 3D toon-shaded environments with full 3D toon-shaded bean-head character meshes (3D heads, hair, torsos, capsule limbs) with inverted-hull black ink outlines and 2D facial expressions, black ink outlines, and crisp 3D props/signage.
- **5-Act Narrative Arc:** Visual Paradox Hook → Setup → Loophole/Escalation Loop → Turning Point/Conflict → Resolution & Payoff Callback.
- **Camera & Transitions:** Virtual 3D push-ins, prop close-ups, and fast directional whip-pans with motion blur.
- **Captions:** Centered bold white sans-serif (`2–3` words per cue) with thick black outline/shadow at ~68% vertical height, synced to speech.
- **Audio & SFX:** ~132 BPM upbeat BGM bed (ducked under narration, entering after the opening hook) + beat-aligned `whoosh`, `pop`, `ding`, and `slam` SFX slots.

**Excluded / Parameterized:**
- **Voiceover & Video Length:** Not hardcoded. Drop your own voiceover and script into `productions/template/`—the Hypit `time:Timeline` automatically adapts to your narration's extent.

## Repo Structure

```text
├── package.json                     # Hypit project root ("hypit": { "project": true })
├── hypit.runtime.json               # Runtime profile configuration
├── references/
│   └── brad-wilson-coins/           # Full rea-video + Hypit reference archive
│       ├── ANALYSIS.md              # Whole-piece creative & technical model
│       ├── TIMELINE.md              # 20-shot timecode breakdown
│       ├── evidence/                # Storyboard & audio waveform plots
│       └── rea-video/               # Full rea-video report, markdown pack & packaging JSON
└── productions/
    └── template/                    # Ready-to-clone production starter
        ├── BRIEF.md                 # Goal & constraints (clone style, swap VO & length)
        ├── TREATMENT.md             # Director's blueprint
        ├── PROGRESS.md              # New-project checklist
        ├── authors/
        │   ├── production.svml      # Dynamic-length SVML composition
        │   ├── look.svs             # Caption & film appearance recipe
        │   └── direction.svs        # 3D bean-head Prompt Kit
        ├── runs/
        │   └── production.svrun     # Build target
        └── assets/                  # Place your new voiceover, BGM, and SFX here
```

## Quick Start

1. Copy `productions/template/` to `productions/<your-episode>/`.
2. Add your voiceover (`voiceover.wav`), BGM (`bgm.wav`), and SFX to `productions/<your-episode>/assets/`.
3. Update `<script>` and scene prompts in `authors/production.svml`.
4. Validate and build with Hypit:
   ```bash
   hypit check productions/<your-episode>/authors/production.svml
   hypit build productions/<your-episode>/runs/production.svrun
   ```
