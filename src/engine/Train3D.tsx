import { useSceneFrame } from "./frame";
import React, { useMemo } from "react";
import * as THREE from "three";
import { interpolate } from "remotion";
import { createFaceTexture, ExpressionKind, getToonGradientMap } from "./toon";
import { getRivetedIronTexture, getWoodTexture } from "./textures";

interface Train3DProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  derailed?: boolean;
  impactFrame?: number;
  passengerExpression?: ExpressionKind;
}

const CarriageWheels: React.FC<{
  wheelRot: number;
  gradientMap: THREE.DataTexture;
}> = ({ wheelRot, gradientMap }) => (
  <>
    {[-1.05, 1.05].map((cz, cIdx) =>
      [-0.78, 0.78].map((cx, cSide) => (
        <group key={`cw-${cIdx}-${cSide}`} position={[cx, -1.0, cz]} rotation={[wheelRot, 0, 0]}>
          <mesh rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.32, 0.045, 8, 20]} />
            <meshBasicMaterial color="#0F172A" />
          </mesh>
          <mesh rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.27, 0.04, 8, 20]} />
            <meshToonMaterial color="#94A3B8" gradientMap={gradientMap} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.25, 0.25, 0.05, 14]} />
            <meshToonMaterial color="#1E293B" gradientMap={gradientMap} />
          </mesh>
          {[0, 1, 2].map((sp) => (
            <mesh key={sp} rotation={[(sp * Math.PI) / 3, 0, 0]}>
              <boxGeometry args={[0.08, 0.5, 0.045]} />
              <meshToonMaterial color="#B91C1C" gradientMap={gradientMap} />
            </mesh>
          ))}
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.09, 0.09, 0.12, 10]} />
            <meshToonMaterial color="#F59E0B" gradientMap={gradientMap} />
          </mesh>
        </group>
      ))
    )}
  </>
);

const PassengerCarriage: React.FC<{
  zPos: number;
  derailRot: [number, number, number];
  derailPos: [number, number, number];
  wheelRot: number;
  woodTex: THREE.CanvasTexture;
  gradientMap: THREE.DataTexture;
  faceTex: THREE.CanvasTexture;
  shirtColors: string[];
}> = ({
  zPos,
  derailRot,
  derailPos,
  wheelRot,
  woodTex,
  gradientMap,
  faceTex,
  shirtColors,
}) => (
  <group
    position={[derailPos[0], 1.35 + derailPos[1], zPos + derailPos[2]]}
    rotation={derailRot}
  >
    {/* Lower carriage body */}
    <mesh position={[0, -0.32, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.6, 0.78, 3.4]} />
      <meshToonMaterial map={woodTex} color="#D97706" gradientMap={gradientMap} />
    </mesh>
    <mesh position={[0, -0.32, 0]} scale={[1.03, 1.04, 1.02]}>
      <boxGeometry args={[1.6, 0.78, 3.4]} />
      <meshBasicMaterial color="#0F172A" side={THREE.BackSide} />
    </mesh>

    {/* Corner & window pillars */}
    {[-1.58, -0.52, 0.52, 1.58].map((pz, pIdx) =>
      [-0.73, 0.73].map((px, sIdx) => (
        <mesh key={`pil-${pIdx}-${sIdx}`} position={[px, 0.38, pz]} castShadow>
          <boxGeometry args={[0.14, 0.68, 0.18]} />
          <meshToonMaterial map={woodTex} color="#92400E" gradientMap={gradientMap} />
        </mesh>
      ))
    )}

    {/* Dark interior backdrop behind open windows */}
    <mesh position={[0, 0.35, 0]}>
      <boxGeometry args={[1.22, 0.56, 3.1]} />
      <meshToonMaterial color="#1E293B" gradientMap={gradientMap} />
    </mesh>

    {/* Curved/Overhanging Carriage Roof */}
    <mesh position={[0, 0.78, 0]} castShadow>
      <boxGeometry args={[1.78, 0.16, 3.58]} />
      <meshToonMaterial color="#1E293B" gradientMap={gradientMap} />
    </mesh>

    {/* 3D Bean-head Passengers leaning/sticking out of both side windows */}
    {[-1.04, 0.0, 1.04].map((pz, idx) =>
      [-1, 1].map((side) => (
        <group
          key={`pax-${idx}-${side}`}
          position={[side * 0.68, 0.28, pz]}
          rotation={[0, 0, -side * 0.24]}
        >
          {/* Torso */}
          <mesh position={[0, -0.1, 0]}>
            <cylinderGeometry args={[0.17, 0.2, 0.34, 12]} />
            <meshToonMaterial color={shirtColors[idx % shirtColors.length]} gradientMap={gradientMap} />
          </mesh>
          {/* Head sticking out of window */}
          <mesh position={[side * 0.14, 0.2, 0]} castShadow>
            <sphereGeometry args={[0.22, 16, 16]} />
            <meshToonMaterial color="#FDE68A" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[side * 0.14, 0.2, 0]} scale={1.08}>
            <sphereGeometry args={[0.22, 16, 16]} />
            <meshBasicMaterial color="#0F172A" side={THREE.BackSide} />
          </mesh>
          {/* Hair/Cap */}
          <mesh position={[side * 0.14, 0.34, 0]}>
            <sphereGeometry args={[0.19, 12, 12, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
            <meshToonMaterial color={idx % 2 === 0 ? "#1E293B" : "#78350F"} gradientMap={gradientMap} />
          </mesh>
          {/* Outward-facing expression */}
          <mesh
            position={[side * 0.365, 0.2, 0]}
            rotation={[0, side > 0 ? Math.PI / 2 : -Math.PI / 2, 0]}
          >
            <planeGeometry args={[0.28, 0.24]} />
            <meshBasicMaterial map={faceTex} transparent />
          </mesh>
          {/* Waving/raised arm sticking out */}
          <mesh position={[side * 0.22, 0.02, 0.12]} rotation={[0.3, 0, -side * 0.7]}>
            <capsuleGeometry args={[0.055, 0.24, 6, 8]} />
            <meshToonMaterial color={shirtColors[idx % shirtColors.length]} gradientMap={gradientMap} />
          </mesh>
        </group>
      ))
    )}

    <CarriageWheels wheelRot={wheelRot} gradientMap={gradientMap} />
  </group>
);

export const Train3D: React.FC<Train3DProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  derailed = false,
  impactFrame = 1285,
  passengerExpression = "happy",
}) => {
  const frame = useSceneFrame();
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const ironTex = useMemo(() => getRivetedIronTexture(), []);
  const woodTex = useMemo(() => getWoodTexture("#92400E", "#451A03"), []);
  const happyFace = useMemo(() => createFaceTexture("happy", false), []);
  const shockedFace = useMemo(() => createFaceTexture("shocked", true), []);
  const scaredFace = useMemo(() => createFaceTexture("scared", true), []);
  const reliefFace = useMemo(() => createFaceTexture("relief", true), []);
  const faceTex =
    passengerExpression === "scared"
      ? scaredFace
      : passengerExpression === "shocked"
      ? shockedFace
      : passengerExpression === "relief"
      ? reliefFace
      : happyFace;

  const puffY = (frame % 24) * 0.09;
  const wheelRot = derailed ? 0 : frame * 0.22;

  // Knock-off-rail physics after impact
  const dt = derailed ? Math.max(0, frame - impactFrame) : 0;
  const knockX = derailed ? interpolate(dt, [0, 22], [0, -1.95], { extrapolateRight: "clamp" }) : 0;
  const knockY = derailed
    ? interpolate(dt, [0, 10, 22], [0, 0.48, -0.05], { extrapolateRight: "clamp" })
    : 0;
  const knockRot: [number, number, number] = derailed
    ? [
        interpolate(dt, [0, 22], [0, 0.16], { extrapolateRight: "clamp" }),
        interpolate(dt, [0, 22], [0, 0.42], { extrapolateRight: "clamp" }),
        interpolate(dt, [0, 22], [0, 0.68], { extrapolateRight: "clamp" }),
      ]
    : rotation;

  const rodY = 0.44 + Math.sin(wheelRot) * 0.18;
  const rodZ = 0.05 + Math.cos(wheelRot) * 0.18;

  return (
    <group position={position}>
      {/* Locomotive knocked sideways off the rail on impact */}
      <group position={[knockX, knockY, 0]} rotation={knockRot}>
        {/* Locomotive Boiler with riveted iron texture */}
        <group position={[0, 1.2, 0]}>
          <mesh castShadow receiveShadow rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.74, 0.74, 2.9, 24]} />
            <meshToonMaterial map={ironTex} color="#64748B" gradientMap={gradientMap} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} scale={[1.04, 1.02, 1.04]}>
            <cylinderGeometry args={[0.74, 0.74, 2.9, 24]} />
            <meshBasicMaterial color="#0F172A" side={THREE.BackSide} />
          </mesh>
          {/* Brass Boiler Bands */}
          {[-0.8, 0.0, 0.8].map((z, idx) => (
            <mesh key={idx} position={[0, 0, z]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.76, 0.76, 0.1, 24]} />
              <meshToonMaterial color="#FBBF24" gradientMap={gradientMap} />
            </mesh>
          ))}
        </group>

        {/* Glowing Brass Headlamp */}
        <group position={[0, 2.02, 1.48]}>
          <mesh castShadow>
            <boxGeometry args={[0.38, 0.38, 0.32]} />
            <meshToonMaterial color="#D97706" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0, 0, 0.17]}>
            <circleGeometry args={[0.14, 16]} />
            <meshBasicMaterial color="#FEF08A" />
          </mesh>
        </group>

        {/* Red Cowcatcher Frame + Bars */}
        <mesh position={[0, 0.48, 1.62]} castShadow>
          <boxGeometry args={[1.5, 0.38, 0.42]} />
          <meshToonMaterial color="#EF4444" gradientMap={gradientMap} />
        </mesh>
        {[-0.5, -0.25, 0, 0.25, 0.5].map((x, idx) => (
          <mesh key={idx} position={[x, 0.35, 1.88]} rotation={[0.45, 0, 0]}>
            <boxGeometry args={[0.08, 0.42, 0.08]} />
            <meshToonMaterial color="#991B1B" gradientMap={gradientMap} />
          </mesh>
        ))}

        {/* Cab with Roof Overhang & Window */}
        <group position={[0, 1.62, -1.72]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[1.65, 1.75, 1.35]} />
            <meshToonMaterial color="#DC2626" gradientMap={gradientMap} />
          </mesh>
          <mesh scale={1.03}>
            <boxGeometry args={[1.65, 1.75, 1.35]} />
            <meshBasicMaterial color="#0F172A" side={THREE.BackSide} />
          </mesh>
          <mesh position={[0, 0.94, 0]} castShadow>
            <boxGeometry args={[1.88, 0.14, 1.58]} />
            <meshToonMaterial color="#1E293B" gradientMap={gradientMap} />
          </mesh>
          <mesh position={[0, 0.35, 0.69]}>
            <planeGeometry args={[1.1, 0.65]} />
            <meshBasicMaterial color="#BAE6FD" />
          </mesh>
        </group>

        {/* Smokestack + Steam Puffs (heavy dark wreck smoke when derailed) */}
        <mesh position={[0, 2.25, 0.95]} castShadow>
          <cylinderGeometry args={[0.26, 0.18, 0.9, 16]} />
          <meshToonMaterial color="#0F172A" gradientMap={gradientMap} />
        </mesh>
        {!derailed &&
          [0, 1, 2, 3].map((i) => (
            <mesh
              key={i}
              position={[Math.sin(frame * 0.1 + i) * 0.12, 2.85 + puffY + i * 0.48, 0.95 - i * 0.4]}
            >
              <sphereGeometry args={[0.3 + i * 0.12, 14, 14]} />
              <meshToonMaterial color="#F8FAFC" gradientMap={gradientMap} />
            </mesh>
          ))}
        {derailed &&
          [0, 1, 2, 3, 4].map((i) => {
            const rise = ((dt + i * 5) % 30) * 0.1;
            return (
              <mesh key={`wsmoke-${i}`} position={[-0.2 + i * 0.15, 2.4 + rise, 0.8 - i * 0.25]}>
                <sphereGeometry args={[0.42 + i * 0.1, 12, 12]} />
                <meshToonMaterial color={i % 2 === 0 ? "#475569" : "#94A3B8"} gradientMap={gradientMap} />
              </mesh>
            );
          })}

        {/* Spoked Steam Train Wheels + Flanged Rims + Connecting Rods */}
        {[-0.9, 0.1, 1.0].map((z, idx) =>
          [-0.82, 0.82].map((x, side) => {
            const outward = side === 0 ? -1 : 1;
            return (
              <group key={`${idx}-${side}`} position={[x, 0.44, z]}>
                <group rotation={[wheelRot, 0, 0]}>
                  <mesh position={[outward * -0.04, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                    <cylinderGeometry args={[0.47, 0.47, 0.04, 24]} />
                    <meshToonMaterial color="#94A3B8" gradientMap={gradientMap} />
                  </mesh>
                  <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
                    <cylinderGeometry args={[0.44, 0.44, 0.12, 24, 1, true]} />
                    <meshToonMaterial color="#CBD5E1" gradientMap={gradientMap} side={THREE.DoubleSide} />
                  </mesh>
                  <mesh rotation={[0, Math.PI / 2, 0]}>
                    <torusGeometry args={[0.44, 0.045, 8, 24]} />
                    <meshBasicMaterial color="#0F172A" />
                  </mesh>
                  <mesh rotation={[0, Math.PI / 2, 0]}>
                    <torusGeometry args={[0.37, 0.045, 8, 24]} />
                    <meshToonMaterial color="#DC2626" gradientMap={gradientMap} />
                  </mesh>
                  <mesh rotation={[0, 0, Math.PI / 2]}>
                    <cylinderGeometry args={[0.35, 0.35, 0.05, 18]} />
                    <meshToonMaterial color="#1E293B" gradientMap={gradientMap} />
                  </mesh>
                  {[0, 1, 2, 3].map((s) => (
                    <mesh key={s} rotation={[(s * Math.PI) / 4, 0, 0]}>
                      <boxGeometry args={[0.1, 0.72, 0.055]} />
                      <meshToonMaterial color="#EF4444" gradientMap={gradientMap} />
                    </mesh>
                  ))}
                  <mesh position={[outward * 0.02, -0.22, 0]}>
                    <boxGeometry args={[0.11, 0.16, 0.34]} />
                    <meshToonMaterial color="#991B1B" gradientMap={gradientMap} />
                  </mesh>
                  <mesh rotation={[0, 0, Math.PI / 2]}>
                    <cylinderGeometry args={[0.14, 0.14, 0.18, 14]} />
                    <meshToonMaterial color="#334155" gradientMap={gradientMap} />
                  </mesh>
                  <mesh position={[outward * 0.08, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                    <cylinderGeometry args={[0.08, 0.08, 0.08, 12]} />
                    <meshToonMaterial color="#FBBF24" gradientMap={gradientMap} />
                  </mesh>
                </group>
              </group>
            );
          })
        )}
        {[-0.92, 0.92].map((x, sIdx) => (
          <mesh key={`rod-${sIdx}`} position={[x, rodY, rodZ]} castShadow>
            <boxGeometry args={[0.07, 0.08, 2.05]} />
            <meshToonMaterial color="#E2E8F0" gradientMap={gradientMap} />
          </mesh>
        ))}
      </group>

      {/* Passenger Carriage 1 (gerabak penumpang 1) */}
      <PassengerCarriage
        zPos={-4.35}
        derailPos={
          derailed
            ? [
                interpolate(dt, [0, 22], [0, 0.85], { extrapolateRight: "clamp" }),
                interpolate(dt, [0, 10, 22], [0, 0.25, 0], { extrapolateRight: "clamp" }),
                0.2,
              ]
            : [0, 0, 0]
        }
        derailRot={
          derailed
            ? [0.05, -0.28, -0.24]
            : [0, 0, 0]
        }
        wheelRot={wheelRot}
        woodTex={woodTex}
        gradientMap={gradientMap}
        faceTex={faceTex}
        shirtColors={["#2563EB", "#DC2626", "#16A34A"]}
      />

      {/* Passenger Carriage 2 (gerabak penumpang 2) */}
      <PassengerCarriage
        zPos={-8.15}
        derailPos={
          derailed
            ? [
                interpolate(dt, [0, 22], [0, -0.65], { extrapolateRight: "clamp" }),
                0,
                0.45,
              ]
            : [0, 0, 0]
        }
        derailRot={
          derailed
            ? [-0.04, 0.22, 0.18]
            : [0, 0, 0]
        }
        wheelRot={wheelRot}
        woodTex={woodTex}
        gradientMap={gradientMap}
        faceTex={faceTex}
        shirtColors={["#7C3AED", "#EA580C", "#0284C7"]}
      />
    </group>
  );
};
