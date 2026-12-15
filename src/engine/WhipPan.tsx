import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { useSceneFrame } from "./frame";

export interface WhipPanEvent {
  frame: number;
  direction: "left" | "right";
}

/**
 * Returns horizontal whip offset (px) and blur (px) across a 9-frame whip-pan
 * (matches the measured 8-9 frame transitions in the reference video).
 * Apply to the 3D canvas wrapper for genuine horizontal scene smear.
 */
export const useWhipPanStyle = (events: WhipPanEvent[]): React.CSSProperties => {
  const frame = useSceneFrame();
  const half = 4;
  const active = events.find((e) => Math.abs(frame - e.frame) <= half);
  if (!active) return {};

  const progress = (frame - (active.frame - half)) / (half * 2);
  const dir = active.direction === "left" ? -1 : 1;
  // Whip out during first half, whip in from opposite edge during second half
  const tx =
    progress < 0.5
      ? interpolate(progress, [0, 0.5], [0, dir * 180])
      : interpolate(progress, [0.5, 1], [-dir * 180, 0]);
  const blur = interpolate(progress, [0, 0.5, 1], [0, 14, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return {
    transform: `translateX(${tx}px) scale(1.06)`,
    filter: `blur(${blur.toFixed(1)}px)`,
  };
};

export const WhipPanOverlay: React.FC<{ events: WhipPanEvent[] }> = ({ events }) => {
  const frame = useSceneFrame();
  const half = 4;

  const active = events.find((e) => Math.abs(frame - e.frame) <= half);
  if (!active) return null;

  const progress = (frame - (active.frame - half)) / (half * 2);
  const opacity = interpolate(progress, [0, 0.5, 1], [0, 0.45, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shift =
    active.direction === "left"
      ? interpolate(progress, [0, 1], [160, -160])
      : interpolate(progress, [0, 1], [-160, 160]);

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: -160,
          opacity,
          transform: `translateX(${shift}px)`,
          background:
            "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.35) 50%, rgba(255,255,255,0) 100%)",
          filter: "blur(12px)",
        }}
      />
    </AbsoluteFill>
  );
};
