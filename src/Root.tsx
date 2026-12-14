import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { ChopeTissue, TOTAL_FRAMES } from "./videos/chope-tissue/ChopeTissue";
import { FrameOverrideContext } from "./engine/frame";

const MAX_FRAME = TOTAL_FRAMES - 1;

const getActLabel = (f: number) =>
  f < 135 ? "A1" : f < 486 ? "A2" : f < 1086 ? "A3" : f < 1440 ? "A4" : "A5";

const PreviewBadge: React.FC<{ idx: number; mapped: number }> = ({ idx, mapped }) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <div
      style={{
        position: "absolute",
        top: 18,
        left: 18,
        background: "rgba(15, 23, 42, 0.88)",
        color: "#FFFFFF",
        fontFamily: "monospace",
        fontWeight: 900,
        fontSize: 34,
        padding: "8px 16px",
        borderRadius: 10,
        border: "3px solid #FACC15",
      }}
    >
      #{String(idx + 1).padStart(2, "0")} {getActLabel(mapped)} {(mapped / 30).toFixed(1)}s (f{mapped})
    </div>
  </AbsoluteFill>
);

const Preview60: React.FC = () => {
  const frame = useCurrentFrame();
  const mapped = Math.min(MAX_FRAME, Math.round(frame * (MAX_FRAME / 59)));
  return (
    <FrameOverrideContext.Provider value={mapped}>
      <ChopeTissue />
      <PreviewBadge idx={frame} mapped={mapped} />
    </FrameOverrideContext.Provider>
  );
};

const Preview60B: React.FC = () => {
  const frame = useCurrentFrame();
  const mapped = Math.min(MAX_FRAME, Math.round((frame + 0.5) * (MAX_FRAME / 60)));
  return (
    <FrameOverrideContext.Provider value={mapped}>
      <ChopeTissue />
      <PreviewBadge idx={frame} mapped={mapped} />
    </FrameOverrideContext.Provider>
  );
};

const TRANSITION_FRAMES: number[] = [
  ...Array.from({ length: 15 }, (_, i) => 128 + i),
  ...Array.from({ length: 15 }, (_, i) => 479 + i),
  ...Array.from({ length: 15 }, (_, i) => 1079 + i),
  ...Array.from({ length: 15 }, (_, i) => 1433 + i),
];

const PreviewTransitions: React.FC = () => {
  const frame = useCurrentFrame();
  const mapped = TRANSITION_FRAMES[Math.min(59, frame)];
  return (
    <FrameOverrideContext.Provider value={mapped}>
      <ChopeTissue />
      <PreviewBadge idx={frame} mapped={mapped} />
    </FrameOverrideContext.Provider>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Main"
        component={ChopeTissue}
        durationInFrames={TOTAL_FRAMES}
        fps={30}
        width={720}
        height={1280}
      />
      <Composition
        id="Preview60"
        component={Preview60}
        durationInFrames={60}
        fps={10}
        width={720}
        height={1280}
      />
      <Composition
        id="Preview60B"
        component={Preview60B}
        durationInFrames={60}
        fps={10}
        width={720}
        height={1280}
      />
      <Composition
        id="PreviewTransitions"
        component={PreviewTransitions}
        durationInFrames={60}
        fps={10}
        width={720}
        height={1280}
      />
    </>
  );
};
