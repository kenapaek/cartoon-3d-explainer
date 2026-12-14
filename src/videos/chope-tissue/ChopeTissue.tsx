import React from "react";
import { AbsoluteFill, interpolate, spring } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { useSceneFrame } from "../../engine/frame";
import { Captions, CaptionCue } from "../../engine/Captions";
import { WhipPanOverlay, WhipPanEvent } from "../../engine/WhipPan";
import { Character3D } from "../../engine/Character3D";
import {
  TissuePacket3D,
  FoodCourtTable3D,
  Umbrella3D,
  CarKeys3D,
  Helmet3D,
  WaterBottle3D,
  FoodTray3D,
  SignBoard3D,
  Crown3D,
} from "../../engine/Props3D";

export const TOTAL_FRAMES = 1803; // 60.088s at 30fps

// Bahasa Melayu subtitles synced to the 60s English voiceover (2-3 words per cue)
const BM_CAPTIONS: CaptionCue[] = [
  // Act 1: Hook (0.0 - 4.5s)
  { startSec: 0.0, endSec: 1.0, text: "Di Malaysia," },
  { startSec: 1.0, endSec: 2.3, text: "sepaket tisu 20 sen" },
  { startSec: 2.3, endSec: 3.4, text: "lebih berkuasa" },
  { startSec: 3.4, endSec: 4.5, text: "dari pengawal keselamatan." },

  // Act 2: Setup (4.5 - 16.0s)
  { startSec: 4.5, endSec: 5.7, text: "Ini namanya 'chope'." },
  { startSec: 5.7, endSec: 7.1, text: "Waktu makan tengah hari," },
  { startSec: 7.1, endSec: 8.5, text: "medan selera jadi" },
  { startSec: 8.5, endSec: 9.6, text: "medan perang." },
  { startSec: 9.6, endSec: 10.7, text: "Tiada meja kosong." },
  { startSec: 10.7, endSec: 12.1, text: "Ratusan pekerja lapar." },
  { startSec: 12.1, endSec: 13.4, text: "Undang-undang tak bertulis:" },
  { startSec: 13.4, endSec: 14.7, text: "letak tisu atas meja," },
  { startSec: 14.7, endSec: 16.2, text: "kerusi itu milik kau." },

  // Act 3: Escalation Loop (16.2 - 36.0s)
  { startSec: 16.2, endSec: 18.0, text: "Mulanya cuma tisu." },
  { startSec: 18.0, endSec: 19.8, text: "Lepas tu makin kreatif." },
  { startSec: 19.8, endSec: 21.1, text: "Tiada tisu?" },
  { startSec: 21.1, endSec: 22.8, text: "Letak payung lipat." },
  { startSec: 22.8, endSec: 24.2, text: "Masih kalut?" },
  { startSec: 24.2, endSec: 26.0, text: "Campak kunci kereta." },
  { startSec: 26.0, endSec: 27.4, text: "Terlalu berani?" },
  { startSec: 27.4, endSec: 29.8, text: "Tinggal helmet motor terus!" },
  { startSec: 29.8, endSec: 31.6, text: "Deretan meja kosong" },
  { startSec: 31.6, endSec: 33.2, text: "dijaga lanyard, botol air," },
  { startSec: 33.2, endSec: 34.6, text: "dan sebatang pen." },
  { startSec: 34.6, endSec: 36.2, text: "Tiada siapa berani sentuh." },

  // Act 4: Conflict (36.2 - 48.0s)
  { startSec: 36.2, endSec: 37.8, text: "Sehinggalah satu Selasa." },
  { startSec: 37.8, endSec: 39.5, text: "Seorang pelancong ceria" },
  { startSec: 39.5, endSec: 41.2, text: "nampak meja kosong" },
  { startSec: 41.2, endSec: 42.6, text: "ada tisu kecil." },
  { startSec: 42.6, endSec: 44.2, text: "'Wah, tisu percuma!'" },
  { startSec: 44.2, endSec: 45.8, text: "Dia simpan dan duduk." },
  { startSec: 45.8, endSec: 48.0, text: "Seluruh medan selera senyap!" },

  // Act 5: Resolution & Callback (48.0 - 60.1s)
  { startSec: 48.0, endSec: 49.4, text: "Tiada siapa menjerit." },
  { startSec: 49.4, endSec: 50.8, text: "Tiada siapa panggil polis." },
  { startSec: 50.8, endSec: 52.8, text: "Cuma 40 rakyat Malaysia" },
  { startSec: 52.8, endSec: 54.4, text: "merenung penuh kecewa." },
  { startSec: 54.4, endSec: 56.2, text: "Dia bangun, letak balik," },
  { startSec: 56.2, endSec: 57.6, text: "dan beredar perlahan." },
  { startSec: 57.6, endSec: 60.1, text: "Jangan cabar tisu 20 sen." },
];

const WHIP_EVENTS: WhipPanEvent[] = [
  { frame: 135, direction: "left" },
  { frame: 486, direction: "right" },
  { frame: 600, direction: "left" },
  { frame: 720, direction: "right" },
  { frame: 840, direction: "left" },
  { frame: 1086, direction: "right" },
  { frame: 1440, direction: "left" },
  { frame: 1690, direction: "right" },
];

const CameraRig: React.FC<{ pos: [number, number, number]; lookAt: [number, number, number] }> = ({
  pos,
  lookAt,
}) => {
  const { camera } = useThree();
  camera.position.set(pos[0], pos[1], pos[2]);
  camera.lookAt(lookAt[0], lookAt[1], lookAt[2]);
  return null;
};

const FoodCourtFloor: React.FC<{ tint?: string }> = ({ tint = "#F1F5F9" }) => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <planeGeometry args={[40, 40]} />
      <meshToonMaterial color={tint} />
    </mesh>
    {/* Back wall */}
    <mesh position={[0, 5, -7]} receiveShadow>
      <planeGeometry args={[40, 12]} />
      <meshToonMaterial color="#FEF9C3" />
    </mesh>
  </group>
);

const SceneContent: React.FC<{ frame: number }> = ({ frame }) => {
  const fps = 30;
  const t = frame / fps;

  // Determine act
  const isAct1 = frame < 135;
  const isAct2 = frame >= 135 && frame < 486;
  const isAct3 = frame >= 486 && frame < 1086;
  const isAct4 = frame >= 1086 && frame < 1440;
  const isAct5 = frame >= 1440;

  // Dramatic red tint during the dead-silent freeze (Act 4 late)
  const isFreezeAlert = frame >= 1340 && frame < 1440;
  const bgColor = isFreezeAlert ? "#FCA5A5" : "#7DD3FC";

  // Camera framing per act
  let camPos: [number, number, number] = [0, 3.2, 6.2];
  let camLook: [number, number, number] = [0, 1.4, 0];

  if (isAct1) {
    // Push in on table + tissue packet as security guard backs away
    const z = interpolate(frame, [0, 135], [7.4, 6.0], { extrapolateRight: "clamp" });
    camPos = [0.35, 2.75, z];
    camLook = [0.25, 1.65, 0];
  } else if (isAct2) {
    // Wide bustling food court pan
    const x = interpolate(frame, [135, 486], [-2.2, 1.8], { extrapolateRight: "clamp" });
    camPos = [x, 4.2, 8.6];
    camLook = [0, 1.4, -0.5];
  } else if (isAct3) {
    if (frame < 960) {
      // Punchy close-ups on each escalating chope item
      const local = (frame - 486) % 120;
      const z = interpolate(local, [0, 18, 120], [5.0, 3.4, 3.0], { extrapolateRight: "clamp" });
      camPos = [0, 2.55, z];
      camLook = [0, 1.25, 0];
    } else {
      // Wide row of guarded empty tables
      const x = interpolate(frame, [960, 1086], [-3.2, 3.2], { extrapolateRight: "clamp" });
      camPos = [x, 3.8, 7.6];
      camLook = [0, 1.2, 0];
    }
  } else if (isAct4) {
    if (frame < 1340) {
      // Follow cheerful tourist sitting down
      const z = interpolate(frame, [1086, 1340], [6.4, 4.5], { extrapolateRight: "clamp" });
      camPos = [0.4, 2.7, z];
      camLook = [0, 1.4, 0];
    } else {
      // Snap wide for synchronized food court glare!
      camPos = [0, 4.4, 9.2];
      camLook = [0, 1.4, -0.5];
    }
  } else if (isAct5) {
    if (frame < 1690) {
      // Close-up on sweating tourist returning tissue
      camPos = [0.3, 2.6, 5.2];
      camLook = [0, 1.45, 0];
    } else {
      // Hero callback push-in on crowned 20-sen tissue packet
      const z = interpolate(frame, [1690, TOTAL_FRAMES], [4.6, 3.2], { extrapolateRight: "clamp" });
      camPos = [0, 2.25, z];
      camLook = [0, 1.3, 0];
    }
  }

  // Act 1 animations: guard approaches, freezes, backs off
  const guardX = interpolate(frame, [0, 45, 70, 135], [2.4, 1.35, 1.35, 3.4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const guardShocked = frame >= 42;

  // Act 2 animations: office worker drops tissue and walks away
  const workerX = interpolate(frame, [135, 250, 310, 486], [-3.8, -1.2, -1.2, 4.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const chopePop =
    frame >= 260
      ? spring({ frame: frame - 260, fps, config: { damping: 12, stiffness: 180 } })
      : 0;

  // Act 4 animations: tourist walks in, picks up tissue, sits
  const touristX = interpolate(frame, [1086, 1200], [-3.2, -1.4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const touristTookTissue = frame >= 1230;
  const touristSitting = frame >= 1260 && frame < 1560;

  // Act 5 animations: tourist stands, places tissue back, leaves
  const touristLeaveX = interpolate(frame, [1590, 1690], [-1.4, -4.8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tissueReturned = frame >= 1570;

  return (
    <>
      <color attach="background" args={[bgColor]} />
      <CameraRig pos={camPos} lookAt={camLook} />
      <ambientLight intensity={0.85} />
      <directionalLight
        position={[6, 10, 8]}
        intensity={1.25}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      <FoodCourtFloor tint={isFreezeAlert ? "#FEE2E2" : "#F1F5F9"} />

      {/* ACT 1: HOOK — 20-sen tissue scares security guard */}
      {isAct1 && (
        <group>
          <SignBoard3D text="RM0.20" sub="LEGAL POWER" bg="#FACC15" fg="#0F172A" position={[0, 3.15, -2.2]} />
          <FoodCourtTable3D position={[0, 0, 0]} />
          <TissuePacket3D position={[0, 1.15, 0]} scale={1.35} glow />
          <Character3D
            position={[guardX, 0, 0.2]}
            rotation={[0, -0.5, 0]}
            scale={1.18}
            shirtColor="#1D4ED8"
            pantsColor="#0F172A"
            accessory="guard_cap"
            mood={guardShocked ? "shocked" : "neutral"}
            leftArmZ={guardShocked ? 2.4 : 0.25}
            rightArmZ={guardShocked ? -2.4 : -0.25}
            walkPhase={frame < 45 || frame > 70 ? frame * 0.28 : 0}
          />
        </group>
      )}

      {/* ACT 2: SETUP — Lunchtime Medan Selera war zone */}
      {isAct2 && (
        <group>
          <SignBoard3D text="MEDAN SELERA" sub="LUNCH HOUR" bg="#EF4444" fg="#FFFFFF" position={[0, 4.1, -4.5]} width={4.4} height={1.4} />
          <FoodCourtTable3D position={[0, 0, 0]} />
          <FoodCourtTable3D position={[-3.4, 0, -2.5]} stoolColor="#3B82F6" />
          <FoodCourtTable3D position={[3.4, 0, -2.5]} stoolColor="#10B981" />

          {frame >= 255 && <TissuePacket3D position={[0, 1.15, 0]} scale={1.15} glow />}
          {chopePop > 0.01 && (
            <group scale={[chopePop, chopePop, chopePop]} position={[0, 2.45, 0]}>
              <SignBoard3D text="CHOPE!" sub="RESERVED" bg="#22C55E" fg="#FFFFFF" width={2.2} height={0.95} />
            </group>
          )}

          {/* Protagonist office worker */}
          <Character3D
            position={[workerX, 0, 0.7]}
            rotation={[0, workerX < -1.1 ? 0.5 : 1.1, 0]}
            shirtColor="#0EA5E9"
            accessory="lanyard"
            mood={frame >= 260 ? "smug" : "neutral"}
            walkPhase={frame < 250 || frame > 310 ? frame * 0.32 : 0}
          />

          {/* Background hungry office workers */}
          <Character3D
            position={[-3.2 + Math.sin(t * 2) * 0.8, 0, -1.2]}
            shirtColor="#F97316"
            accessory="lanyard"
            mood="neutral"
            walkPhase={frame * 0.25}
          />
          <Character3D
            position={[3.0 - Math.cos(t * 2) * 0.7, 0, -1.1]}
            shirtColor="#8B5CF6"
            accessory="lanyard"
            mood="neutral"
            walkPhase={frame * 0.25 + 1.5}
          />
        </group>
      )}

      {/* ACT 3: ESCALATION LOOP — Tissue -> Umbrella -> Keys -> Helmet -> Whole Row */}
      {isAct3 && (
        <group>
          {frame < 600 && (
            <group>
              <SignBoard3D text="LEVEL 1" sub="TISU 20 SEN" bg="#38BDF8" fg="#0F172A" position={[0, 2.75, -1.4]} />
              <FoodCourtTable3D position={[0, 0, 0]} />
              <TissuePacket3D position={[0, 1.15, 0]} scale={1.4} glow />
            </group>
          )}
          {frame >= 600 && frame < 720 && (
            <group>
              <SignBoard3D text="LEVEL 2" sub="PAYUNG LIPAT" bg="#A855F7" fg="#FFFFFF" position={[0, 2.75, -1.4]} />
              <FoodCourtTable3D position={[0, 0, 0]} />
              <Umbrella3D position={[0, 1.16, 0]} scale={1.35} />
            </group>
          )}
          {frame >= 720 && frame < 840 && (
            <group>
              <SignBoard3D text="LEVEL 3" sub="KUNCI KERETA" bg="#F59E0B" fg="#0F172A" position={[0, 2.75, -1.4]} />
              <FoodCourtTable3D position={[0, 0, 0]} />
              <CarKeys3D position={[0, 1.15, 0]} scale={1.65} />
            </group>
          )}
          {frame >= 840 && frame < 960 && (
            <group>
              <SignBoard3D text="LEVEL 4" sub="HELMET MOTOR!" bg="#EF4444" fg="#FFFFFF" position={[0, 2.85, -1.4]} />
              <FoodCourtTable3D position={[0, 0, 0]} />
              <Helmet3D position={[0, 1.12, 0]} scale={1.35} />
            </group>
          )}
          {frame >= 960 && (
            <group>
              <SignBoard3D text="100% PENUH" sub="0 ORANG DUDUK" bg="#0F172A" fg="#FACC15" position={[0, 3.6, -3.2]} width={4.0} height={1.25} />
              <FoodCourtTable3D position={[-3.2, 0, 0]} />
              <TissuePacket3D position={[-3.2, 1.15, 0]} scale={1.1} glow />

              <FoodCourtTable3D position={[0, 0, 0]} stoolColor="#3B82F6" />
              <WaterBottle3D position={[-0.3, 1.07, 0]} />
              <Umbrella3D position={[0.3, 1.14, 0.2]} scale={0.9} />

              <FoodCourtTable3D position={[3.2, 0, 0]} stoolColor="#10B981" />
              <Helmet3D position={[3.2, 1.12, 0]} scale={1.1} />
            </group>
          )}
        </group>
      )}

      {/* ACT 4: CONFLICT — Tourist pockets tissue, sits, whole food court freezes & glares */}
      {isAct4 && (
        <group>
          <SignBoard3D
            text={isFreezeAlert ? "AMARAN!" : "MEDAN SELERA"}
            sub={isFreezeAlert ? "SENYAP SUNYI..." : "SELASA"}
            bg={isFreezeAlert ? "#DC2626" : "#FACC15"}
            fg={isFreezeAlert ? "#FFFFFF" : "#0F172A"}
            position={[0, 4.0, -4.0]}
            width={4.0}
            height={1.25}
          />
          <FoodCourtTable3D position={[0, 0, 0]} />
          {!touristTookTissue && <TissuePacket3D position={[0, 1.15, 0]} scale={1.15} glow />}
          {touristSitting && <FoodTray3D position={[-0.35, 1.12, 0]} />}

          {/* Cheerful Tourist */}
          <Character3D
            position={[touristX, 0, 0]}
            rotation={[0, 1.2, 0]}
            shirtColor="#F97316"
            pantsColor="#0284C7"
            accessory="tourist_hat"
            mood={isFreezeAlert ? "shocked" : "happy"}
            sitting={touristSitting}
            walkPhase={frame < 1200 ? frame * 0.25 : 0}
          />

          {/* Food court crowd glaring in unison once tourist sits */}
          {isFreezeAlert && (
            <group>
              {[
                [-3.2, -2.0, "#2563EB"],
                [-1.4, -2.6, "#16A34A"],
                [1.4, -2.6, "#9333EA"],
                [3.2, -2.0, "#E11D48"],
                [3.4, 0.8, "#0D9488"],
              ].map(([x, z, col], i) => (
                <Character3D
                  key={i}
                  position={[x as number, 0, z as number]}
                  rotation={[0, Math.atan2(-1.4 - (x as number), 0 - (z as number)), 0]}
                  shirtColor={col as string}
                  accessory="lanyard"
                  mood="glare"
                />
              ))}
            </group>
          )}
        </group>
      )}

      {/* ACT 5: RESOLUTION & CALLBACK — Sweating tourist puts tissue back -> Crowned RM0.20 */}
      {isAct5 && (
        <group>
          {frame < 1690 ? (
            <group>
              <FoodCourtTable3D position={[0, 0, 0]} />
              {tissueReturned && <TissuePacket3D position={[0, 1.15, 0]} scale={1.2} glow />}
              <Character3D
                position={[frame < 1590 ? -1.4 : touristLeaveX, 0, 0]}
                rotation={[0, frame < 1590 ? 1.2 : -1.4, 0]}
                shirtColor="#F97316"
                pantsColor="#0284C7"
                accessory="tourist_hat"
                mood="sweat"
                sitting={frame < 1520}
                walkPhase={frame >= 1590 ? frame * 0.28 : 0}
              />
              {/* Disappointed Malaysians still staring */}
              <Character3D position={[2.4, 0, -1.6]} rotation={[0, -0.7, 0]} shirtColor="#2563EB" accessory="lanyard" mood="glare" />
              <Character3D position={[1.1, 0, -2.4]} rotation={[0, -0.3, 0]} shirtColor="#16A34A" accessory="lanyard" mood="glare" />
            </group>
          ) : (
            <group>
              {/* Callback to Act 1 hero table with golden crown */}
              <SignBoard3D text="RM0.20 = LAW" sub="HORMATI TISU" bg="#FACC15" fg="#0F172A" position={[0, 3.0, -1.6]} width={3.2} height={1.15} />
              <FoodCourtTable3D position={[0, 0, 0]} />
              <TissuePacket3D position={[0, 1.15, 0]} scale={1.45} glow />
              <group position={[0, 1.65 + Math.sin(t * 5) * 0.08, 0]} rotation={[0, t * 2.2, 0]}>
                <Crown3D scale={1.15} />
              </group>
            </group>
          )}
        </group>
      )}
    </>
  );
};

export const ChopeTissue: React.FC = () => {
  const frame = useSceneFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: "#7DD3FC" }}>
      <ThreeCanvas width={720} height={1280} shadows camera={{ fov: 44, near: 0.1, far: 100 }}>
        <SceneContent frame={frame} />
      </ThreeCanvas>
      <WhipPanOverlay events={WHIP_EVENTS} />
      <Captions cues={BM_CAPTIONS} />
    </AbsoluteFill>
  );
};
