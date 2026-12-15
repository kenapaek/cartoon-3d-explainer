import React, { useMemo } from "react";
import "@react-three/fiber";
import * as THREE from "three";
import { getToonGradientMap, OUTLINE_COLOR } from "./toon";
import { getSignTexture } from "./textures";

const ToonBox: React.FC<{
  args: [number, number, number];
  color: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  outline?: number;
}> = ({ args, color, position = [0, 0, 0], rotation = [0, 0, 0], outline = 1.05 }) => {
  const grad = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={args} />
        <meshToonMaterial color={color} gradientMap={grad} />
      </mesh>
      <mesh scale={[outline, outline, outline]}>
        <boxGeometry args={args} />
        <meshBasicMaterial color={OUTLINE_COLOR} side={THREE.BackSide} />
      </mesh>
    </group>
  );
};

export const TissuePacket3D: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  glow?: boolean;
}> = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, glow = false }) => {
  const labelTex = useMemo(
    () => getSignTexture("TISU", { bg: "#FFFFFF", fg: "#0284C7", border: "#0284C7", sub: "20 SEN" }),
    []
  );
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <ToonBox args={[0.56, 0.16, 0.36]} color="#F8FAFC" outline={1.08} />
      {/* Blue side stripe */}
      <mesh position={[0, 0.085, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.5, 0.3]} />
        <meshBasicMaterial map={labelTex} />
      </mesh>
      {glow && (
        <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.45, 0.58, 28]} />
          <meshBasicMaterial color="#FACC15" side={THREE.DoubleSide} />
        </mesh>
      )}
    </group>
  );
};

export const FoodCourtTable3D: React.FC<{
  position?: [number, number, number];
  tableColor?: string;
  stoolColor?: string;
}> = ({ position = [0, 0, 0], tableColor = "#FEF3C7", stoolColor = "#EF4444" }) => {
  const grad = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position}>
      {/* Tabletop */}
      <ToonBox args={[2.2, 0.14, 1.6]} color={tableColor} position={[0, 1.0, 0]} outline={1.03} />
      {/* Table legs */}
      {[-0.85, 0.85].map((x) =>
        [-0.58, 0.58].map((z) => (
          <ToonBox
            key={`${x}-${z}`}
            args={[0.1, 1.0, 0.1]}
            color="#64748B"
            position={[x, 0.5, z]}
            outline={1.08}
          />
        ))
      )}
      {/* Plastic kopitiam stools */}
      {[-1.45, 1.45].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh position={[0, 0.62, 0]} castShadow>
            <cylinderGeometry args={[0.3, 0.34, 0.1, 16]} />
            <meshToonMaterial color={stoolColor} gradientMap={grad} />
          </mesh>
          <mesh position={[0, 0.31, 0]} castShadow>
            <cylinderGeometry args={[0.2, 0.28, 0.58, 12]} />
            <meshToonMaterial color={stoolColor} gradientMap={grad} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

export const Umbrella3D: React.FC<{ position?: [number, number, number]; scale?: number }> = ({
  position = [0, 0, 0],
  scale = 1,
}) => (
  <group position={position} rotation={[0, 0.35, 0]} scale={scale}>
    <ToonBox args={[1.1, 0.16, 0.18]} color="#7C3AED" outline={1.08} />
    <ToonBox args={[0.22, 0.12, 0.12]} color="#1E293B" position={[0.64, 0, 0]} outline={1.08} />
  </group>
);

export const CarKeys3D: React.FC<{ position?: [number, number, number]; scale?: number }> = ({
  position = [0, 0, 0],
  scale = 1,
}) => (
  <group position={position} rotation={[0, -0.4, 0]} scale={scale}>
    <ToonBox args={[0.36, 0.1, 0.22]} color="#1E293B" outline={1.1} />
    <ToonBox args={[0.32, 0.04, 0.08]} color="#CBD5E1" position={[0.32, 0, 0]} outline={1.1} />
    <mesh position={[-0.26, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.1, 0.025, 8, 16]} />
      <meshBasicMaterial color="#FACC15" />
    </mesh>
  </group>
);

export const Helmet3D: React.FC<{ position?: [number, number, number]; scale?: number }> = ({
  position = [0, 0, 0],
  scale = 1,
}) => {
  const grad = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position} scale={scale}>
      <mesh castShadow>
        <sphereGeometry args={[0.42, 18, 16, 0, Math.PI * 2, 0, Math.PI * 0.65]} />
        <meshToonMaterial color="#EF4444" gradientMap={grad} />
      </mesh>
      <mesh scale={[1.06, 1.06, 1.06]}>
        <sphereGeometry args={[0.42, 18, 16, 0, Math.PI * 2, 0, Math.PI * 0.65]} />
        <meshBasicMaterial color={OUTLINE_COLOR} side={THREE.BackSide} />
      </mesh>
      <mesh position={[0, 0.08, 0.34]}>
        <boxGeometry args={[0.56, 0.22, 0.18]} />
        <meshBasicMaterial color="#0F172A" />
      </mesh>
    </group>
  );
};

export const WaterBottle3D: React.FC<{ position?: [number, number, number]; scale?: number }> = ({
  position = [0, 0, 0],
  scale = 1,
}) => {
  const grad = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.32, 0]} castShadow>
        <cylinderGeometry args={[0.14, 0.15, 0.62, 14]} />
        <meshToonMaterial color="#06B6D4" gradientMap={grad} />
      </mesh>
      <mesh position={[0, 0.68, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.12, 12]} />
        <meshToonMaterial color="#0F172A" gradientMap={grad} />
      </mesh>
    </group>
  );
};

export const FoodTray3D: React.FC<{ position?: [number, number, number]; scale?: number }> = ({
  position = [0, 0, 0],
  scale = 1,
}) => {
  const grad = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position} scale={scale}>
      <ToonBox args={[0.95, 0.06, 0.65]} color="#F97316" outline={1.06} />
      {/* Chicken rice plate */}
      <mesh position={[-0.18, 0.08, 0]}>
        <cylinderGeometry args={[0.24, 0.2, 0.06, 16]} />
        <meshToonMaterial color="#FFFFFF" gradientMap={grad} />
      </mesh>
      <mesh position={[-0.18, 0.14, 0]}>
        <sphereGeometry args={[0.15, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
        <meshToonMaterial color="#FEF9C3" gradientMap={grad} />
      </mesh>
      {/* Teh ais cup */}
      <mesh position={[0.28, 0.2, 0]}>
        <cylinderGeometry args={[0.1, 0.08, 0.3, 12]} />
        <meshToonMaterial color="#D97706" gradientMap={grad} />
      </mesh>
    </group>
  );
};

export const SignBoard3D: React.FC<{
  text: string;
  sub?: string;
  bg?: string;
  fg?: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  width?: number;
  height?: number;
}> = ({
  text,
  sub,
  bg = "#FACC15",
  fg = "#0F172A",
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  width = 2.8,
  height = 1.2,
}) => {
  const tex = useMemo(() => getSignTexture(text, { bg, fg, sub }), [text, bg, fg, sub]);
  return (
    <group position={position} rotation={rotation}>
      <ToonBox args={[width, height, 0.14]} color="#1E293B" outline={1.04} />
      <mesh position={[0, 0, 0.08]}>
        <planeGeometry args={[width - 0.1, height - 0.1]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

export const Crown3D: React.FC<{ position?: [number, number, number]; scale?: number }> = ({
  position = [0, 0, 0],
  scale = 1,
}) => {
  const grad = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position} scale={scale}>
      <mesh>
        <cylinderGeometry args={[0.32, 0.26, 0.22, 6]} />
        <meshToonMaterial color="#FACC15" gradientMap={grad} />
      </mesh>
      <mesh scale={[1.045, 1.045, 1.045]}>
        <cylinderGeometry args={[0.32, 0.26, 0.22, 6]} />
        <meshBasicMaterial color={OUTLINE_COLOR} side={THREE.BackSide} />
      </mesh>
    </group>
  );
};

/** Diegetic dark-bezel 3D display board for ticking counters & status flips (e.g. BALANCE / MILES / POINTS). */
export const MonitorBoard3D: React.FC<{
  title: string;
  value: string;
  bg?: string;
  fg?: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  width?: number;
  height?: number;
  withStand?: boolean;
}> = ({
  title,
  value,
  bg = "#1E3A5F",
  fg = "#FFFFFF",
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  width = 2.6,
  height = 1.65,
  withStand = true,
}) => {
  const tex = useMemo(
    () => getSignTexture(title, { bg, fg, border: bg, sub: value }),
    [title, value, bg, fg]
  );
  return (
    <group position={position} rotation={rotation}>
      <ToonBox args={[width, height, 0.16]} color="#111827" outline={1.03} />
      <mesh position={[0, 0, 0.09]}>
        <planeGeometry args={[width - 0.24, height - 0.24]} />
        <meshBasicMaterial map={tex} />
      </mesh>
      {withStand && (
        <ToonBox args={[0.24, 0.45, 0.2]} color="#111827" position={[0, -(height / 2 + 0.22), 0]} outline={1.04} />
      )}
    </group>
  );
};

/** High-contrast angled stamp banner for UI punch-ins (e.g. FREE SHIPPING / CHOPED!). */
export const StampBanner3D: React.FC<{
  text: string;
  bg?: string;
  fg?: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}> = ({
  text,
  bg = "#DC2626",
  fg = "#FFFFFF",
  position = [0, 0, 0],
  rotation = [0, 0, -0.06],
  scale = 1,
}) => {
  const tex = useMemo(() => getSignTexture(text, { bg, fg, border: "#FFFFFF" }), [text, bg, fg]);
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <ToonBox args={[2.1, 0.56, 0.1]} color={bg} outline={1.05} />
      <mesh position={[0, 0, 0.06]}>
        <planeGeometry args={[1.98, 0.46]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

