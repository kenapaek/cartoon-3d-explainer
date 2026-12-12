---
videomd: 1
part: remake
tokens: 5866
---

## Remake plan

### Step by step

This is a 3D / animation. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: write yours in the same 17 steps as the original (narrative line under “Content and structure”)
2. **Collect material**: one reference image per recurring character to lock appearance across shots: Brad Wilson, U.S. Mint Official, Bank Teller
3. **Generate**: 6 calls (45 s), several shots each. Each shot gets one source frame for composition (subtitles erased, in `remake/refs/`), the swapped-in people, animals and products get reference images, and the prompt lists the shots in order
4. **Adapt the prompts to your model**: each unit's draft is already laid out in MiniMax H3 / H3 Max's shot, tag and audio format; refine it against the model's prompt guide before generating, or have the agent rewrite it against the guide
5. **Voice**: the original is TTS voice-over; record it yourself or use TTS
6. **Edit**: follow the order and lengths in the shot list; the original has 20 shots at 2.3s each; 13 transitions under “Edit”
7. **Subtitles and styled text**: timing and style under “Packaging layer”
8. **Music**: find a track at the same tempo and mood (source: to confirm, about 132 BPM, F major)
9. **Sound effects**: 24; place similar ones from a library at the times under “Sound”
10. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

**20 3D render shots → 6 generation units, 6 MiniMax H3 / H3 Max calls**

### Generation units

- **How it is generated**: multi-shot from key frames

| Part | Shots | Time | Length | Prepare |
|---|---|---|---|---|
| G1 | #1, #2 | 0.0–8.7s | 8.7s | reference images |
| G2 | #3–#6 | 8.7–17.6s | 8.9s | reference images |
| G3 | #7–#10 | 17.6–24.4s | 6.8s | reference images |
| G4 | #11–#14 | 24.4–31.5s | generate 8s, trim to 7.1s | reference images |
| G5 | #15–#17 | 31.5–37.4s | 5.9s | reference images |
| G6 | #18–#20 | 37.4–45.4s | generate 9s, trim to 8.0s | reference images |

**Why it is split this way**

- Grouping: consecutive shots share a call where they fit, ≤10s per call, ≤4 shots; a long stretch is cut at a scene change first
- Inputs: the model also takes reference video, but key frames are used here: one key frame per shot fixes composition and look, swapped-in things get their own images
- Audio: the model can generate action sound effects and ambience along with the picture; voice-over is better done as separate TTS and mixed in, so copy and timing stay editable

**Frames to make first (20)**

When swapping people or products, or switching to shot-by-shot image-to-video, prepare each shot's first frame as below:

| Shot | Role | How | Reference images | Save as |
|---|---|---|---|---|
| #1 | first frame | text-to-image (also serves as character anchor image) | `shots/shot_001_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot001.png` |
| #2 | first frame | image-to-image / reference edit (lock character look) | anchor frame from shot #1 (locks U.S. Mint Official look and outfit); `shots/shot_002_first.jpg` (source first frame: shot framing and pose reference) | `remake/redrawn/shot002.png` |
| #3 | first frame | image-to-image / reference edit (lock character look) | anchor frame from shot #1 (locks U.S. Mint Official look and outfit); `shots/shot_003_first.jpg` (source first frame: shot framing and pose reference) | `remake/redrawn/shot003.png` |
| #4 | first frame | image-to-image / reference edit (lock character look) | anchor frame from shot #1 (locks Brad Wilson look and outfit); `shots/shot_004_first.jpg` (source first frame: shot framing and pose reference) | `remake/redrawn/shot004.png` |
| #5 | first frame | image-to-image / reference edit (lock character look) | anchor frame from shot #1 (locks Brad Wilson look and outfit); `shots/shot_005_first.jpg` (source first frame: shot framing and pose reference) | `remake/redrawn/shot005.png` |
| #6 | first frame | image-to-image / reference edit (lock character look) | anchor frame from shot #1 (locks Brad Wilson look and outfit); `shots/shot_006_first.jpg` (source first frame: shot framing and pose reference) | `remake/redrawn/shot006.png` |
| #7 | first frame | image-to-image / reference edit (lock character look) | anchor frame from shot #1 (locks Brad Wilson look and outfit); `shots/shot_007_first.jpg` (source first frame: shot framing and pose reference) | `remake/redrawn/shot007.png` |
| #8 | first frame | image-to-image / reference edit (lock character look) | anchor frame from shot #7 (locks Bank Teller look and outfit); `shots/shot_008_first.jpg` (source first frame: shot framing and pose reference) | `remake/redrawn/shot008.png` |
| #9 | first frame | image-to-image / reference edit (lock character look) | anchor frame from shot #1 (locks Brad Wilson look and outfit); `shots/shot_009_first.jpg` (source first frame: shot framing and pose reference) | `remake/redrawn/shot009.png` |
| #10 | first frame | image-to-image / reference edit (lock character look) | anchor frame from shot #1 (locks Brad Wilson look and outfit); `shots/shot_010_first.jpg` (source first frame: shot framing and pose reference) | `remake/redrawn/shot010.png` |
| #11 | first frame | image-to-image / reference edit (lock character look) | anchor frame from shot #1 (locks Brad Wilson look and outfit); `shots/shot_011_first.jpg` (source first frame: shot framing and pose reference) | `remake/redrawn/shot011.png` |
| #12 | first frame | image-to-image / reference edit (lock character look) | anchor frame from shot #1 (locks Brad Wilson look and outfit); `shots/shot_012_first.jpg` (source first frame: shot framing and pose reference) | `remake/redrawn/shot012.png` |
| #13 | first frame | image-to-image / reference edit (lock character look) | anchor frame from shot #1 (locks U.S. Mint Official look and outfit); `shots/shot_013_first.jpg` (source first frame: shot framing and pose reference) | `remake/redrawn/shot013.png` |
| #14 | first frame | image-to-image / reference edit (lock character look) | anchor frame from shot #1 (locks U.S. Mint Official look and outfit); `shots/shot_014_first.jpg` (source first frame: shot framing and pose reference) | `remake/redrawn/shot014.png` |
| #15 | first frame | image-to-image / reference edit (lock character look) | anchor frame from shot #1 (locks U.S. Mint Official look and outfit); `shots/shot_015_first.jpg` (source first frame: shot framing and pose reference) | `remake/redrawn/shot015.png` |
| #16 | first frame | image-to-image / reference edit (lock character look) | anchor frame from shot #1 (locks U.S. Mint Official look and outfit); `shots/shot_016_first.jpg` (source first frame: shot framing and pose reference) | `remake/redrawn/shot016.png` |
| #17 | first frame | image-to-image / reference edit (lock character look) | anchor frame from shot #1 (locks U.S. Mint Official look and outfit); `shots/shot_017_first.jpg` (source first frame: shot framing and pose reference) | `remake/redrawn/shot017.png` |
| #18 | first frame | image-to-image / reference edit (lock character look) | anchor frame from shot #1 (locks Brad Wilson look and outfit); `shots/shot_018_first.jpg` (source first frame: shot framing and pose reference) | `remake/redrawn/shot018.png` |
| #19 | first frame | image-to-image / reference edit (lock character look) | anchor frame from shot #1 (locks U.S. Mint Official look and outfit); `shots/shot_019_first.jpg` (source first frame: shot framing and pose reference) | `remake/redrawn/shot019.png` |
| #20 | first frame | image-to-image / reference edit (lock character look) | anchor frame from shot #1 (locks U.S. Mint Official look and outfit); `shots/shot_020_first.jpg` (source first frame: shot framing and pose reference) | `remake/redrawn/shot020.png` |

- **#1 first frame (text-to-image (also serves as character anchor image))**
  - Image prompt: Vertical 9:16. medium shot, subject in the left of the frame, camera push-in. Medium shot of Brad (striped yellow/blue shirt, brown hair) behind a wooden stand labeled '$3,000,000' in front of brick buildings; stacks of cash are replaced by a pouring crate of gold coins held by the Mint official
- **#2 first frame (image-to-image / reference edit (lock character look))**
  - Image prompt: Keep the exact facial features and outfit from shot #1's anchor image: Vertical 9:16. medium close-up, subject centred in frame, camera push-in. Medium-wide shot outside the U.S. Mint neoclassical building; the white-haired Mint official in a navy suit holds up a gold coin behind a 'U.S. MINT DOLLAR COINS' booth while bystanders walk past ignoring it
- **#3 first frame (image-to-image / reference edit (lock character look))**
  - Image prompt: Keep the exact facial features and outfit from shot #1's anchor image: Vertical 9:16. medium close-up, subject centred in frame, camera push-in. Close-up on the Mint official behind the booth as a white sign '1 COIN = $1' and a red 'FREE SHIPPING' stamp slam onto the counter
- **#4 first frame (image-to-image / reference edit (lock character look))**
  - Image prompt: Keep the exact facial features and outfit from shot #1's anchor image: Vertical 9:16. medium close-up, subject centred in frame, camera push-in. Side-angle medium shot of Brad walking up to the U.S. Mint booth, eyeing the 'CREDIT CARDS OK' sign next to a barrel of gold coins
- **#5 first frame (image-to-image / reference edit (lock character look))**
  - Image prompt: Keep the exact facial features and outfit from shot #1's anchor image: Vertical 9:16. medium close-up, subject in the left of the frame, camera push-in. Close-up of Brad holding a blue 'REWARDS CARD 1 POINT = $1 SPENT' card, cutting to a green terminal screen showing 'POINTS +84'
- **#6 first frame (image-to-image / reference edit (lock character look))**
  - Image prompt: Keep the exact facial features and outfit from shot #1's anchor image: Vertical 9:16. medium close-up, subject in the lower right of the frame, camera push-in. Wide shot of Brad cheering on his porch in front of a blue suburban house as a sweating delivery driver hauls stacked 'U.S. MINT $1 COINS' boxes
- **#7 first frame (image-to-image / reference edit (lock character look))**
  - Image prompt: Keep the exact facial features and outfit from shot #1's anchor image: Vertical 9:16. medium close-up, subject centred in frame, camera push-in. Medium shot inside the bank lobby; Brad carries stacked coin boxes up to a teller with a red bun in a green uniform under a 'BANK' sign
- **#8 first frame (image-to-image / reference edit (lock character look))**
  - Image prompt: Keep the exact facial features and outfit from shot #7's anchor image: Vertical 9:16. medium close-up, subject centred in frame, camera push-in. Close-up on a bank monitor displaying 'CARD BALANCE $3,000.00' flipping to '$0.00 PAID'
- **#9 first frame (image-to-image / reference edit (lock character look))**
  - Image prompt: Keep the exact facial features and outfit from shot #1's anchor image: Vertical 9:16. medium close-up, subject in the lower middle of the frame, camera push-in. Medium close-up of Brad smiling and holding up a smartphone showing 'MILES 3,570' inside the bank
- **#10 first frame (image-to-image / reference edit (lock character look))**
  - Image prompt: Keep the exact facial features and outfit from shot #1's anchor image: Vertical 9:16. medium close-up, subject in the left of the frame, camera push-in. Wide shot of Brad waving on his suburban porch as 'U.S. MINT $1 COINS' boxes stack higher on the left
- **#11 first frame (image-to-image / reference edit (lock character look))**
  - Image prompt: Keep the exact facial features and outfit from shot #1's anchor image: Vertical 9:16. medium close-up, subject centred in frame, camera push-in. Medium shot of Brad holding a red calendar card flipping to 'MONTH 4' beside a tall wall of coin boxes
- **#12 first frame (image-to-image / reference edit (lock character look))**
  - Image prompt: Keep the exact facial features and outfit from shot #1's anchor image: Vertical 9:16. medium close-up, subject in the left of the frame, camera push-in. Wide shot of Brad loading coin boxes into a red pickup truck parked in his driveway
- **#13 first frame (image-to-image / reference edit (lock character look))**
  - Image prompt: Keep the exact facial features and outfit from shot #1's anchor image: Vertical 9:16. medium close-up, subject in the lower middle of the frame, camera push-in. Medium shot inside the Mint office; the official looks shocked holding a floor-length 'ORDERS' receipt listing thousands of '$1 COINS'
- **#14 first frame (image-to-image / reference edit (lock character look))**
  - Image prompt: Keep the exact facial features and outfit from shot #1's anchor image: Vertical 9:16. medium close-up, subject centred in frame, camera push-in. Close-up over the official's desk as he writes with a blue pen on a notepad: 'WHAT ARE YOU DOING WITH ALL THESE COINS'
- **#15 first frame (image-to-image / reference edit (lock character look))**
  - Image prompt: Keep the exact facial features and outfit from shot #1's anchor image: Vertical 9:16. medium close-up, subject centred in frame, camera push-in. Medium shot of the Mint official at a 'U.S. MINT' podium with microphones outside the building, nervously answering a reporter
- **#16 first frame (image-to-image / reference edit (lock character look))**
  - Image prompt: Keep the exact facial features and outfit from shot #1's anchor image: Vertical 9:16. medium shot, subject in the upper middle of the frame, camera push-in. Medium shot of the Mint official slamming a wooden mallet/gavel onto the credit card terminal at the booth
- **#17 first frame (image-to-image / reference edit (lock character look))**
  - Image prompt: Keep the exact facial features and outfit from shot #1's anchor image: Vertical 9:16. medium close-up, subject in the lower middle of the frame, camera push-in. Wide-ish front shot of the official holding the mallet over the smoking/broken card reader under the 'STATES MINT' pediment
- **#18 first frame (image-to-image / reference edit (lock character look))**
  - Image prompt: Keep the exact facial features and outfit from shot #1's anchor image: Vertical 9:16. medium close-up, subject centred in frame, camera push-in. Medium shot inside an airplane cabin; Brad relaxes in a window seat beside a screen reading '4,000,000 MILES' and holds a gold 'ELITE STATUS FOR LIFE' card
- **#19 first frame (image-to-image / reference edit (lock character look))**
  - Image prompt: Keep the exact facial features and outfit from shot #1's anchor image: Vertical 9:16. medium close-up, subject centred in frame, camera push-in. Wide shot inside the bank vault as a massive pile of gold coins overflows in front of the stunned Mint official and sweating bank teller
- **#20 first frame (image-to-image / reference edit (lock character look))**
  - Image prompt: Keep the exact facial features and outfit from shot #1's anchor image: Vertical 9:16. medium close-up, subject in the left of the frame, camera push-in. Quick closing whip-pan shot back to the '$3,000,000' wooden stand with stacks of cash and the Mint official looking defeated

**G1 · shots #1, #2 · 8.7s**

- reference images: source frames of shots #1, #2 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; soft frontal light, cool tones, background clearly blurred.
[Shot 1] Medium shot of Brad (striped yellow/blue shirt, brown hair) behind a wooden stand labeled '$3,000,000' in front of brick buildings; stacks of cash are replaced by a pouring crate of gold coins held by the Mint official. (composition: <Picture 1>)
[Shot 2] At 00:04.300, the camera cuts to: Medium-wide shot outside the U.S. Mint neoclassical building; the white-haired Mint official in a navy suit holds up a gold coin behind a 'U.S. MINT DOLLAR COINS' booth while bystanders walk past ignoring it. (composition: <Picture 2>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G2 · shots #3–#6 · 8.9s**

- reference images: source frames of shots #3, #4, #5, #6 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; soft frontal light, cool tones, background clearly blurred.
[Shot 1] Close-up on the Mint official behind the booth as a white sign '1 COIN = $1' and a red 'FREE SHIPPING' stamp slam onto the counter. (composition: <Picture 1>)
[Shot 2] At 00:04.800, the camera cuts to: Side-angle medium shot of Brad walking up to the U.S. Mint booth, eyeing the 'CREDIT CARDS OK' sign next to a barrel of gold coins. (composition: <Picture 2>)
[Shot 3] At 00:06.067, the camera cuts to: Close-up of Brad holding a blue 'REWARDS CARD 1 POINT = $1 SPENT' card, cutting to a green terminal screen showing 'POINTS +84'. (composition: <Picture 3>)
[Shot 4] At 00:07.367, the camera cuts to: Wide shot of Brad cheering on his porch in front of a blue suburban house as a sweating delivery driver hauls stacked 'U.S. MINT $1 COINS' boxes. (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G3 · shots #7–#10 · 6.8s**

- reference images: source frames of shots #7, #8, #9, #10 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; soft frontal light, cool tones, background clearly blurred.
[Shot 1] Medium shot inside the bank lobby; Brad carries stacked coin boxes up to a teller with a red bun in a green uniform under a 'BANK' sign. (composition: <Picture 1>)
[Shot 2] At 00:01.733, the camera cuts to: Close-up on a bank monitor displaying 'CARD BALANCE $3,000.00' flipping to '$0.00 PAID'. (composition: <Picture 2>)
[Shot 3] At 00:02.900, the camera cuts to: Medium close-up of Brad smiling and holding up a smartphone showing 'MILES 3,570' inside the bank. (composition: <Picture 3>)
[Shot 4] At 00:04.700, the camera cuts to: Wide shot of Brad waving on his suburban porch as 'U.S. MINT $1 COINS' boxes stack higher on the left. (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G4 · shots #11–#14 · 7.1s**

- reference images: source frames of shots #11, #12, #13, #14 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; soft frontal light, cool tones, background clearly blurred.
[Shot 1] Medium shot of Brad holding a red calendar card flipping to 'MONTH 4' beside a tall wall of coin boxes. (composition: <Picture 1>)
[Shot 2] At 00:00.733, the camera cuts to: Wide shot of Brad loading coin boxes into a red pickup truck parked in his driveway. (composition: <Picture 2>)
[Shot 3] At 00:02.933, the camera cuts to: Medium shot inside the Mint office; the official looks shocked holding a floor-length 'ORDERS' receipt listing thousands of '$1 COINS'. (composition: <Picture 3>)
[Shot 4] At 00:04.166, the camera cuts to: Close-up over the official's desk as he writes with a blue pen on a notepad: 'WHAT ARE YOU DOING WITH ALL THESE COINS'. (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G5 · shots #15–#17 · 5.9s**

- reference images: source frames of shots #15, #16, #17 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; soft frontal light, cool tones, background clearly blurred.
[Shot 1] Medium shot of the Mint official at a 'U.S. MINT' podium with microphones outside the building, nervously answering a reporter. (composition: <Picture 1>)
[Shot 2] At 00:03.533, the camera cuts to: Medium shot of the Mint official slamming a wooden mallet/gavel onto the credit card terminal at the booth. (composition: <Picture 2>)
[Shot 3] At 00:04.900, the camera cuts to: Wide-ish front shot of the official holding the mallet over the smoking/broken card reader under the 'STATES MINT' pediment. (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G6 · shots #18–#20 · 8.0s**

- reference images: source frames of shots #18, #19, #20 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; soft frontal light, cool tones, background clearly blurred.
[Shot 1] Medium shot inside an airplane cabin; Brad relaxes in a window seat beside a screen reading '4,000,000 MILES' and holds a gold 'ELITE STATUS FOR LIFE' card. (composition: <Picture 1>)
[Shot 2] At 00:03.333, the camera cuts to: Wide shot inside the bank vault as a massive pile of gold coins overflows in front of the stunned Mint official and sweating bank teller. (composition: <Picture 2>)
[Shot 3] At 00:07.233, the camera cuts to: Quick closing whip-pan shot back to the '$3,000,000' wooden stand with stacks of cash and the Mint official looking defeated. (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**Prompt guides for MiniMax H3 / H3 Max**

- https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/docs/VIDEO_PROMPT_WRITING_GUIDE_base_en.md
- https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/docs/VIDEO_PROMPT_WRITING_GUIDE_ref_en.md
- https://platform.minimax.io/docs/api-reference/video-generation-v2-create
- https://docs.comfy.org/tutorials/video/minimax/minimax-h3-prompt-guide.md
- https://github.com/MiniMax-AI/MiniMax-H3/blob/main/skills/h3-prompt-writing/SKILL.md
- https://fuser.studio/articles/minimax-h3-prompt-guide
- https://fal.ai/learn/devs/minimax-h3-prompting-guide
