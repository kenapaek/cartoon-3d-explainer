import React, { useMemo } from "react";
import "@react-three/fiber";
import * as THREE from "three";
import { getToonGradientMap, OUTLINE_COLOR } from "./toon";
import { FaceMood, getFaceTexture, getShirtTexture } from "./textures";

export type HairStyle = "curly_puff" | "side_tufts" | "neat" | "bob";
export type ShirtStyle = "striped_polo" | "suit_tie" | "solid";

export interface Character3DProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  shirtColor?: string;
  stripeColor?: string;
  shirtStyle?: ShirtStyle;
  pantsColor?: string;
  shoeColor?: string;
  skinColor?: string;
  hairColor?: string;
  hairStyle?: HairStyle;
  glasses?: boolean;
  mood?: FaceMood;
  accessory?: "none" | "guard_cap" | "lanyard" | "tourist_hat" | "sunglasses";
  headTurnY?: number;
  headPitch?: number;
  torsoPitch?: number;
  torsoRoll?: number;
  leftArmZ?: number;
  rightArmZ?: number;
  leftArmX?: number;
  rightArmX?: number;
  leftElbowX?: number;
  rightElbowX?: number;
  walkPhase?: number;
  sitting?: boolean;
  frame?: number;
  talkActive?: boolean;
  rightHandProp?: React.ReactNode;
  leftHandProp?: React.ReactNode;
}

const OutlinedPart: React.FC<{
  geometry: React.ReactNode;
  color: string;
  map?: THREE.Texture;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number];
  outlineThickness?: number;
}> = ({
  geometry,
  color,
  map,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = [1, 1, 1],
  outlineThickness = 1.055,
}) => {
  const grad = useMemo(() => getToonGradientMap(), []);
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh castShadow receiveShadow>
        {geometry}
        <meshToonMaterial color={map ? "#FFFFFF" : color} map={map} gradientMap={grad} />
      </mesh>
      <mesh scale={[outlineThickness, outlineThickness, outlineThickness]}>
        {geometry}
        <meshBasicMaterial color={OUTLINE_COLOR} side={THREE.BackSide} />
      </mesh>
    </group>
  );
};

const CurlyPuffHair: React.FC<{ color: string }> = ({ color }) => {
  const puffs: Array<{ pos: [number, number, number]; r: number }> = [
    { pos: [0, 0.48, -0.02], r: 0.30 },
    { pos: [-0.26, 0.42, 0.04], r: 0.24 },
    { pos: [0.26, 0.42, 0.04], r: 0.24 },
    { pos: [-0.14, 0.50, 0.16], r: 0.22 },
    { pos: [0.16, 0.50, 0.16], r: 0.23 },
    { pos: [0, 0.38, -0.30], r: 0.27 },
    { pos: [-0.28, 0.30, -0.22], r: 0.22 },
    { pos: [0.28, 0.30, -0.22], r: 0.22 },
  ];
  return (
    <group>
      {puffs.map((p, idx) => (
        <OutlinedPart
          key={idx}
          position={p.pos}
          geometry={<sphereGeometry args={[p.r, 14, 12]} />}
          color={color}
          outlineThickness={1.06}
        />
      ))}
    </group>
  );
};

const SideTuftsHair: React.FC<{ color: string }> = ({ color }) => (
  <group>
    <OutlinedPart position={[-0.50, 0.12, -0.06]} geometry={<sphereGeometry args={[0.20, 12, 12]} />} color={color} />
    <OutlinedPart position={[0.50, 0.12, -0.06]} geometry={<sphereGeometry args={[0.20, 12, 12]} />} color={color} />
    <OutlinedPart position={[-0.40, 0.26, -0.24]} geometry={<sphereGeometry args={[0.21, 12, 12]} />} color={color} />
    <OutlinedPart position={[0.40, 0.26, -0.24]} geometry={<sphereGeometry args={[0.21, 12, 12]} />} color={color} />
    <OutlinedPart position={[0, 0.24, -0.34]} geometry={<sphereGeometry args={[0.26, 12, 12]} />} color={color} />
  </group>
);

const NeatHair: React.FC<{ color: string; isBob?: boolean }> = ({ color, isBob = false }) => (
  <group>
    <OutlinedPart
      position={[0, 0.26, -0.08]}
      scale={[1.14, 0.96, 1.05]}
      geometry={<sphereGeometry args={[0.52, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.56]} />}
      color={color}
      outlineThickness={1.045}
    />
    {isBob && (
      <>
        <OutlinedPart position={[-0.44, -0.02, -0.14]} geometry={<sphereGeometry args={[0.22, 12, 12]} />} color={color} />
        <OutlinedPart position={[0.44, -0.02, -0.14]} geometry={<sphereGeometry args={[0.22, 12, 12]} />} color={color} />
      </>
    )}
  </group>
);

export const Character3D: React.FC<Character3DProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  shirtColor = "#1E3A8A",
  stripeColor = "#FACC15",
  shirtStyle = "striped_polo",
  shoeColor = "#EA580C",
  skinColor = "#F8FAFC",
  hairColor = "#78350F",
  hairStyle = "curly_puff",
  glasses = false,
  mood = "neutral",
  accessory = "none",
  headTurnY = 0,
  headPitch = 0,
  torsoPitch = 0,
  torsoRoll = 0,
  leftArmZ = 0.26,
  rightArmZ = -0.26,
  leftArmX = 0,
  rightArmX = 0,
  leftElbowX = -0.25,
  rightElbowX = -0.25,
  walkPhase = 0,
  sitting = false,
  frame = 0,
  talkActive = false,
  rightHandProp,
  leftHandProp,
}) => {
  // Periodic eye blink & talk modulation
  const isBlinking = frame > 0 && frame % 97 < 4 && mood !== "shocked" && mood !== "sweat";
  const isMouthOpen = talkActive && Math.floor(frame / 4) % 2 === 0;
  const resolvedMood: FaceMood = isBlinking ? "blink" : isMouthOpen && mood === "neutral" ? "talk" : mood;

  const faceTex = useMemo(() => getFaceTexture(resolvedMood), [resolvedMood]);
  const shirtTex = useMemo(
    () => (shirtStyle === "solid" ? undefined : getShirtTexture(shirtStyle, shirtColor, stripeColor)),
    [shirtStyle, shirtColor, stripeColor]
  );

  // Articulated 2-segment walking stride with grounded foot Y
  const isWalking = walkPhase !== 0 && !sitting;
  const strideSin = isWalking ? Math.sin(walkPhase) : 0;
  const leftThighX = sitting ? -1.45 : strideSin * 0.48;
  const rightThighX = sitting ? -1.45 : -strideSin * 0.48;
  const leftKneeX = sitting ? 1.45 : Math.max(0, -strideSin) * 0.65;
  const rightKneeX = sitting ? 1.45 : Math.max(0, strideSin) * 0.65;

  // Grounding correction so lowest shoe sole stays flush at y=0
  const hipH = 0.84;
  const thighLen = 0.36;
  const shinLen = 0.36;
  const shoeH = 0.12;
  const footY = (thX: number, knX: number) =>
    hipH - thighLen * Math.cos(thX) - shinLen * Math.cos(thX + knX) - shoeH;
  const lowestFoot = sitting ? 0 : Math.min(footY(leftThighX, leftKneeX), footY(rightThighX, rightKneeX));
  const groundFixY = sitting ? -0.30 : -lowestFoot;

  // Subtle alive breathing + arm counter-swing during walk
  const breath = Math.sin(frame * 0.13) * 0.018;
  const walkArmSwing = isWalking ? strideSin * 0.42 : 0;

  return (
    <group position={[position[0], position[1] + groundFixY, position[2]]} rotation={rotation} scale={scale}>
      {/* Left Leg (Thigh + Knee + Shin + Shoe) */}
      <group position={[-0.18, hipH, 0]} rotation={[leftThighX, 0, 0]}>
        <mesh position={[0, -thighLen / 2, 0]} castShadow>
          <capsuleGeometry args={[0.066, 0.24, 6, 10]} />
          <meshBasicMaterial color={OUTLINE_COLOR} />
        </mesh>
        <group position={[0, -thighLen, 0]} rotation={[leftKneeX, 0, 0]}>
          <mesh position={[0, -shinLen / 2, 0]} castShadow>
            <capsuleGeometry args={[0.06, 0.24, 6, 10]} />
            <meshBasicMaterial color={OUTLINE_COLOR} />
          </mesh>
          {/* Shoe */}
          <group position={[0, -shinLen - 0.04, 0.08]}>
            <OutlinedPart
              geometry={<boxGeometry args={[0.19, 0.13, 0.34]} />}
              color={shoeColor}
              outlineThickness={1.08}
            />
            <mesh position={[0, -0.055, 0]}>
              <boxGeometry args={[0.20, 0.04, 0.35]} />
              <meshBasicMaterial color="#F8FAFC" />
            </mesh>
          </group>
        </group>
      </group>

      {/* Right Leg (Thigh + Knee + Shin + Shoe) */}
      <group position={[0.18, hipH, 0]} rotation={[rightThighX, 0, 0]}>
        <mesh position={[0, -thighLen / 2, 0]} castShadow>
          <capsuleGeometry args={[0.066, 0.24, 6, 10]} />
          <meshBasicMaterial color={OUTLINE_COLOR} />
        </mesh>
        <group position={[0, -thighLen, 0]} rotation={[rightKneeX, 0, 0]}>
          <mesh position={[0, -shinLen / 2, 0]} castShadow>
            <capsuleGeometry args={[0.06, 0.24, 6, 10]} />
            <meshBasicMaterial color={OUTLINE_COLOR} />
          </mesh>
          {/* Shoe */}
          <group position={[0, -shinLen - 0.04, 0.08]}>
            <OutlinedPart
              geometry={<boxGeometry args={[0.19, 0.13, 0.34]} />}
              color={shoeColor}
              outlineThickness={1.08}
            />
            <mesh position={[0, -0.055, 0]}>
              <boxGeometry args={[0.20, 0.04, 0.35]} />
              <meshBasicMaterial color="#F8FAFC" />
            </mesh>
          </group>
        </group>
      </group>

      {/* Upper Body Group (leans & breathes naturally) */}
      <group position={[0, hipH, 0]} rotation={[torsoPitch, 0, torsoRoll]}>
        {/* Rounded Bean Torso */}
        <OutlinedPart
          position={[0, 0.44 + breath, 0]}
          scale={[1.04, 1.0, 0.88]}
          rotation={[0, -Math.PI / 2, 0]}
          geometry={<capsuleGeometry args={[0.33, 0.42, 12, 18]} />}
          color={shirtColor}
          map={shirtTex}
          outlineThickness={1.05}
        />

        {/* Crisp 3D white dress shirt + red necktie for suit_tie */}
        {shirtStyle === "suit_tie" && (
          <group position={[0, 0.54 + breath, 0.28]}>
            {/* White V-shirt */}
            <mesh position={[0, 0.08, 0]} rotation={[0, 0, Math.PI]}>
              <coneGeometry args={[0.14, 0.30, 3]} />
              <meshBasicMaterial color="#FFFFFF" />
            </mesh>
            {/* Red necktie */}
            <mesh position={[0, 0.04, 0.02]}>
              <boxGeometry args={[0.06, 0.26, 0.025]} />
              <meshBasicMaterial color="#DC2626" />
            </mesh>
            <mesh position={[0, -0.10, 0.02]} rotation={[0, 0, Math.PI]}>
              <coneGeometry args={[0.045, 0.08, 3]} />
              <meshBasicMaterial color="#DC2626" />
            </mesh>
          </group>
        )}

        {/* Lanyard accessory */}
        {accessory === "lanyard" && (
          <group position={[0, 0.48 + breath, 0.30]}>
            <mesh>
              <boxGeometry args={[0.16, 0.22, 0.03]} />
              <meshBasicMaterial color="#FFFFFF" />
            </mesh>
            <mesh position={[0, 0.04, 0.02]}>
              <boxGeometry args={[0.10, 0.05, 0.01]} />
              <meshBasicMaterial color="#EF4444" />
            </mesh>
          </group>
        )}

        {/* Left Arm (Stick upper + elbow + forearm + hand + prop slot) */}
        <group position={[-0.38, 0.72 + breath, 0]} rotation={[leftArmX - walkArmSwing, 0, leftArmZ]}>
          <mesh position={[0, -0.17, 0]} castShadow>
            <capsuleGeometry args={[0.058, 0.22, 6, 10]} />
            <meshBasicMaterial color={OUTLINE_COLOR} />
          </mesh>
          <group position={[0, -0.32, 0]} rotation={[leftElbowX, 0, 0]}>
            <mesh position={[0, -0.17, 0]} castShadow>
              <capsuleGeometry args={[0.054, 0.22, 6, 10]} />
              <meshBasicMaterial color={OUTLINE_COLOR} />
            </mesh>
            <group position={[0, -0.34, 0]}>
              <OutlinedPart
                geometry={<sphereGeometry args={[0.105, 12, 12]} />}
                color={skinColor}
                outlineThickness={1.09}
              />
              {leftHandProp}
            </group>
          </group>
        </group>

        {/* Right Arm (Stick upper + elbow + forearm + hand + prop slot) */}
        <group position={[0.38, 0.72 + breath, 0]} rotation={[rightArmX + walkArmSwing, 0, rightArmZ]}>
          <mesh position={[0, -0.17, 0]} castShadow>
            <capsuleGeometry args={[0.058, 0.22, 6, 10]} />
            <meshBasicMaterial color={OUTLINE_COLOR} />
          </mesh>
          <group position={[0, -0.32, 0]} rotation={[rightElbowX, 0, 0]}>
            <mesh position={[0, -0.17, 0]} castShadow>
              <capsuleGeometry args={[0.054, 0.22, 6, 10]} />
              <meshBasicMaterial color={OUTLINE_COLOR} />
            </mesh>
            <group position={[0, -0.34, 0]}>
              <OutlinedPart
                geometry={<sphereGeometry args={[0.105, 12, 12]} />}
                color={skinColor}
                outlineThickness={1.09}
              />
              {rightHandProp}
            </group>
          </group>
        </group>

        {/* Big Rounded Bean Head + Sculpted 3D Hair + 2D Expression */}
        <group position={[0, 1.38 + breath * 1.3, 0]} rotation={[headPitch, headTurnY, 0]}>
          <OutlinedPart
            scale={[1.12, 0.96, 1.02]}
            geometry={<sphereGeometry args={[0.52, 22, 18]} />}
            color={skinColor}
            outlineThickness={1.045}
          />

          {/* 2D facial expression patch */}
          <mesh position={[0, -0.02, 0.535]}>
            <planeGeometry args={[0.72, 0.72]} />
            <meshBasicMaterial map={faceTex} transparent alphaTest={0.05} />
          </mesh>

          {/* Sculpted 3D Hair / Hat */}
          {accessory === "guard_cap" ? (
            <group position={[0, 0.42, 0.02]}>
              <OutlinedPart geometry={<cylinderGeometry args={[0.44, 0.48, 0.26, 18]} />} color="#1E3A8A" />
              <OutlinedPart position={[0, -0.1, 0.36]} geometry={<boxGeometry args={[0.66, 0.07, 0.42]} />} color="#0F172A" />
              <mesh position={[0, 0.02, 0.46]}>
                <cylinderGeometry args={[0.09, 0.09, 0.04, 12]} />
                <meshBasicMaterial color="#FACC15" />
              </mesh>
            </group>
          ) : accessory === "tourist_hat" ? (
            <group position={[0, 0.40, 0]}>
              <OutlinedPart geometry={<cylinderGeometry args={[0.74, 0.78, 0.07, 20]} />} color="#FDE047" />
              <OutlinedPart position={[0, 0.16, 0]} geometry={<cylinderGeometry args={[0.38, 0.45, 0.26, 18]} />} color="#FDE047" />
              <mesh position={[0, 0.06, 0]}>
                <cylinderGeometry args={[0.455, 0.465, 0.07, 18]} />
                <meshBasicMaterial color="#EF4444" />
              </mesh>
            </group>
          ) : hairStyle === "curly_puff" ? (
            <CurlyPuffHair color={hairColor} />
          ) : hairStyle === "side_tufts" ? (
            <SideTuftsHair color={hairColor} />
          ) : (
            <NeatHair color={hairColor} isBob={hairStyle === "bob"} />
          )}

          {/* Round wireframe glasses (Manager / Official style) */}
          {glasses && (
            <group position={[0, 0.02, 0.54]}>
              <mesh position={[-0.17, 0, 0]}>
                <torusGeometry args={[0.11, 0.018, 8, 20]} />
                <meshBasicMaterial color="#111827" />
              </mesh>
              <mesh position={[0.17, 0, 0]}>
                <torusGeometry args={[0.11, 0.018, 8, 20]} />
                <meshBasicMaterial color="#111827" />
              </mesh>
              <mesh>
                <boxGeometry args={[0.12, 0.025, 0.02]} />
                <meshBasicMaterial color="#111827" />
              </mesh>
            </group>
          )}

          {/* Cool sunglasses */}
          {accessory === "sunglasses" && (
            <group position={[0, 0.04, 0.55]}>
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
    </group>
  );
};
