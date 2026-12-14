import base64
import json
import math
import os
import struct
import subprocess
import urllib.request
import wave
from pathlib import Path

ASSETS_DIR = Path("/home/antigravity/chope-explainer/productions/chope-tissue/assets")
ASSETS_DIR.mkdir(parents=True, exist_ok=True)

SCRIPT = (
    "In Malaysia, a twenty-sen packet of tissue holds more legal power than a security guard. "
    "It's called chope. At lunchtime, food courts turn into a war zone. No empty seats. "
    "Hundreds of hungry office workers. So Malaysians invented an unspoken law: "
    "drop a tissue packet on a table, and that seat is legally yours while you queue for chicken rice. "
    "At first, it was just tissues. Then people got creative. "
    "No tissue? Drop a folding umbrella. Still rushing? Toss your car keys. "
    "Too risky? One guy left his entire motorcycle helmet. "
    "Soon, entire rows of empty tables were guarded by lanyards, water bottles, and a single lonely pen. "
    "Nobody dared touch a single chair. "
    "Until one fateful Tuesday. A cheerful tourist walked in with his tray, "
    "spotted an empty table with a tiny tissue packet, and thought: Oh! Free napkins! "
    "He pocketed the tissue, and sat right down. "
    "Instantly, the entire food court went dead silent. "
    "No one yelled. No one called the police. "
    "Just forty Malaysians staring in synchronized disappointment, "
    "until he slowly stood up, placed the tissue back, and walked away. "
    "Because in Malaysia, you don't mess with the twenty-sen tissue."
)


def generate_tts(out_wav: Path) -> float:
    api_key = os.environ.get("GEMINI_TTS_API_KEY") or os.environ.get("GEMINI_API_KEY")
    if not api_key:
        raise RuntimeError("Missing GEMINI_TTS_API_KEY")

    url = (
        "https://generativelanguage.googleapis.com/v1beta/models/"
        f"gemini-2.5-flash-preview-tts:generateContent?key={api_key}"
    )
    prompt = (
        "Read the following narration in a crisp, punchy, energetic YouTube Shorts explainer tone "
        "(fast-paced, playful, clear diction, slight dramatic pauses at key beats):\n\n"
        + SCRIPT
    )
    payload = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {
                "voiceConfig": {"prebuiltVoiceConfig": {"voiceName": "Puck"}}
            },
        },
    }
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=120) as resp:
        data = json.loads(resp.read().decode("utf-8"))

    part = data["candidates"][0]["content"]["parts"][0]["inlineData"]
    pcm_bytes = base64.b64decode(part["data"])
    # Gemini TTS returns 24kHz 16-bit signed mono PCM
    sample_rate = 24000
    with wave.open(str(out_wav), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sample_rate)
        wf.writeframes(pcm_bytes)

    duration = len(pcm_bytes) / (2 * sample_rate)
    return duration


def synth_bgm_and_sfx(duration_sec: float, bgm_wav: Path, hook_end_sec: float = 4.6) -> None:
    sr = 24000
    total_samples = int((duration_sec + 0.5) * sr)
    bpm = 132.0
    beat_sec = 60.0 / bpm

    # Upbeat F-major progression: F - C - Dm - Bb (4 beats each)
    chords = [
        (174.61, 220.00, 261.63),  # F
        (130.81, 164.81, 196.00),  # C
        (146.83, 174.61, 220.00),  # Dm
        (116.54, 146.83, 174.61),  # Bb
    ]
    bass_notes = [87.31, 65.41, 73.42, 58.27]

    # Silence window during Act 4 dead-silent beat (approx 72%..80% of duration)
    silent_start = duration_sec * 0.72
    silent_end = duration_sec * 0.80

    buf = bytearray(total_samples * 2)
    for i in range(total_samples):
        t = i / sr
        val = 0.0

        # BGM enters after hook and cuts during the "dead silent" comedic freeze
        if t >= hook_end_sec and not (silent_start <= t <= silent_end):
            env_in = min(1.0, (t - hook_end_sec) / 0.4)
            env_out = min(1.0, max(0.0, (duration_sec + 0.4 - t) / 0.8))
            beat_pos = (t - hook_end_sec) / beat_sec
            beat_idx = int(beat_pos)
            beat_frac = beat_pos - beat_idx
            bar_idx = (beat_idx // 4) % len(chords)

            # Plucky chord stab on offbeats + warm pad
            c = chords[bar_idx]
            pluck = math.exp(-beat_frac * 7.5) * 0.14
            chord_sig = sum(math.sin(2 * math.pi * f * t) for f in c) / 3.0
            val += chord_sig * (0.06 + pluck)

            # Bouncy bass on beats 0, 2
            bf = bass_notes[bar_idx]
            bass_env = math.exp(-beat_frac * 5.0) if (beat_idx % 2 == 0) else 0.25 * math.exp(-beat_frac * 8.0)
            val += math.sin(2 * math.pi * bf * t) * 0.18 * bass_env

            # Soft kick on every beat
            if beat_frac < 0.12:
                k_freq = 120.0 * math.exp(-beat_frac * 28.0) + 42.0
                val += math.sin(2 * math.pi * k_freq * beat_frac) * math.exp(-beat_frac * 22.0) * 0.22

            val *= env_in * env_out

        # SFX hits: pop/ding at hook end, whooshes at act transitions, slam at freeze, ding at finale
        sfx_events = [
            (hook_end_sec - 0.1, "whoosh"),
            (duration_sec * 0.27, "whoosh"),
            (duration_sec * 0.36, "pop"),
            (duration_sec * 0.44, "pop"),
            (duration_sec * 0.52, "pop"),
            (duration_sec * 0.60, "whoosh"),
            (silent_start - 0.08, "slam"),
            (silent_end + 0.05, "whoosh"),
            (duration_sec - 0.6, "ding"),
        ]
        for ev_t, kind in sfx_events:
            dt = t - ev_t
            if 0.0 <= dt <= 0.35:
                if kind == "pop" and dt < 0.10:
                    f = 320.0 + dt * 3200.0
                    val += math.sin(2 * math.pi * f * dt) * math.exp(-dt * 30.0) * 0.32
                elif kind == "whoosh" and dt < 0.22:
                    # Filtered noise-like FM sweep
                    f = 180.0 + 700.0 * math.sin(math.pi * dt / 0.22)
                    val += math.sin(2 * math.pi * f * dt + 4.0 * math.sin(90.0 * dt)) * math.sin(math.pi * dt / 0.22) * 0.22
                elif kind == "slam" and dt < 0.28:
                    f = 95.0 * math.exp(-dt * 12.0) + 32.0
                    val += math.sin(2 * math.pi * f * dt) * math.exp(-dt * 10.0) * 0.48
                elif kind == "ding" and dt < 0.35:
                    val += (
                        math.sin(2 * math.pi * 1046.5 * dt) * 0.6
                        + math.sin(2 * math.pi * 1568.0 * dt) * 0.4
                    ) * math.exp(-dt * 8.0) * 0.30

        s = max(-0.95, min(0.95, val))
        struct.pack_into("<h", buf, i * 2, int(s * 32767))

    with wave.open(str(bgm_wav), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(bytes(buf))


def main() -> None:
    vo_wav = ASSETS_DIR / "voiceover.wav"
    bgm_wav = ASSETS_DIR / "bgm.wav"
    mix_m4a = ASSETS_DIR / "mix.m4a"

    dur = generate_tts(vo_wav)
    print(f"VO_DURATION_SEC={dur:.3f}")
    synth_bgm_and_sfx(dur, bgm_wav)

    # Mix VO (loud, clear) + BGM/SFX (ducked to ~24%) into mix.m4a
    cmd = [
        "ffmpeg",
        "-y",
        "-i",
        str(vo_wav),
        "-i",
        str(bgm_wav),
        "-filter_complex",
        "[0:a]volume=1.15[vo];[1:a]volume=0.28[bg];[vo][bg]amix=inputs=2:duration=first:dropout_transition=1,alimiter=limit=0.95[out]",
        "-map",
        "[out]",
        "-c:a",
        "aac",
        "-b:a",
        "256k",
        str(mix_m4a),
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    print(f"MIX_OK={mix_m4a}")


if __name__ == "__main__":
    main()
