import React, { useMemo } from "react";
import { AbsoluteFill, interpolate, spring } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useSceneFrame } from "../../engine/frame";
import { Captions, CaptionCue } from "../../engine/Captions";
import { WhipPanOverlay, WhipPanEvent, useWhipPanStyle } from "../../engine/WhipPan";
import { Character3D } from "../../engine/Character3D";
import {
  SignBoard3D,
  MonitorBoard3D,
  StampBanner3D,
} from "../../engine/Props3D";
import { getToonGradientMap, OUTLINE_COLOR } from "../../engine/toon";
import {
  getSignTexture,
  getPlazaTileTexture,
  getAsphaltTexture,
  getWoodTexture,
  getBrickFacadeTexture,
} from "../../engine/textures";

export const TOTAL_FRAMES = 1488; // 49.600s at 30fps

// Bahasa Melayu captions synced to timing.json (1-3 words per cue at 66.5% height)
const BM_CAPTIONS: CaptionCue[] = [
  // Act 1: Hook (0.000 - 6.205s)
  { startSec: 0.0, endSec: 0.947, text: "Lelaki ini" },
  { startSec: 0.947, endSec: 2.314, text: "parking kereta" },
  { startSec: 2.314, endSec: 3.471, text: "di mall mahal" },
  { startSec: 3.471, endSec: 4.627, text: "setiap hari," },
  { startSec: 4.627, endSec: 5.574, text: "tapi bayar" },
  { startSec: 5.574, endSec: 6.205, text: "RM1 je!" },

  // Act 2: Setup (6.555 - 16.989s)
  { startSec: 6.555, endSec: 8.132, text: "Mall ini sunyi." },
  { startSec: 8.132, endSec: 9.588, text: "Pengurus buat" },
  { startSec: 9.588, endSec: 10.801, text: "promo gila:" },
  { startSec: 10.801, endSec: 12.257, text: "beli apa saja," },
  { startSec: 12.257, endSec: 13.592, text: "parking RM1!" },
  { startSec: 13.592, endSec: 15.29, text: "Tapi mereka lupa" },
  { startSec: 15.29, endSec: 16.989, text: "syarat minimum." },

  // Act 3: Escalation Loop (17.339 - 32.315s)
  { startSec: 17.339, endSec: 18.765, text: "Amir nampak" },
  { startSec: 18.765, endSec: 20.192, text: "peluang tu." },
  { startSec: 20.192, endSec: 21.903, text: "Parking RM40," },
  { startSec: 21.903, endSec: 23.757, text: "beli gula-gula" },
  { startSec: 23.757, endSec: 24.756, text: "RM1.00," },
  { startSec: 24.756, endSec: 26.325, text: "imbas resit." },
  { startSec: 26.325, endSec: 27.466, text: "SAH! RM1!" },
  { startSec: 27.466, endSec: 30.033, text: "Hari berganti bulan," },
  { startSec: 30.033, endSec: 32.315, text: "satu pejabat ikut!" },

  // Act 4: Conflict (32.665 - 39.853s)
  { startSec: 32.665, endSec: 34.411, text: "Pengurus cek akaun," },
  { startSec: 34.411, endSec: 35.848, text: "terus berpeluh!" },
  { startSec: 35.848, endSec: 37.183, text: "Parking penuh," },
  { startSec: 37.183, endSec: 38.107, text: "tapi kedai" },
  { startSec: 38.107, endSec: 39.853, text: "jual gula-gula je?!" },

  // Act 5: Resolution & Callback (40.153 - 49.086s)
  { startSec: 40.153, endSec: 41.996, text: "Promo ditamat!" },
  { startSec: 41.996, endSec: 43.981, text: "Tapi terlambat!" },
  { startSec: 43.981, endSec: 45.258, text: "Amir jimat" },
  { startSec: 45.258, endSec: 46.534, text: "RM10,000!" },
  { startSec: 46.534, endSec: 48.235, text: "Hasil parking" },
  { startSec: 48.235, endSec: 49.086, text: "RM1 je!" },
];

export const WHIP_EVENTS: WhipPanEvent[] = [
  { frame: 192, direction: "left" },
  { frame: 516, direction: "right" },
  { frame: 645, direction: "left" },
  { frame: 755, direction: "right" },
  { frame: 850, direction: "left" },
  { frame: 976, direction: "right" },
  { frame: 1200, direction: "left" },
  { frame: 1285, direction: "right" },
  { frame: 1400, direction: "left" },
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

const OutlinedMesh: React.FC<{
  geometry: React.ReactNode;
  color: string;
  map?: THREE.Texture;
  position?: [number, number, number];
  rotation?: [number, number, number];
  outline?: number;
}> = ({ geometry, color, map, position = [0, 0, 0], rotation = [0, 0, 0], outline = 1.04 }) => {
  const grad = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow receiveShadow>
        {geometry}
        <meshToonMaterial color={map ? "#FFFFFF" : color} map={map} gradientMap={grad} />
      </mesh>
      <mesh scale={[outline, outline, outline]}>
        {geometry}
        <meshBasicMaterial color={OUTLINE_COLOR} side={THREE.BackSide} />
      </mesh>
    </group>
  );
};

/** Hand-held or grounded RM1 gold coin (mounted directly inside Character3D hand prop slot) */
const GoldCoin3D: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}> = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) => {
  const tex = useMemo(
    () => getSignTexture("RM1", { bg: "#FACC15", fg: "#78350F", border: "#B45309" }),
    []
  );
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <OutlinedMesh
        geometry={<cylinderGeometry args={[0.25, 0.25, 0.06, 20]} />}
        color="#FACC15"
        rotation={[Math.PI / 2, 0, 0]}
        outline={1.08}
      />
      <mesh position={[0, 0, 0.034]}>
        <circleGeometry args={[0.20, 20]} />
        <meshBasicMaterial map={tex} />
      </mesh>
      <mesh position={[0, 0, -0.034]} rotation={[0, Math.PI, 0]}>
        <circleGeometry args={[0.20, 20]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

/** Physical mound/pile of RM1 coins resting solidly on a counter */
const CoinPile3D: React.FC<{ position?: [number, number, number]; scale?: number }> = ({
  position = [0, 0, 0],
  scale = 1,
}) => {
  const grad = useMemo(() => getToonGradientMap(), []);
  const offsets: Array<[number, number, number, number]> = [
    [0, 0.04, 0, 0],
    [-0.22, 0.04, 0.14, 0.4],
    [0.24, 0.04, 0.10, -0.3],
    [0.08, 0.04, -0.20, 0.2],
    [-0.14, 0.12, 0.05, 0.2],
    [0.14, 0.12, -0.04, -0.25],
    [0, 0.20, 0.02, 0.1],
  ];
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
        <sphereGeometry args={[0.48, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
        <meshToonMaterial color="#EAB308" gradientMap={grad} />
      </mesh>
      {offsets.map(([x, y, z, rz], idx) => (
        <mesh key={idx} position={[x, y + 0.08, z]} rotation={[Math.PI / 2 + rz * 0.3, rz, 0]} castShadow>
          <cylinderGeometry args={[0.14, 0.14, 0.04, 14]} />
          <meshToonMaterial color="#FACC15" gradientMap={grad} />
        </mesh>
      ))}
    </group>
  );
};

/** Full human-scale sedan (~4.4 units long, ~1.72 high, spinning tires!) */
const FullScaleCar3D: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  color?: string;
  wheelRot?: number;
}> = ({ position = [0, 0, 0], rotation = [0, 0, 0], color = "#2563EB", wheelRot = 0 }) => {
  const grad = useMemo(() => getToonGradientMap(), []);
  const plateTex = useMemo(
    () => getSignTexture("KL 1", { bg: "#0F172A", fg: "#FFFFFF", border: "#FFFFFF" }),
    []
  );
  const wheelCoords: Array<[number, number, number]> = [
    [-1.28, 0.38, 1.02],
    [1.28, 0.38, 1.02],
    [-1.28, 0.38, -1.02],
    [1.28, 0.38, -1.02],
  ];
  return (
    <group position={position} rotation={rotation}>
      <OutlinedMesh geometry={<boxGeometry args={[4.2, 0.72, 1.98]} />} color={color} position={[0, 0.74, 0]} />
      <OutlinedMesh geometry={<boxGeometry args={[4.38, 0.24, 2.04]} />} color="#1E293B" position={[0, 0.44, 0]} />
      <OutlinedMesh geometry={<boxGeometry args={[2.25, 0.68, 1.76]} />} color={color} position={[-0.18, 1.42, 0]} />
      <OutlinedMesh
        geometry={<boxGeometry args={[0.12, 0.56, 1.56]} />}
        color="#BAE6FD"
        position={[0.92, 1.38, 0]}
        rotation={[0, 0, 0.26]}
      />
      <OutlinedMesh
        geometry={<boxGeometry args={[0.12, 0.52, 1.56]} />}
        color="#BAE6FD"
        position={[-1.28, 1.38, 0]}
        rotation={[0, 0, -0.26]}
      />
      <mesh position={[-0.18, 1.40, 0.89]}>
        <boxGeometry args={[1.82, 0.46, 0.04]} />
        <meshToonMaterial color="#BAE6FD" gradientMap={grad} />
      </mesh>
      <mesh position={[-0.18, 1.40, -0.89]}>
        <boxGeometry args={[1.82, 0.46, 0.04]} />
        <meshToonMaterial color="#BAE6FD" gradientMap={grad} />
      </mesh>
      <OutlinedMesh geometry={<boxGeometry args={[0.16, 0.14, 0.22]} />} color={color} position={[0.72, 1.15, 1.05]} />
      <OutlinedMesh geometry={<boxGeometry args={[0.16, 0.14, 0.22]} />} color={color} position={[0.72, 1.15, -1.05]} />
      <OutlinedMesh geometry={<boxGeometry args={[0.1, 0.24, 0.38]} />} color="#FEF08A" position={[2.11, 0.78, 0.66]} />
      <OutlinedMesh geometry={<boxGeometry args={[0.1, 0.24, 0.38]} />} color="#FEF08A" position={[2.11, 0.78, -0.66]} />
      <mesh position={[2.12, 0.66, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[0.68, 0.24]} />
        <meshBasicMaterial map={plateTex} />
      </mesh>
      {wheelCoords.map(([x, y, z], idx) => (
        <group key={idx} position={[x, y, z]} rotation={[0, 0, -wheelRot]}>
          <OutlinedMesh
            geometry={<cylinderGeometry args={[0.38, 0.38, 0.26, 18]} />}
            color="#0F172A"
            rotation={[Math.PI / 2, 0, 0]}
            outline={1.06}
          />
          <mesh position={[0, 0, z > 0 ? 0.14 : -0.14]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.20, 0.20, 0.03, 12]} />
            <meshBasicMaterial color="#CBD5E1" />
          </mesh>
          <mesh position={[0, 0, z > 0 ? 0.16 : -0.16]}>
            <boxGeometry args={[0.32, 0.05, 0.02]} />
            <meshBasicMaterial color="#475569" />
          </mesh>
        </group>
      ))}
    </group>
  );
};

/** Wood-textured wooden booth/counter (matches Brad $3,000,000 booth!) */
const WoodBoothCounter3D: React.FC<{
  position?: [number, number, number];
  plaqueTitle: string;
  plaqueSub?: string;
  plaqueBg?: string;
  plaqueFg?: string;
  width?: number;
}> = ({
  position = [0, 0, 0],
  plaqueTitle,
  plaqueSub,
  plaqueBg = "#FFFFFF",
  plaqueFg = "#15803D",
  width = 2.9,
}) => {
  const woodTex = useMemo(() => getWoodTexture("#B45309"), []);
  const plaqueTex = useMemo(
    () => getSignTexture(plaqueTitle, { bg: plaqueBg, fg: plaqueFg, border: "#78350F", sub: plaqueSub }),
    [plaqueTitle, plaqueSub, plaqueBg, plaqueFg]
  );
  return (
    <group position={position}>
      <OutlinedMesh geometry={<boxGeometry args={[width + 0.22, 0.16, 1.25]} />} color="#92400E" map={woodTex} position={[0, 1.04, 0]} />
      <OutlinedMesh geometry={<boxGeometry args={[width, 0.92, 1.08]} />} color="#B45309" map={woodTex} position={[0, 0.52, 0]} />
      <mesh position={[0, 0.54, 0.56]}>
        <planeGeometry args={[width * 0.84, 0.68]} />
        <meshBasicMaterial map={plaqueTex} />
      </mesh>
    </group>
  );
};

const ParkingBarrier3D: React.FC<{ position?: [number, number, number]; gateOpen?: number }> = ({
  position = [0, 0, 0],
  gateOpen = 0,
}) => {
  const gateAngle = interpolate(gateOpen, [0, 1], [0, Math.PI * 0.44], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <group position={position}>
      <OutlinedMesh geometry={<boxGeometry args={[0.45, 1.15, 0.45]} />} color="#F59E0B" position={[0, 0.575, 0]} />
      <OutlinedMesh geometry={<boxGeometry args={[0.32, 0.24, 0.06]} />} color="#0F172A" position={[0, 0.85, 0.24]} />
      <group position={[0, 0.98, 0]} rotation={[0, 0, gateAngle]}>
        <OutlinedMesh geometry={<boxGeometry args={[2.5, 0.14, 0.1]} />} color="#EF4444" position={[1.22, 0, 0]} />
        <OutlinedMesh geometry={<boxGeometry args={[0.5, 0.15, 0.11]} />} color="#FFFFFF" position={[0.6, 0, 0]} />
        <OutlinedMesh geometry={<boxGeometry args={[0.5, 0.15, 0.11]} />} color="#FFFFFF" position={[1.65, 0, 0]} />
      </group>
    </group>
  );
};

const ToonTree3D: React.FC<{ position?: [number, number, number]; scale?: number }> = ({
  position = [0, 0, 0],
  scale = 1,
}) => (
  <group position={position} scale={scale}>
    <OutlinedMesh geometry={<cylinderGeometry args={[0.22, 0.30, 1.6, 12]} />} color="#78350F" position={[0, 0.8, 0]} />
    <OutlinedMesh geometry={<sphereGeometry args={[0.95, 14, 12]} />} color="#22C55E" position={[0, 2.05, 0]} />
    <OutlinedMesh geometry={<sphereGeometry args={[0.72, 14, 12]} />} color="#16A34A" position={[-0.55, 1.75, 0.2]} />
    <OutlinedMesh geometry={<sphereGeometry args={[0.72, 14, 12]} />} color="#4ADE80" position={[0.55, 1.85, -0.15]} />
  </group>
);

const ToonCloud3D: React.FC<{ position?: [number, number, number]; scale?: number }> = ({
  position = [0, 0, 0],
  scale = 1,
}) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 0, 0]}>
      <sphereGeometry args={[0.65, 12, 12]} />
      <meshBasicMaterial color="#FFFFFF" />
    </mesh>
    <mesh position={[-0.55, -0.12, 0]}>
      <sphereGeometry args={[0.48, 12, 12]} />
      <meshBasicMaterial color="#FFFFFF" />
    </mesh>
    <mesh position={[0.58, -0.1, 0]}>
      <sphereGeometry args={[0.50, 12, 12]} />
      <meshBasicMaterial color="#FFFFFF" />
    </mesh>
  </group>
);

const CityWorldBackdrop: React.FC<{
  t: number;
  floorType?: "plaza" | "asphalt";
  mallStyle?: boolean;
}> = ({ t, floorType = "plaza", mallStyle = false }) => {
  const grad = useMemo(() => getToonGradientMap(), []);
  const plazaTex = useMemo(() => getPlazaTileTexture([14, 14]), []);
  const asphaltTex = useMemo(() => getAsphaltTexture([12, 12]), []);
  const brickRed = useMemo(() => getBrickFacadeTexture("#B45309"), []);
  const brickBlue = useMemo(() => getBrickFacadeTexture("#1D4ED8"), []);
  const brickWarm = useMemo(() => getBrickFacadeTexture("#9A3412"), []);

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[56, 56]} />
        <meshToonMaterial map={floorType === "plaza" ? plazaTex : asphaltTex} gradientMap={grad} />
      </mesh>
      {floorType === "asphalt" && (
        <>
          {[-4.5, -2.25, 0, 2.25, 4.5].map((x) => (
            <mesh key={x} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.015, -1.8]}>
              <planeGeometry args={[0.12, 4.2]} />
              <meshBasicMaterial color="#F8FAFC" />
            </mesh>
          ))}
        </>
      )}

      <ToonCloud3D position={[((t * 0.25) % 14) - 7, 6.8, -12]} scale={1.1} />
      <ToonCloud3D position={[((t * 0.18 + 6) % 14) - 7, 7.6, -13]} scale={0.9} />

      {mallStyle ? (
        <group position={[0, 0, -6.5]}>
          <OutlinedMesh geometry={<boxGeometry args={[16, 6.2, 1.5]} />} color="#F1F5F9" position={[0, 3.1, 0]} />
          <OutlinedMesh geometry={<boxGeometry args={[3.4, 2.8, 0.2]} />} color="#7DD3FC" position={[0, 1.4, 0.72]} />
          {[-4.8, -2.8, 2.8, 4.8].map((px) => (
            <OutlinedMesh key={px} geometry={<cylinderGeometry args={[0.38, 0.42, 5.4, 14]} />} color="#E2E8F0" position={[px, 2.7, 1.0]} />
          ))}
          <OutlinedMesh geometry={<boxGeometry args={[16.8, 0.65, 2.2]} />} color="#CBD5E1" position={[0, 5.7, 0.5]} />
        </group>
      ) : (
        <group position={[0, 0, -7.8]}>
          <OutlinedMesh geometry={<boxGeometry args={[4.8, 6.4, 1.6]} />} color="#FFFFFF" map={brickRed} position={[-5.2, 3.2, 0]} />
          <OutlinedMesh geometry={<boxGeometry args={[5.2, 7.2, 1.6]} />} color="#FFFFFF" map={brickBlue} position={[0, 3.6, -0.4]} />
          <OutlinedMesh geometry={<boxGeometry args={[4.8, 6.0, 1.6]} />} color="#FFFFFF" map={brickWarm} position={[5.2, 3.0, 0]} />
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 2.8]}>
            <planeGeometry args={[28, 2.4]} />
            <meshToonMaterial color="#E2E8F0" gradientMap={grad} />
          </mesh>
        </group>
      )}

      <ToonTree3D position={[-4.8, 0, -4.4]} scale={1.15} />
      <ToonTree3D position={[4.8, 0, -4.4]} scale={1.15} />
    </group>
  );
};

const CandyJar3D: React.FC<{ position?: [number, number, number]; color?: string }> = ({
  position = [0, 0, 0],
  color = "#EC4899",
}) => (
  <group position={position}>
    <OutlinedMesh geometry={<cylinderGeometry args={[0.20, 0.20, 0.44, 14]} />} color={color} position={[0, 0.22, 0]} />
    <OutlinedMesh geometry={<cylinderGeometry args={[0.21, 0.21, 0.08, 14]} />} color="#FACC15" position={[0, 0.47, 0]} />
  </group>
);

const CandyKiosk3D: React.FC<{ position?: [number, number, number] }> = ({ position = [0, 0, 0] }) => {
  const woodTex = useMemo(() => getWoodTexture("#CA8A04"), []);
  return (
    <group position={position}>
      <OutlinedMesh geometry={<boxGeometry args={[2.7, 1.05, 1.05]} />} color="#FDE047" map={woodTex} position={[0, 0.525, 0]} />
      <OutlinedMesh geometry={<boxGeometry args={[2.86, 0.12, 1.2]} />} color="#FFFFFF" position={[0, 1.08, 0]} />
      <CandyJar3D position={[-0.78, 1.14, 0.16]} color="#EC4899" />
      <CandyJar3D position={[-0.28, 1.14, 0.16]} color="#22C55E" />
      <CandyJar3D position={[0.22, 1.14, 0.16]} color="#38BDF8" />
      <OutlinedMesh geometry={<boxGeometry args={[0.52, 0.40, 0.42]} />} color="#334155" position={[0.82, 1.34, 0.1]} />
    </group>
  );
};

const ReceiptScroll3D: React.FC<{ position?: [number, number, number]; length?: number }> = ({
  position = [0, 0, 0],
  length = 2.6,
}) => {
  const tex = useMemo(
    () => getSignTexture("RESIT RM1.00", { bg: "#FFFFFF", fg: "#0F172A", border: "#CBD5E1", sub: "1,000x GULA-GULA" }),
    []
  );
  return (
    <group position={position}>
      <OutlinedMesh geometry={<boxGeometry args={[1.38, length, 0.08]} />} color="#FFFFFF" position={[0, length / 2, 0]} outline={1.03} />
      <mesh position={[0, length * 0.65, 0.048]}>
        <planeGeometry args={[1.24, length * 0.54]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

const SceneContent: React.FC<{ frame: number }> = ({ frame }) => {
  const fps = 30;
  const t = frame / fps;

  const isAct1 = frame < 192;
  const isAct2 = frame >= 192 && frame < 516;
  const isAct3 = frame >= 516 && frame < 976;
  const isAct4 = frame >= 976 && frame < 1200;
  const isAct5 = frame >= 1200;

  const isShockAlert = frame >= 1090 && frame < 1200;
  const skyColor = isShockAlert ? "#FCA5A5" : "#7DD3FC";

  // Dynamic cameras per act & beat
  let camPos: [number, number, number] = [0, 3.2, 8.2];
  let camLook: [number, number, number] = [0, 1.65, 0];

  if (isAct1) {
    const z = interpolate(frame, [0, 192], [9.4, 7.6], { extrapolateRight: "clamp" });
    camPos = [0.05, 2.95, z];
    camLook = [0, 1.6, 0];
  } else if (isAct2) {
    if (frame < 340) {
      const x = interpolate(frame, [192, 340], [-1.3, 1.1], { extrapolateRight: "clamp" });
      camPos = [x, 3.2, 8.6];
      camLook = [0, 1.7, -0.5];
    } else {
      const z = interpolate(frame, [340, 516], [9.0, 7.8], { extrapolateRight: "clamp" });
      camPos = [0, 3.1, z];
      camLook = [0, 1.9, 0];
    }
  } else if (isAct3) {
    if (frame < 645) {
      const z = interpolate(frame, [516, 645], [9.4, 8.0], { extrapolateRight: "clamp" });
      camPos = [0.1, 2.9, z];
      camLook = [0, 1.55, 0];
    } else if (frame < 755) {
      camPos = [0, 2.95, 8.0];
      camLook = [0, 1.7, 0];
    } else if (frame < 850) {
      const z = interpolate(frame, [755, 850], [8.4, 7.2], { extrapolateRight: "clamp" });
      camPos = [0, 2.85, z];
      camLook = [0, 1.85, 0];
    } else {
      const x = interpolate(frame, [850, 976], [-0.35, 0.35], { extrapolateRight: "clamp" });
      camPos = [x, 3.5, 9.8];
      camLook = [0, 1.85, -0.4];
    }
  } else if (isAct4) {
    if (frame < 1090) {
      const zoomZ = frame > 1038 ? interpolate(frame, [1038, 1086], [7.8, 5.2], { extrapolateRight: "clamp" }) : 7.8;
      const lookY = frame > 1038 ? interpolate(frame, [1038, 1086], [1.7, 2.15], { extrapolateRight: "clamp" }) : 1.7;
      const lookX = frame > 1038 ? interpolate(frame, [1038, 1086], [0, -0.25], { extrapolateRight: "clamp" }) : 0;
      camPos = [lookX, 2.85, zoomZ];
      camLook = [lookX, lookY, 0];
    } else {
      camPos = [0, 3.25, 8.5];
      camLook = [0, 1.85, 0];
    }
  } else if (isAct5) {
    if (frame < 1285) {
      camPos = [0, 3.0, 8.1];
      camLook = [0, 1.9, 0];
    } else if (frame < 1400) {
      const z = interpolate(frame, [1285, 1400], [7.3, 6.4], { extrapolateRight: "clamp" });
      camPos = [0, 2.65, z];
      camLook = [0, 1.75, 0];
    } else {
      camPos = [0.05, 2.95, 7.7];
      camLook = [0, 1.6, 0];
    }
  }

  const gateOpenAct1 = spring({ frame: Math.max(0, frame - 85), fps, config: { damping: 10, stiffness: 120 } });
  const amirRaiseAct1 = spring({ frame: Math.max(0, frame - 80), fps, config: { damping: 11, stiffness: 150 } });
  const stampAct2 = spring({ frame: Math.max(0, frame - 375), fps, config: { damping: 12, stiffness: 180 } });
  const stampAct3 = spring({ frame: Math.max(0, frame - 795), fps, config: { damping: 12, stiffness: 180 } });
  const gavelSwing = spring({ frame: Math.max(0, frame - 1222), fps, config: { damping: 9, stiffness: 220 } });
  const stampAct5 = spring({ frame: Math.max(0, frame - 1228), fps, config: { damping: 11, stiffness: 200 } });

  const carXAct1 = interpolate(frame, [0, 95], [-2.0, 1.15], { extrapolateRight: "clamp" });
  const carXAct3 = interpolate(frame, [516, 610], [-2.2, 0.85], { extrapolateRight: "clamp" });

  const escProgress = interpolate(frame, [850, 970], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const dayCount = Math.round(interpolate(escProgress, [0, 1], [1, 180]));
  const savedAmt = Math.round(interpolate(escProgress, [0, 1], [39, 7020]));

  const grad = useMemo(() => getToonGradientMap(), []);
  const cardTex = useMemo(
    () => getSignTexture("JIMAT RM10,000", { bg: "#FACC15", fg: "#78350F", border: "#B45309", sub: "PARKING RM1" }),
    []
  );
  const promoCardTex = useMemo(
    () => getSignTexture("PROMO RM1", { bg: "#FDE047", fg: "#0F172A", border: "#111827" }),
    []
  );

  return (
    <>
      <color attach="background" args={[skyColor]} />
      <CameraRig pos={camPos} lookAt={camLook} />
      <ambientLight intensity={0.85} />
      <hemisphereLight args={["#E0F2FE", "#94A3B8", 0.45]} />
      <directionalLight
        position={[7, 13, 8]}
        intensity={1.35}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.001}
      />

      {/* ACT 1: HOOK — Full-scale car rolls up, Amir stands behind wood counter raising RM1 coin OUTWARD in hand */}
      {isAct1 && (
        <group>
          <CityWorldBackdrop t={t} floorType="asphalt" />
          <FullScaleCar3D position={[carXAct1, 0, -1.7]} color="#2563EB" wheelRot={carXAct1 / 0.38} />
          <ParkingBarrier3D position={[0.45, 0, -0.35]} gateOpen={gateOpenAct1} />
          {/* Wood counter in foreground so RM40 / HARI plaque is 100% readable */}
          <WoodBoothCounter3D
            position={[-0.25, 0, 1.35]}
            plaqueTitle="RM40 / HARI"
            plaqueSub="MALL MEWAH KL"
            plaqueBg="#FFFFFF"
            plaqueFg="#DC2626"
            width={2.5}
          />
          <CoinPile3D position={[-0.85, 1.12, 1.35]} scale={0.9} />

          {/* Amir standing behind wooden booth, raising right arm OUTWARD (+Z rotation) holding RM1 coin */}
          <Character3D
            position={[-0.35, 0, 0.35]}
            rotation={[0, 0.15, 0]}
            shirtColor="#1E3A8A"
            stripeColor="#FACC15"
            shirtStyle="striped_polo"
            hairStyle="curly_puff"
            hairColor="#78350F"
            shoeColor="#EA580C"
            mood={frame > 90 ? "smug" : "happy"}
            torsoPitch={frame < 75 ? 0.16 : 0}
            headTurnY={frame > 90 ? -0.08 : 0.12}
            leftArmZ={-0.35}
            rightArmZ={interpolate(amirRaiseAct1, [0, 1], [0.4, 2.05])}
            rightArmX={interpolate(amirRaiseAct1, [0, 1], [0, -0.45])}
            rightElbowX={interpolate(amirRaiseAct1, [0, 1], [-0.2, -0.3])}
            frame={frame}
            talkActive={frame > 20 && frame < 175}
            rightHandProp={<GoldCoin3D rotation={[0, 0, 0]} scale={1.15} />}
          />

          {frame > 115 && (
            <StampBanner3D
              text="BAYAR RM1 JE!"
              bg="#16A34A"
              position={[0.7, 2.95, 0.8]}
              scale={0.76 * spring({ frame: frame - 115, fps, config: { damping: 12 } })}
            />
          )}
        </group>
      )}

      {/* ACT 2: SETUP — Empty MegaMall, Manager paces & launches promo without min spend */}
      {isAct2 && (
        <group>
          <CityWorldBackdrop t={t} floorType="plaza" mallStyle />
          {frame < 340 ? (
            <group>
              <SignBoard3D
                text="MEGAMALL KL"
                sub="KOSONG..."
                bg="#1E293B"
                fg="#FACC15"
                position={[0, 3.65, -2.0]}
                width={3.2}
                height={1.1}
              />
              <Character3D
                position={[interpolate(frame, [192, 340], [-1.1, -0.35]), 0, 0.85]}
                rotation={[0, 0.3, 0]}
                shirtColor="#1E3A8A"
                shirtStyle="suit_tie"
                hairStyle="side_tufts"
                hairColor="#CBD5E1"
                glasses
                shoeColor="#1E293B"
                mood="sweat"
                walkPhase={frame * 0.24}
                leftArmZ={-0.75 - Math.sin(t * 6) * 0.25}
                rightArmZ={0.75 + Math.sin(t * 6) * 0.25}
                frame={frame}
                talkActive
              />
              <Character3D
                position={[1.15, 0, 1.1]}
                rotation={[0, -0.45, 0]}
                shirtColor="#1E3A8A"
                stripeColor="#FACC15"
                shirtStyle="striped_polo"
                hairStyle="curly_puff"
                hairColor="#78350F"
                shoeColor="#EA580C"
                mood="neutral"
                headTurnY={-0.15}
                leftArmZ={-0.3}
                rightArmZ={0.3}
                frame={frame}
              />
            </group>
          ) : (
            <group>
              <SignBoard3D
                text="PROMO GILA!"
                sub="BELI APA SAJA = PARKING RM1"
                bg="#FACC15"
                fg="#0F172A"
                position={[0, 4.0, -0.8]}
                width={3.1}
                height={1.18}
              />
              {frame >= 375 && (
                <StampBanner3D
                  text="TIADA HAD MINIMUM!"
                  bg="#DC2626"
                  position={[0, 3.05, 0.25]}
                  scale={0.76 * stampAct2}
                />
              )}
              <Character3D
                position={[-1.1, 0, 1.2]}
                rotation={[0, 0.4, 0]}
                shirtColor="#1E3A8A"
                shirtStyle="suit_tie"
                hairStyle="side_tufts"
                hairColor="#CBD5E1"
                glasses
                shoeColor="#1E293B"
                mood="happy"
                leftArmZ={-0.3}
                rightArmZ={1.85}
                rightArmX={-0.35}
                frame={frame}
                talkActive
              />
              <Character3D
                position={[1.1, 0, 1.2]}
                rotation={[0, -0.4, 0]}
                shirtColor="#1E3A8A"
                stripeColor="#FACC15"
                shirtStyle="striped_polo"
                hairStyle="curly_puff"
                hairColor="#78350F"
                shoeColor="#EA580C"
                mood={frame > 430 ? "smug" : "shocked"}
                torsoPitch={frame > 430 ? 0.12 : -0.06}
                headTurnY={frame > 430 ? -0.18 : 0}
                leftArmZ={-0.3}
                rightArmZ={0.3}
                frame={frame}
              />
            </group>
          )}
        </group>
      )}

      {/* ACT 3: LOOP & ESCALATION */}
      {isAct3 && (
        <group>
          <CityWorldBackdrop
            t={t}
            floorType={frame >= 645 && frame < 850 ? "plaza" : "asphalt"}
            mallStyle={frame >= 645 && frame < 850}
          />

          {frame < 645 && (
            /* 3a: Full-scale blue car enters RM40 gate; Amir walks holding RM1 coin OUTWARD */
            <group>
              <SignBoard3D
                text="KADAR BIASA"
                sub="RM40 / HARI"
                bg="#EF4444"
                fg="#FFFFFF"
                position={[-0.35, 3.45, -1.3]}
                width={2.5}
                height={1.05}
              />
              <FullScaleCar3D position={[carXAct3, 0, -1.4]} color="#2563EB" wheelRot={carXAct3 / 0.38} />
              <ParkingBarrier3D position={[0.4, 0, -0.15]} gateOpen={1} />
              <Character3D
                position={[interpolate(frame, [516, 645], [-0.4, 1.15]), 0, 1.35]}
                rotation={[0, 0.3, 0]}
                shirtColor="#1E3A8A"
                stripeColor="#FACC15"
                shirtStyle="striped_polo"
                hairStyle="curly_puff"
                hairColor="#78350F"
                shoeColor="#EA580C"
                mood="smug"
                walkPhase={frame * 0.26}
                leftArmZ={-0.3}
                rightArmZ={1.75}
                rightArmX={-0.4}
                frame={frame}
                rightHandProp={<GoldCoin3D scale={1.08} />}
              />
            </group>
          )}

          {frame >= 645 && frame < 755 && (
            /* 3b: Candy Kiosk — Amir extends right arm OUTWARD across counter handing RM1 coin to cashier */
            <group>
              <SignBoard3D
                text="GULA-GULA"
                sub="RM1.00 SAHAJA"
                bg="#EC4899"
                fg="#FFFFFF"
                position={[0, 3.65, -0.6]}
                width={2.7}
                height={1.05}
              />
              <CandyKiosk3D position={[0.3, 0, -0.25]} />
              <Character3D
                position={[-1.1, 0, 1.05]}
                rotation={[0, 0.72, 0]}
                shirtColor="#1E3A8A"
                stripeColor="#FACC15"
                shirtStyle="striped_polo"
                hairStyle="curly_puff"
                hairColor="#78350F"
                shoeColor="#EA580C"
                mood="happy"
                torsoPitch={0.14}
                leftArmZ={-0.3}
                rightArmZ={1.35}
                rightArmX={-0.7}
                frame={frame}
                talkActive
                rightHandProp={<GoldCoin3D scale={1.1} />}
              />
              <Character3D
                position={[0.6, 0, -1.0]}
                rotation={[0, -0.25, 0]}
                shirtColor="#EC4899"
                shirtStyle="solid"
                hairStyle="bob"
                hairColor="#1E1B18"
                shoeColor="#0F172A"
                mood="happy"
                leftArmZ={-0.65}
                rightArmZ={0.3}
                frame={frame}
              />
            </group>
          )}

          {frame >= 755 && frame < 850 && (
            /* 3c: Validation monitor flips RM40 -> RM1.00 SAH! */
            <group>
              <MonitorBoard3D
                title={frame < 795 ? "JUMLAH PARKING" : "DISAHKAN!"}
                value={frame < 795 ? "RM40.00" : "RM1.00"}
                bg={frame < 795 ? "#991B1B" : "#15803D"}
                position={[0.3, 3.05, -0.5]}
                width={2.55}
                height={1.55}
              />
              {frame >= 795 && (
                <StampBanner3D
                  text="SAH! RM1!"
                  bg="#FACC15"
                  fg="#0F172A"
                  position={[0.3, 3.85, 0.35]}
                  scale={0.78 * stampAct3}
                />
              )}
              <Character3D
                position={[-0.95, 0, 1.15]}
                rotation={[0, 0.35, 0]}
                shirtColor="#1E3A8A"
                stripeColor="#FACC15"
                shirtStyle="striped_polo"
                hairStyle="curly_puff"
                hairColor="#78350F"
                shoeColor="#EA580C"
                mood={frame >= 795 ? "smug" : "happy"}
                leftArmZ={frame >= 795 ? -2.05 : -0.35}
                rightArmZ={frame >= 795 ? 2.05 : 1.5}
                rightArmX={-0.4}
                frame={frame}
                rightHandProp={<GoldCoin3D scale={1.12} />}
              />
            </group>
          )}

          {frame >= 850 && (
            /* 3d: Escalation — 4 office workers cleanly framed inside 9:16 waving RM1 coins */
            <group>
              <MonitorBoard3D
                title={`HARI KE-${dayCount}`}
                value={`JIMAT RM${savedAmt.toLocaleString()}`}
                bg="#1E3A8A"
                position={[0, 3.65, -1.0]}
                width={2.95}
                height={1.5}
              />
              <CandyKiosk3D position={[1.65, 0, -0.7]} />
              {[-1.15, -0.42, 0.32, 1.05].map((x, idx) => (
                <Character3D
                  key={idx}
                  position={[x, 0, 0.95 + (idx % 2) * 0.22]}
                  rotation={[0, 0.45, 0]}
                  shirtColor={["#1E3A8A", "#16A34A", "#F97316", "#EC4899"][idx]}
                  stripeColor="#FACC15"
                  shirtStyle={idx === 0 ? "striped_polo" : "solid"}
                  hairStyle={idx === 0 ? "curly_puff" : idx % 2 === 1 ? "bob" : "neat"}
                  hairColor={idx === 0 ? "#78350F" : "#1E1B18"}
                  shoeColor="#1E293B"
                  accessory="lanyard"
                  mood="happy"
                  walkPhase={frame * 0.24 + idx * 0.9}
                  leftArmZ={-0.3}
                  rightArmZ={1.6}
                  rightArmX={-0.4}
                  frame={frame}
                  rightHandProp={<GoldCoin3D scale={0.95} />}
                />
              ))}
            </group>
          )}
        </group>
      )}

      {/* ACT 4: CONFLICT — Manager behind desk with receipt scroll & -RM45,000 monitor -> Full lot */}
      {isAct4 && (
        <group>
          {frame < 1090 ? (
            <group>
              <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
                <planeGeometry args={[40, 40]} />
                <meshToonMaterial color="#E2E8F0" gradientMap={grad} />
              </mesh>
              <mesh position={[0, 4.5, -5.5]}>
                <planeGeometry args={[30, 12]} />
                <meshToonMaterial color="#FEF9C3" gradientMap={grad} />
              </mesh>
              <MonitorBoard3D
                title="AKAUN PARKING"
                value="-RM45,000"
                bg="#991B1B"
                position={[0.15, 3.4, -0.8]}
                width={2.45}
                height={1.4}
              />
              {/* Wood desk in front so PEJABAT PENGURUS is 100% readable */}
              <WoodBoothCounter3D
                position={[-0.1, 0, 1.05]}
                plaqueTitle="MEGAMALL KL"
                plaqueSub="PEJABAT PENGURUS"
                plaqueBg="#1E293B"
                plaqueFg="#FACC15"
                width={2.5}
              />
              <ReceiptScroll3D position={[0.85, 0, 1.15]} length={2.05} />
              <Character3D
                position={[-0.25, 0, 0.2]}
                rotation={[0, 0.12, 0]}
                shirtColor="#1E3A8A"
                shirtStyle="suit_tie"
                hairStyle="side_tufts"
                hairColor="#CBD5E1"
                glasses
                shoeColor="#1E293B"
                mood={frame > 1035 ? "sweat" : "shocked"}
                torsoPitch={frame > 1035 ? 0.14 : 0}
                leftArmZ={-0.85}
                rightArmZ={0.85}
                frame={frame}
                talkActive
              />
            </group>
          ) : (
            <group>
              <CityWorldBackdrop t={t} floorType="asphalt" mallStyle />
              <SignBoard3D
                text="PARKING PENUH!"
                sub="KEDAI JUAL GULA-GULA JE?!"
                bg="#EF4444"
                fg="#FFFFFF"
                position={[0, 3.65, -1.0]}
                width={3.0}
                height={1.2}
              />
              <FullScaleCar3D position={[-1.7, 0, -1.6]} rotation={[0, 0.25, 0]} color="#64748B" />
              <FullScaleCar3D position={[1.7, 0, -1.6]} rotation={[0, -0.25, 0]} color="#EF4444" />
              <ReceiptScroll3D position={[0.95, 0, 0.8]} length={2.65} />
              <Character3D
                position={[-0.95, 0, 1.15]}
                rotation={[0, 0.42, 0]}
                shirtColor="#1E3A8A"
                shirtStyle="suit_tie"
                hairStyle="side_tufts"
                hairColor="#CBD5E1"
                glasses
                shoeColor="#1E293B"
                mood="angry"
                leftArmZ={-1.35 - Math.sin(t * 10) * 0.15}
                rightArmZ={1.35 + Math.sin(t * 10) * 0.15}
                frame={frame}
                talkActive
              />
            </group>
          )}
        </group>
      )}

      {/* ACT 5: RESOLUTION & CALLBACK */}
      {isAct5 && (
        <group>
          {frame < 1285 && (
            /* 5a: Manager behind desk swings gavel OUTWARD/DOWNWARD onto PROMO RM1 card */
            <group>
              <CityWorldBackdrop t={t} floorType="plaza" mallStyle />
              <SignBoard3D
                text="PROMO RM1"
                sub="BELI APA SAJA"
                bg="#FACC15"
                fg="#0F172A"
                position={[0, 3.8, -0.7]}
                width={2.7}
                height={1.15}
              />
              <StampBanner3D
                text="TAMAT PROMO!"
                bg="#DC2626"
                position={[0.35, 2.85, 0.35]}
                scale={0.78 * stampAct5}
              />
              <WoodBoothCounter3D
                position={[0.1, 0, 1.1]}
                plaqueTitle="MEGAMALL KL"
                plaqueBg="#1E293B"
                plaqueFg="#FACC15"
                width={2.5}
              />
              <mesh position={[0.35, 1.14, 1.15]} rotation={[-Math.PI / 2, 0, 0.1]}>
                <planeGeometry args={[0.85, 0.48]} />
                <meshBasicMaterial map={promoCardTex} />
              </mesh>
              <Character3D
                position={[-0.55, 0, 0.2]}
                rotation={[0, 0.25, 0]}
                shirtColor="#1E3A8A"
                shirtStyle="suit_tie"
                hairStyle="side_tufts"
                hairColor="#CBD5E1"
                glasses
                shoeColor="#1E293B"
                mood="angry"
                leftArmZ={-0.3}
                rightArmZ={interpolate(gavelSwing, [0, 1], [2.1, 0.9])}
                rightArmX={interpolate(gavelSwing, [0, 1], [-0.4, -1.05])}
                frame={frame}
                rightHandProp={
                  <group rotation={[0, 0, -0.4]}>
                    <OutlinedMesh geometry={<boxGeometry args={[0.10, 0.85, 0.10]} />} color="#92400E" position={[0, -0.35, 0]} />
                    <OutlinedMesh
                      geometry={<cylinderGeometry args={[0.16, 0.16, 0.52, 12]} />}
                      color="#78350F"
                      rotation={[Math.PI / 2, 0, 0]}
                      position={[0, -0.78, 0]}
                    />
                  </group>
                }
              />
            </group>
          )}

          {frame >= 1285 && frame < 1400 && (
            /* 5b: Too late! Amir in airplane cabin holding upright JIMAT RM10,000 card */
            <group>
              <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
                <planeGeometry args={[30, 30]} />
                <meshToonMaterial color="#CBD5E1" gradientMap={grad} />
              </mesh>
              <mesh position={[0, 3.2, -3.4]}>
                <planeGeometry args={[18, 9]} />
                <meshToonMaterial color="#F1F5F9" gradientMap={grad} />
              </mesh>
              {[-1.85, 1.85].map((wx) => (
                <group key={wx} position={[wx, 2.85, -3.32]}>
                  <mesh>
                    <circleGeometry args={[0.56, 24]} />
                    <meshBasicMaterial color="#1E293B" />
                  </mesh>
                  <mesh position={[0, 0, 0.02]}>
                    <circleGeometry args={[0.48, 24]} />
                    <meshBasicMaterial color="#7DD3FC" />
                  </mesh>
                </group>
              ))}
              {/* Seatback monitor centered neatly inside frame */}
              <MonitorBoard3D
                title="SIMPANAN AMIR"
                value="RM10,000!"
                bg="#15803D"
                position={[0.55, 3.1, -1.35]}
                width={2.15}
                height={1.3}
                withStand={false}
              />
              {/* Plush Blue Seat + Tray Table + Cup */}
              <OutlinedMesh geometry={<boxGeometry args={[1.35, 1.5, 0.35]} />} color="#1D4ED8" position={[-0.6, 1.25, -0.35]} />
              <OutlinedMesh geometry={<boxGeometry args={[1.35, 0.45, 1.25]} />} color="#2563EB" position={[-0.6, 0.55, 0.25]} />
              <OutlinedMesh geometry={<boxGeometry args={[0.9, 0.08, 0.75]} />} color="#E2E8F0" position={[0.75, 1.1, 0.35]} />
              <OutlinedMesh geometry={<cylinderGeometry args={[0.11, 0.09, 0.24, 12]} />} color="#F59E0B" position={[0.75, 1.26, 0.35]} />

              <Character3D
                position={[-0.6, 0.25, 0.35]}
                rotation={[0, 0.2, 0]}
                shirtColor="#1E3A8A"
                stripeColor="#FACC15"
                shirtStyle="striped_polo"
                hairStyle="curly_puff"
                hairColor="#78350F"
                shoeColor="#EA580C"
                accessory="sunglasses"
                mood="smug"
                sitting
                leftArmZ={-0.35}
                rightArmZ={1.55}
                rightArmX={-0.65}
                frame={frame}
                rightHandProp={
                  <mesh position={[0.12, -0.05, 0.08]} rotation={[0.3, 0, -1.55]}>
                    <boxGeometry args={[1.05, 0.62, 0.05]} />
                    <meshBasicMaterial map={cardTex} />
                  </mesh>
                }
              />
            </group>
          )}

          {frame >= 1400 && (
            /* 5c: Exact framing callback to Act 1 parking booth */
            <group>
              <CityWorldBackdrop t={t} floorType="asphalt" />
              <FullScaleCar3D position={[1.15, 0, -1.7]} color="#2563EB" />
              <ParkingBarrier3D position={[0.45, 0, -0.35]} gateOpen={1} />
              <WoodBoothCounter3D
                position={[-0.25, 0, 1.35]}
                plaqueTitle="PARKING RM1"
                plaqueSub="LEGENDA MALL KL"
                plaqueBg="#FFFFFF"
                plaqueFg="#15803D"
                width={2.5}
              />
              <CoinPile3D position={[-0.85, 1.12, 1.35]} scale={0.9} />
              <Character3D
                position={[-0.35, 0, 0.35]}
                rotation={[0, 0.15, 0]}
                shirtColor="#1E3A8A"
                stripeColor="#FACC15"
                shirtStyle="striped_polo"
                hairStyle="curly_puff"
                hairColor="#78350F"
                shoeColor="#EA580C"
                accessory="sunglasses"
                mood="smug"
                leftArmZ={-0.35}
                rightArmZ={2.05}
                rightArmX={-0.45}
                rightElbowX={-0.3}
                frame={frame}
                rightHandProp={<GoldCoin3D rotation={[0, 0, 0]} scale={1.15} />}
              />
            </group>
          )}
        </group>
      )}
    </>
  );
};

export const Rm1Parking: React.FC = () => {
  const frame = useSceneFrame();
  const whipStyle = useWhipPanStyle(WHIP_EVENTS);

  return (
    <AbsoluteFill style={{ backgroundColor: "#7DD3FC", overflow: "hidden" }}>
      <AbsoluteFill style={whipStyle}>
        <ThreeCanvas width={720} height={1280} shadows camera={{ fov: 44, near: 0.1, far: 100 }}>
          <SceneContent frame={frame} />
        </ThreeCanvas>
      </AbsoluteFill>
      <WhipPanOverlay events={WHIP_EVENTS} />
      <Captions cues={BM_CAPTIONS} />
    </AbsoluteFill>
  );
};
