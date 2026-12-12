import { useSceneFrame } from "./frame";
import React, { useMemo } from "react";
import * as THREE from "three";
import { createFaceTexture, ExpressionKind, getToonGradientMap } from "./toon";

interface Character3DProps {
  position?: [number, number, number];
  rotationY?: number;
  shirtColor?: string;
  hatColor?: string;
  expression?: ExpressionKind;
  sweat?: boolean;
  waveArm?: boolean;
  scale?: number;
}

export const Character3D: React.FC<Character3DProps> = ({
  position = [0, 0, 0],
  rotationY = 0,
  shirtColor = "#1E3A8A",
  hatColor = "#334155",
  expression = "neutral",
  sweat = false,
  waveArm = false,
  scale = 1,
}) => {
  const frame = useSceneFrame();
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const faceTex = useMemo(
    () => createFaceTexture(expression, sweat),
    [expression, sweat]
  );

  const isScared = expression === "scared";
  const isRelief = expression === "relief";
  const trembleX = isScared ? Math.sin(frame * 1.9) * 0.05 : 0;
  const bob = isScared ? Math.abs(Math.sin(frame * 1.4)) * 0.05 : Math.sin(frame * 0.22) * 0.04;
  const leftArmRot = isScared ? 2.4 + Math.sin(frame * 0.8) * 0.25 : 0.35;
  const armSwing = isScared
    ? 2.1 + Math.cos(frame * 0.8) * 0.25
    : isRelief
    ? 1.55
    : waveArm
    ? Math.sin(frame * 0.35) * 0.6 + 0.8
    : Math.sin(frame * 0.15) * 0.1;

  return (
    <group position={[position[0] + trembleX, position[1] + bob, position[2]]} rotation={[0, rotationY, 0]} scale={scale}>
      {/* Head (3D toon sphere + inverted-hull black ink outline) */}
      <group position={[0, 1.55, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[0.52, 24, 24]} />
          <meshToonMaterial color="#F8FAFC" gradientMap={gradientMap} />
        </mesh>
        <mesh scale={1.06}>
          <sphereGeometry args={[0.52, 24, 24]} />
          <meshBasicMaterial color="#111111" side={THREE.BackSide} />
        </mesh>
        {/* 2D facial expression decal on front of 3D head */}
        <mesh position={[0, 0.02, 0.525]}>
          <planeGeometry args={[0.72, 0.72]} />
          <meshBasicMaterial map={faceTex} transparent />
        </mesh>
        {/* 3D Peaked Cap */}
        <group position={[0, 0.36, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.48, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
            <meshToonMaterial color={hatColor} gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0, 0.02, 0.38]} rotation={[0.15, 0, 0]}>
            <boxGeometry args={[0.56, 0.06, 0.38]} />
            <meshToonMaterial color="#0F172A" gradientMap={gradientMap} />
          </mesh>
        </group>
      </group>

      {/* Torso */}
      <group position={[0, 0.75, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.28, 0.34, 0.82, 20]} />
          <meshToonMaterial color={shirtColor} gradientMap={gradientMap} />
        </mesh>
        <mesh scale={[1.08, 1.04, 1.08]}>
          <cylinderGeometry args={[0.28, 0.34, 0.82, 20]} />
          <meshBasicMaterial color="#111111" side={THREE.BackSide} />
        </mesh>
      </group>

      {/* Arms */}
      <group position={[-0.38, 1.02, 0]} rotation={[0, 0, leftArmRot]}>
        <mesh position={[0, -0.25, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 0.55, 10]} />
          <meshToonMaterial color="#111111" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, -0.54, 0]}>
          <sphereGeometry args={[0.09, 12, 12]} />
          <meshToonMaterial color="#111111" gradientMap={gradientMap} />
        </mesh>
      </group>
      <group position={[0.38, 1.02, 0]} rotation={[0, 0, -0.35 - armSwing]}>
        <mesh position={[0, -0.25, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 0.55, 10]} />
          <meshToonMaterial color="#111111" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, -0.54, 0]}>
          <sphereGeometry args={[0.09, 12, 12]} />
          <meshToonMaterial color="#111111" gradientMap={gradientMap} />
        </mesh>
      </group>

      {/* Legs */}
      {[-0.14, 0.14].map((x, idx) => (
        <mesh key={idx} position={[x, 0.18, 0]}>
          <cylinderGeometry args={[0.065, 0.065, 0.45, 10]} />
          <meshToonMaterial color="#111111" gradientMap={gradientMap} />
        </mesh>
      ))}
    </group>
  );
};
