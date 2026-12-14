import React, { useMemo } from "react";
import * as THREE from "three";
import { getToonGradientMap, OUTLINE_COLOR } from "./toon";
import { FaceMood, getFaceTexture } from "./textures";

export interface Character3DProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  shirtColor?: string;
  pantsColor?: string;
  skinColor?: string;
  hairColor?: string;
  mood?: FaceMood;
  accessory?: "none" | "guard_cap" | "lanyard" | "tourist_hat" | "sunglasses";
  headTurnY?: number;
  leftArmZ?: number;
  rightArmZ?: number;
  leftArmX?: number;
  rightArmX?: number;
  walkPhase?: number;
  sitting?: boolean;
}

const OutlinedPart: React.FC<{
  geometry: React.ReactNode;
  color: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number];
  outlineThickness?: number;
}> = ({
  geometry,
  color,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = [1, 1, 1],
  outlineThickness = 1.06,
}) => {
  const grad = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh castShadow receiveShadow>
        {geometry}
        <meshToonMaterial color={color} gradientMap={grad} />
      </mesh>
      <mesh scale={[outlineThickness, outlineThickness, outlineThickness]}>
        {geometry}
        <meshBasicMaterial color={OUTLINE_COLOR} side={THREE.BackSide} />
      </mesh>
    </group>
  );
};

export const Character3D: React.FC<Character3DProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  shirtColor = "#2563EB",
  pantsColor = "#1E293B",
  skinColor = "#FDBA8C",
  hairColor = "#1E1B18",
  mood = "neutral",
  accessory = "none",
  headTurnY = 0,
  leftArmZ = 0.22,
  rightArmZ = -0.22,
  leftArmX = 0,
  rightArmX = 0,
  walkPhase = 0,
  sitting = false,
}) => {
  const faceTex = useMemo(() => getFaceTexture(mood), [mood]);
  const legSwing = sitting ? 0 : Math.sin(walkPhase) * 0.45;
  const bobY = sitting ? -0.35 : Math.abs(Math.sin(walkPhase)) * 0.08;

  return (
    <group position={[position[0], position[1] + bobY, position[2]]} rotation={rotation} scale={scale}>
      {/* Legs */}
      <group position={[-0.22, 0.55, 0]} rotation={[sitting ? -1.35 : legSwing, 0, 0]}>
        <OutlinedPart
          position={[0, -0.28, 0]}
          geometry={<capsuleGeometry args={[0.14, 0.36, 8, 12]} />}
          color={pantsColor}
        />
      </group>
      <group position={[0.22, 0.55, 0]} rotation={[sitting ? -1.35 : -legSwing, 0, 0]}>
        <OutlinedPart
          position={[0, -0.28, 0]}
          geometry={<capsuleGeometry args={[0.14, 0.36, 8, 12]} />}
          color={pantsColor}
        />
      </group>

      {/* Torso */}
      <OutlinedPart
        position={[0, 1.15, 0]}
        geometry={<capsuleGeometry args={[0.38, 0.48, 10, 16]} />}
        color={shirtColor}
      />

      {/* Lanyard accessory */}
      {accessory === "lanyard" && (
        <group position={[0, 1.18, 0.39]}>
          <mesh>
            <boxGeometry args={[0.18, 0.24, 0.04]} />
            <meshToonMaterial color="#FFFFFF" gradientMap={getToonGradientMap()} />
          </mesh>
          <mesh position={[0, 0.05, 0.025]}>
            <boxGeometry args={[0.12, 0.06, 0.01]} />
            <meshBasicMaterial color="#EF4444" />
          </mesh>
        </group>
      )}

      {/* Arms */}
      <group position={[-0.48, 1.4, 0]} rotation={[leftArmX, 0, leftArmZ]}>
        <OutlinedPart
          position={[0, -0.28, 0]}
          geometry={<capsuleGeometry args={[0.12, 0.38, 8, 12]} />}
          color={shirtColor}
        />
        <OutlinedPart
          position={[0, -0.54, 0]}
          geometry={<sphereGeometry args={[0.13, 12, 12]} />}
          color={skinColor}
        />
      </group>
      <group position={[0.48, 1.4, 0]} rotation={[rightArmX, 0, rightArmZ]}>
        <OutlinedPart
          position={[0, -0.28, 0]}
          geometry={<capsuleGeometry args={[0.12, 0.38, 8, 12]} />}
          color={shirtColor}
        />
        <OutlinedPart
          position={[0, -0.54, 0]}
          geometry={<sphereGeometry args={[0.13, 12, 12]} />}
          color={skinColor}
        />
      </group>

      {/* Bean Head + 2D Face */}
      <group position={[0, 2.08, 0]} rotation={[0, headTurnY, 0]}>
        <OutlinedPart
          geometry={<capsuleGeometry args={[0.46, 0.24, 12, 20]} />}
          color={skinColor}
          outlineThickness={1.055}
        />

        {/* 2D facial expression plane */}
        <mesh position={[0, -0.02, 0.475]}>
          <planeGeometry args={[0.68, 0.68]} />
          <meshBasicMaterial map={faceTex} transparent alphaTest={0.05} />
        </mesh>

        {/* Hair / Hat */}
        {accessory === "guard_cap" ? (
          <group position={[0, 0.44, 0.02]}>
            <OutlinedPart
              geometry={<cylinderGeometry args={[0.44, 0.48, 0.26, 18]} />}
              color="#1E3A8A"
            />
            <OutlinedPart
              position={[0, -0.1, 0.36]}
              geometry={<boxGeometry args={[0.66, 0.07, 0.42]} />}
              color="#0F172A"
            />
            <mesh position={[0, 0.02, 0.46]}>
              <cylinderGeometry args={[0.09, 0.09, 0.04, 12]} />
              <meshBasicMaterial color="#FACC15" />
            </mesh>
          </group>
        ) : accessory === "tourist_hat" ? (
          <group position={[0, 0.42, 0]}>
            <OutlinedPart
              geometry={<cylinderGeometry args={[0.74, 0.78, 0.07, 20]} />}
              color="#FDE047"
            />
            <OutlinedPart
              position={[0, 0.16, 0]}
              geometry={<cylinderGeometry args={[0.38, 0.45, 0.26, 18]} />}
              color="#FDE047"
            />
            <mesh position={[0, 0.06, 0]}>
              <cylinderGeometry args={[0.455, 0.465, 0.07, 18]} />
              <meshBasicMaterial color="#EF4444" />
            </mesh>
          </group>
        ) : (
          <OutlinedPart
            position={[0, 0.34, -0.06]}
            geometry={<sphereGeometry args={[0.47, 16, 14, 0, Math.PI * 2, 0, Math.PI * 0.58]} />}
            color={hairColor}
            outlineThickness={1.06}
          />
        )}

        {accessory === "sunglasses" && (
          <group position={[0, 0.04, 0.49]}>
            <mesh position={[-0.17, 0, 0]}>
              <boxGeometry args={[0.24, 0.14, 0.05]} />
              <meshBasicMaterial color="#0F172A" />
            </mesh>
            <mesh position={[0.17, 0, 0]}>
              <boxGeometry args={[0.24, 0.14, 0.05]} />
              <meshBasicMaterial color="#0F172A" />
            </mesh>
            <mesh>
              <boxGeometry args={[0.12, 0.04, 0.05]} />
              <meshBasicMaterial color="#0F172A" />
            </mesh>
          </group>
        )}
      </group>
    </group>
  );
};
