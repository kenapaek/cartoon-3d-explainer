import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { useSceneFrame } from "./frame";

export interface WhipPanEvent {
  frame: number;
  direction: "left" | "right";
}

export const WhipPanOverlay: React.FC<{ events: WhipPanEvent[] }> = ({ events }) => {
  const frame = useSceneFrame();
  const half = 4;

  const active = events.find((e) => Math.abs(frame - e.frame) <= half);
  if (!active) return null;

  const progress = (frame - (active.frame - half)) / (half * 2);
  const opacity = interpolate(progress, [0, 0.5, 1], [0, 0.88, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shift =
    active.direction === "left"
      ? interpolate(progress, [0, 1], [120, -120])
      : interpolate(progress, [0, 1], [-120, 120]);

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: -160,
          opacity,
          transform: `translateX(${shift}px) skewX(${active.direction === "left" ? -14 : 14}deg)`,
          background:
            "repeating-linear-gradient(90deg, rgba(255,255,255,0.0) 0px, rgba(255,255,255,0.55) 28px, rgba(15,23,42,0.45) 56px, rgba(255,255,255,0.0) 96px)",
          filter: "blur(8px)",
        }}
      />
    </AbsoluteFill>
  );
};
