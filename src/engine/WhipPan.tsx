import { useSceneFrame } from "./frame";
import React from "react";
import { AbsoluteFill, interpolate } from "remotion";

export function getWhipPanStyle(
  frame: number,
  cutFrames: number[],
  duration = 12
): React.CSSProperties {
  const half = duration / 2;
  for (const cut of cutFrames) {
    const delta = frame - cut;
    if (Math.abs(delta) <= half) {
      if (delta < 0) {
        // Outgoing shot whips fast to the left
        const p = (delta + half) / half; // 0 -> 1
        const tx = interpolate(p, [0, 1], [0, -720]);
        const blur = interpolate(p, [0, 1], [0, 14]);
        return {
          transform: `translateX(${tx}px) scale(${1 + p * 0.08})`,
          filter: `blur(${blur}px)`,
        };
      } else {
        // Incoming shot whips fast in from the right
        const p = delta / half; // 0 -> 1
        const tx = interpolate(p, [0, 1], [720, 0]);
        const blur = interpolate(p, [0, 1], [14, 0]);
        return {
          transform: `translateX(${tx}px) scale(${1 + (1 - p) * 0.08})`,
          filter: `blur(${blur}px)`,
        };
      }
    }
  }
  return {};
}

export const WhipPan: React.FC<{ atFrame: number; duration?: number }> = ({
  atFrame,
  duration = 12,
}) => {
  const frame = useSceneFrame();
  const half = duration / 2;
  const dist = Math.abs(frame - atFrame);
  if (dist > half) return null;

  const opacity = interpolate(dist, [0, half], [0.95, 0], {
    extrapolateRight: "clamp",
  });
  const shift = interpolate(frame - atFrame, [-half, half], [360, -360]);

  return (
    <AbsoluteFill
      style={{
        opacity,
        transform: `translateX(${shift}px)`,
        background:
          "linear-gradient(90deg, rgba(15,23,42,0.75) 0%, rgba(255,255,255,0.55) 28%, rgba(56,189,248,0.45) 50%, rgba(255,255,255,0.55) 72%, rgba(15,23,42,0.75) 100%)",
        filter: "blur(8px)",
        pointerEvents: "none",
      }}
    />
  );
};
