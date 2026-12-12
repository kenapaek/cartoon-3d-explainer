import { useSceneFrame } from "./frame";
import React, { useMemo } from "react";
import * as THREE from "three";
import { createFaceTexture, ExpressionKind, getToonGradientMap } from "./toon";

interface Elephant3DProps {
  position?: [number, number, number];
  rotationY?: number;
  scale?: number;
  charging?: boolean;
  expression?: ExpressionKind;
}

export const Elephant3D: React.FC<Elephant3DProps> = ({
  position = [0, 0, 0],
  rotationY = 0,
  scale = 1,
  charging = false,
  expression = "determined",
}) => {
  const frame = useSceneFrame();
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const faceTex = useMemo(() => createFaceTexture(expression, false), [expression]);

  const trunkGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.0, 0.0),
      new THREE.Vector3(0, -0.35, 0.32),
      new THREE.Vector3(0, -0.78, 0.36),
      new THREE.Vector3(0, -1.02, 0.58),
      new THREE.Vector3(0, -0.92, 0.78),
    ]);
    return new THREE.TubeGeometry(curve, 20, 0.16, 12, false);
  }, []);

  const stride = charging ? Math.sin(frame * 0.45) * 0.32 : Math.sin(frame * 0.12) * 0.04;
  const bodyBob = charging ? Math.abs(Math.sin(frame * 0.45)) * 0.1 : Math.sin(frame * 0.12) * 0.02;
  const earFlap = Math.sin(frame * 0.18) * 0.08;
  const isProud = expression === "proud";
  const trunkSwing = isProud ? -0.68 + Math.sin(frame * 0.15) * 0.08 : charging ? Math.sin(frame * 0.35) * 0.15 : Math.sin(frame * 0.12) * 0.05;

  return (
    <group position={[position[0], position[1] + bodyBob, position[2]]} rotation={[0, rotationY, 0]} scale={scale}>
      {/* Torso */}
      <group position={[0, 1.38, 0]}>
        <mesh castShadow receiveShadow scale={[1.05, 0.94, 1.38]}>
          <sphereGeometry args={[0.96, 28, 28]} />
          <meshToonMaterial color="#8BA0B8" gradientMap={gradientMap} />
        </mesh>
        <mesh scale={[1.1, 0.99, 1.43]}>
          <sphereGeometry args={[0.96, 28, 28]} />
          <meshBasicMaterial color="#0F172A" side={THREE.BackSide} />
        </mesh>
      </group>

      {/* Head */}
      <group position={[0, isProud ? 1.92 : 1.82, 1.12]}>
        <mesh castShadow receiveShadow scale={[1.02, 1.06, 0.98]}>
          <sphereGeometry args={[0.74, 28, 28]} />
          <meshToonMaterial color="#94A9C2" gradientMap={gradientMap} />
        </mesh>
        <mesh scale={[1.07, 1.11, 1.03]}>
          <sphereGeometry args={[0.74, 28, 28]} />
          <meshBasicMaterial color="#0F172A" side={THREE.BackSide} />
        </mesh>

        {/* 2D Determined Eyes */}
        <mesh position={[0, 0.14, 0.725]}>
          <planeGeometry args={[0.94, 0.68]} />
          <meshBasicMaterial map={faceTex} transparent />
        </mesh>

        {/* Ears with inner flap */}
        {[-0.82, 0.82].map((x, idx) => (
          <group
            key={idx}
            position={[x, 0.08, -0.14]}
            rotation={[0, (idx === 0 ? -0.4 : 0.4) + (idx === 0 ? earFlap : -earFlap), 0]}
          >
            <mesh castShadow scale={[0.14, 1.05, 0.82]}>
              <sphereGeometry args={[0.66, 18, 18]} />
              <meshToonMaterial color="#6E8299" gradientMap={gradientMap} />
            </mesh>
            <mesh position={[idx === 0 ? 0.03 : -0.03, 0, 0.05]} scale={[0.1, 0.78, 0.58]}>
              <sphereGeometry args={[0.62, 14, 14]} />
              <meshToonMaterial color="#FDA4AF" gradientMap={gradientMap} />
            </mesh>
            <mesh scale={[0.18, 1.11, 0.88]}>
              <sphereGeometry args={[0.66, 18, 18]} />
              <meshBasicMaterial color="#0F172A" side={THREE.BackSide} />
            </mesh>
          </group>
        ))}

        {/* Curved Sculpted Trunk */}
        <group position={[0, -0.1, 0.56]} rotation={[trunkSwing, 0, 0]}>
          <mesh geometry={trunkGeo} castShadow>
            <meshToonMaterial color="#8BA0B8" gradientMap={gradientMap} />
          </mesh>
          <mesh geometry={trunkGeo} scale={[1.18, 1.04, 1.18]}>
            <meshBasicMaterial color="#0F172A" side={THREE.BackSide} />
          </mesh>
        </group>

        {/* Curved Ivory Tusks */}
        {[-0.32, 0.32].map((x, idx) => (
          <group key={idx} position={[x, -0.26, 0.58]} rotation={[Math.PI * 0.36, 0, idx === 0 ? 0.16 : -0.16]}>
            <mesh castShadow>
              <coneGeometry args={[0.095, 0.78, 14]} />
              <meshToonMaterial color="#FEF08A" gradientMap={gradientMap} />
            </mesh>
            <mesh scale={1.16}>
              <coneGeometry args={[0.095, 0.78, 14]} />
              <meshBasicMaterial color="#0F172A" side={THREE.BackSide} />
            </mesh>
          </group>
        ))}
      </group>

      {/* 4 Legs + Toenails */}
      {[
        [-0.46, 0.56, 0.65, stride],
        [0.46, 0.56, 0.65, -stride],
        [-0.46, 0.56, -0.68, -stride],
        [0.46, 0.56, -0.68, stride],
      ].map(([x, y, z, rot], idx) => (
        <group key={idx} position={[x, y, z]} rotation={[rot, 0, 0]}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.24, 0.22, 1.12, 16]} />
            <meshToonMaterial color="#6E8299" gradientMap={gradientMap} />
          </mesh>
          <mesh scale={[1.1, 1.03, 1.1]}>
            <cylinderGeometry args={[0.24, 0.22, 1.12, 16]} />
            <meshBasicMaterial color="#0F172A" side={THREE.BackSide} />
          </mesh>
          {[-0.09, 0, 0.09].map((nx, nIdx) => (
            <mesh key={nIdx} position={[nx, -0.48, 0.21]}>
              <sphereGeometry args={[0.055, 8, 8]} />
              <meshToonMaterial color="#E2E8F0" gradientMap={gradientMap} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
};
