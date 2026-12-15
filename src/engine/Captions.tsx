import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { useSceneFrame } from "./frame";
import "@fontsource-variable/inter";

export interface CaptionCue {
  startSec: number;
  endSec: number;
  text: string;
}

export const Captions: React.FC<{ cues: CaptionCue[] }> = ({ cues }) => {
  const frame = useSceneFrame();
  const fps = 30;
  const t = frame / fps;

  const active = cues.find((c) => t >= c.startSec && t < c.endSec);
  if (!active) return null;

  const ageFrames = Math.max(0, (t - active.startSec) * fps);
  const popScale = interpolate(ageFrames, [0, 3], [0.88, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: "66.5%",
          left: "10%",
          right: "10%",
          transform: `translateY(-50%) scale(${popScale})`,
          fontFamily: "'Inter Variable', sans-serif",
          fontWeight: 900,
          fontSize: 34,
          lineHeight: 1.15,
          color: "#FFFFFF",
          textAlign: "center",
          WebkitTextStroke: "9px #000000",
          paintOrder: "stroke fill",
          textShadow: "0 3px 0 #000000",
        }}
      >
        {active.text}
      </div>
    </AbsoluteFill>
  );
};
