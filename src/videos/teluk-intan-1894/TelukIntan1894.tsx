import { useSceneFrame } from "../../engine/frame";
import React, { useMemo } from "react";
import { AbsoluteFill, interpolate, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Character3D } from "../../engine/Character3D";
import { Elephant3D } from "../../engine/Elephant3D";
import { Train3D } from "../../engine/Train3D";
import { JungleTrees, RailwayTrack, SignBoard3D } from "../../engine/Props3D";
import { CaptionCue, Captions } from "../../engine/Captions";
import { getToonGradientMap } from "../../engine/toon";

const CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 2.3, text: "Pada tahun 1894," },
  { startSec: 2.3, endSec: 4.5, text: "seekor gajah liar" },
  { startSec: 4.5, endSec: 6.4, text: "berdiri di atas landasan," },
  { startSec: 6.4, endSec: 8.6, text: "dan gajah itu MENANG." },
  { startSec: 8.6, endSec: 11.8, text: "17 September 1894" },
  { startSec: 11.8, endSec: 15.2, text: "di Teluk Anson, Perak." },
  { startSec: 15.2, endSec: 19.0, text: "Kereta api wap 3 gerabak" },
  { startSec: 19.0, endSec: 22.5, text: "menuju ke Teluk Anson." },
  { startSec: 22.5, endSec: 26.2, text: "Sekawanan gajah di landasan!" },
  { startSec: 26.2, endSec: 30.0, text: "Gajah jantan tak berganjak." },
  { startSec: 30.0, endSec: 34.5, text: "Melindungi kawanannya..." },
  { startSec: 34.5, endSec: 38.5, text: "atau menuntut bela." },
  { startSec: 38.5, endSec: 42.8, text: "Merempuh dari hadapan!" },
  { startSec: 42.8, endSec: 47.0, text: "Lokomotif tergelincir!" },
  { startSec: 47.0, endSec: 52.5, text: "Papan peringatan Sungai Kerawai" },
  { startSec: 52.5, endSec: 57.5, text: "kekal sampai hari ini." },
  { startSec: 57.5, endSec: 62.32, text: "Gajah tumbangkan kereta api besi." },
];

type Pose = { pos: [number, number, number]; look: [number, number, number] };

function getActPose(frame: number): Pose {
  if (frame < 192) {
    const x = interpolate(frame, [0, 192], [8.6, 6.8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const camZ = interpolate(frame, [0, 192], [1.4, 0.2], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const lookZ = interpolate(frame, [0, 192], [1.9, 0.7], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return { pos: [x, 2.4, camZ], look: [0, 1.35, lookZ] };
  }
  if (frame < 570) {
    return { pos: [5.4, 2.6, 5.4], look: [-0.4, 1.4, -0.4] };
  }
  if (frame < 1140) {
    const x = interpolate(frame, [570, 1140], [5.0, 4.0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return { pos: [x, 2.8, -2.4], look: [0, 1.35, 3.8] };
  }
  if (frame < 1440) {
    const x = interpolate(frame, [1140, 1285], [7.2, 6.6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const shake = frame >= 1285 && frame < 1320 ? Math.sin(frame * 2.5) * 0.28 : 0;
    return { pos: [x + shake, 2.6 + shake * 0.5, 0.2], look: [-0.4, 1.3, -0.5] };
  }
  const z = interpolate(frame, [1440, 1870], [8.6, 7.4], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return { pos: [0.0, 2.1, z], look: [0, 1.75, 2.4] };
}

const CUTS = [192, 570, 1140, 1440];
const PAN_HALF = 9;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

const CameraRig: React.FC = () => {
  const frame = useSceneFrame();
  const { camera } = useThree();

  for (const cut of CUTS) {
    if (frame >= cut - PAN_HALF && frame <= cut + PAN_HALF) {
      const tRaw = (frame - (cut - PAN_HALF)) / (PAN_HALF * 2);
      const t = easeInOutCubic(tRaw);
      const fromPose = getActPose(cut - 1);
      const toPose = getActPose(cut);
      const arc = Math.sin(tRaw * Math.PI);

      camera.position.set(
        THREE.MathUtils.lerp(fromPose.pos[0], toPose.pos[0], t) + arc * 0.9,
        THREE.MathUtils.lerp(fromPose.pos[1], toPose.pos[1], t) + arc * 0.45,
        THREE.MathUtils.lerp(fromPose.pos[2], toPose.pos[2], t)
      );
      camera.lookAt(
        THREE.MathUtils.lerp(fromPose.look[0], toPose.look[0], t),
        THREE.MathUtils.lerp(fromPose.look[1], toPose.look[1], t),
        THREE.MathUtils.lerp(fromPose.look[2], toPose.look[2], t)
      );
      return null;
    }
  }

  const pose = getActPose(frame);
  camera.position.set(pose.pos[0], pose.pos[1], pose.pos[2]);
  camera.lookAt(pose.look[0], pose.look[1], pose.look[2]);
  return null;
};

const CrashEffect3D: React.FC<{ impactFrame: number }> = ({ impactFrame }) => {
  const frame = useSceneFrame();
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  if (frame < impactFrame) return null;

  const dt = frame - impactFrame;
  const burstScale = interpolate(dt, [0, 6, 32], [0.2, 1.45, 0.0], {
    extrapolateRight: "clamp",
  });

  const debris = [
    { vx: -0.14, vy: 0.24, vz: -0.11, col: "#B45309", s: [0.35, 0.1, 0.12] },
    { vx: 0.12, vy: 0.28, vz: -0.06, col: "#FACC15", s: [0.22, 0.22, 0.22] },
    { vx: -0.18, vy: 0.19, vz: 0.08, col: "#DC2626", s: [0.28, 0.12, 0.14] },
    { vx: 0.15, vy: 0.22, vz: 0.05, col: "#94A3B8", s: [0.2, 0.18, 0.18] },
    { vx: -0.1, vy: 0.31, vz: -0.15, col: "#D97706", s: [0.4, 0.09, 0.1] },
    { vx: 0.08, vy: 0.25, vz: -0.18, col: "#F97316", s: [0.24, 0.16, 0.16] },
  ];

  return (
    <group position={[0, 1.2, 0.15]}>
      {/* Expanding 3D comic starburst shockwave */}
      {burstScale > 0.02 && (
        <group scale={burstScale}>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <mesh key={i} rotation={[0, 0, (i * Math.PI) / 4]}>
              <coneGeometry args={[0.38, 1.55, 5]} />
              <meshBasicMaterial color={i % 2 === 0 ? "#FACC15" : "#F97316"} />
            </mesh>
          ))}
          <mesh>
            <sphereGeometry args={[0.55, 12, 12]} />
            <meshBasicMaterial color="#FEF08A" />
          </mesh>
        </group>
      )}

      {/* Flying splinters, metal shards & debris */}
      {debris.map((d, idx) => {
        const t = Math.min(dt, 45);
        const px = d.vx * t;
        const py = Math.max(-0.95, d.vy * t - 0.011 * t * t);
        const pz = d.vz * t;
        return (
          <mesh
            key={`deb-${idx}`}
            position={[px, py, pz]}
            rotation={[t * 0.25 + idx, t * 0.3, idx]}
            castShadow
          >
            <boxGeometry args={d.s as [number, number, number]} />
            <meshToonMaterial color={d.col} gradientMap={gradientMap} />
          </mesh>
        );
      })}
    </group>
  );
};

const SceneContent: React.FC = () => {
  const frame = useSceneFrame();

  const isAct3 = frame >= 570 && frame < 1140;
  const isAct4 = frame >= 1140 && frame < 1440;
  const crewExpression =
    frame < 570
      ? "happy"
      : frame < 1140
      ? "shocked"
      : frame < 1315
      ? "scared"
      : "relief";
  const elephantExpression =
    frame >= 1431 ? "proud" : isAct4 ? "angry" : "determined";

  // Zero phasing: Act 2 train clears forward off-screen before Act 3 elephant appears at f567
  const showMainElephant = frame < 201 || (frame >= 567 && frame < 1449);
  const showAct2Sign = frame >= 183 && frame < 579;
  const showHerd = frame >= 567 && frame < 1149;
  const showAct5Plaque = frame >= 1431;
  const showTrain = frame < 562 || (frame >= 570 && frame < 1449);

  // Train stays behind elephant until f201, rolls past in Act 2, then starts at -11.5 in Act 3
  const trainZ =
    frame < 201
      ? interpolate(frame, [0, 192, 201], [-5.2, -2.1, -1.9])
      : frame < 562
      ? interpolate(frame, [201, 562], [-1.9, 12.5])
      : frame < 1140
      ? interpolate(frame, [570, 1140], [-11.5, -4.2])
      : interpolate(frame, [1140, 1285], [-4.2, -1.95], { extrapolateRight: "clamp" });

  // Elephant charges forward to meet nose at f1285, then recoils slightly victorious
  const elephantZ =
    frame < 1140
      ? 2.4
      : frame < 1285
      ? interpolate(frame, [1140, 1285], [4.5, 2.0])
      : interpolate(frame, [1285, 1315], [2.0, 2.45], { extrapolateRight: "clamp" });

  const derailed = frame >= 1285;

  return (
    <>
      <CameraRig />
      <color attach="background" args={["#60A5FA"]} />
      <fog attach="fog" args={["#BAE6FD", 18, 42]} />

      <hemisphereLight args={["#F0F9FF", "#84CC16", 0.95]} />
      <directionalLight
        position={[8, 14, 9]}
        intensity={1.75}
        color="#FFFBEB"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight position={[-8, 7, -6]} intensity={0.85} color="#E0F2FE" />
      <directionalLight position={[4, 3, -9]} intensity={0.45} color="#FEF08A" />

      <RailwayTrack length={55} />
      <JungleTrees />

      {showMainElephant && (
        <Elephant3D
          position={[0, 0, elephantZ]}
          rotationY={Math.PI}
          scale={0.95}
          charging={isAct4 && frame < 1285}
          expression={elephantExpression}
        />
      )}

      {showHerd && (
        <>
          <Elephant3D position={[-2.0, 0, 7.2]} rotationY={Math.PI * 0.92} scale={0.85} />
          <Elephant3D position={[2.1, 0, 7.6]} rotationY={Math.PI * 1.08} scale={0.9} />
        </>
      )}

      {showTrain && (
        <group position={[0, 0, trainZ]}>
          <Train3D
            derailed={derailed}
            impactFrame={1285}
            passengerExpression={crewExpression}
          />
          <Character3D
            position={[0, 1.9, -1.6]}
            shirtColor="#1D4ED8"
            hatColor="#0F172A"
            expression={crewExpression}
            sweat={isAct3 || isAct4}
            waveArm={isAct3 || (isAct4 && frame < 1315)}
            scale={0.75}
          />
        </group>
      )}

      <CrashEffect3D impactFrame={1285} />

      {showAct2Sign && (
        <SignBoard3D
          position={[-2.4, 0, -0.4]}
          title="17 SEPT 1894"
          subtitle="TELUK ANSON, PERAK"
          bg="#FEF3C7"
          fg="#78350F"
        />
      )}

      {showAct5Plaque && (
        <>
          <SignBoard3D
            position={[0, 0.75, 2.4]}
            title="17th SEPT. 1894"
            subtitle="IN DEFENSE OF HIS HERD"
            bg="#F8FAFC"
            fg="#0F172A"
          />
          <Elephant3D position={[0, 0, -2.0]} rotationY={0} scale={1.15} expression="proud" />
        </>
      )}
    </>
  );
};

export const TelukIntan1894: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#0F172A" }}>
      <ThreeCanvas
        shadows
        width={width}
        height={height}
        camera={{ position: [8.6, 2.4, 1.4], fov: 40 }}
      >
        <SceneContent />
      </ThreeCanvas>

      {/* Subtle cinematic vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 45%, transparent 55%, rgba(15, 23, 42, 0.38) 100%)",
          pointerEvents: "none",
        }}
      />

      <Captions cues={CUES} />
    </AbsoluteFill>
  );
};
