import React, { useMemo } from "react";
import * as THREE from "three";
import { createSignTexture, getToonGradientMap } from "./toon";
import { getBallastTexture, getGrassTexture, getWoodTexture } from "./textures";

export const RailwayTrack: React.FC<{ length?: number }> = ({ length = 50 }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const grassTex = useMemo(() => getGrassTexture(), []);
  const ballastTex = useMemo(() => getBallastTexture(), []);
  const woodTex = useMemo(() => getWoodTexture("#78350F", "#451A03"), []);
  const sleepers = Array.from({ length: Math.floor(length) }, (_, i) => i - length / 2);

  return (
    <group>
      {/* Textured Grass Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[80, 90]} />
        <meshToonMaterial map={grassTex} color="#65A30D" gradientMap={gradientMap} />
      </mesh>
      {/* Raised 3D Pebble Rail Bed */}
      <mesh position={[0, 0.0, 0]} receiveShadow>
        <boxGeometry args={[3.2, 0.08, length]} />
        <meshToonMaterial map={ballastTex} color="#D6D3D1" gradientMap={gradientMap} />
      </mesh>
      {/* 3D Pebble Clusters along rail bed edges */}
      {sleepers.map((z, idx) => (
        <React.Fragment key={`peb-${idx}`}>
          <mesh position={[-1.45 - (idx % 3) * 0.06, 0.03, z + 0.2]} scale={[1.3, 0.65, 1.0]}>
            <dodecahedronGeometry args={[0.11, 0]} />
            <meshToonMaterial color={idx % 2 === 0 ? "#A8A29E" : "#78716C"} gradientMap={gradientMap} />
          </mesh>
          <mesh position={[1.45 + ((idx + 1) % 3) * 0.06, 0.03, z - 0.15]} scale={[1.2, 0.6, 1.1]}>
            <dodecahedronGeometry args={[0.1, 0]} />
            <meshToonMaterial color={idx % 2 === 0 ? "#78716C" : "#D6D3D1"} gradientMap={gradientMap} />
          </mesh>
        </React.Fragment>
      ))}
      {/* Wooden Sleepers */}
      {sleepers.map((z, idx) => (
        <mesh key={idx} position={[0, 0.05, z]} receiveShadow>
          <boxGeometry args={[2.25, 0.09, 0.24]} />
          <meshToonMaterial map={woodTex} color="#B45309" gradientMap={gradientMap} />
        </mesh>
      ))}
      {/* Steel Rails */}
      {[-0.75, 0.75].map((x, idx) => (
        <mesh key={idx} position={[x, 0.14, 0]} castShadow>
          <boxGeometry args={[0.11, 0.12, length]} />
          <meshToonMaterial color="#CBD5E1" gradientMap={gradientMap} />
        </mesh>
      ))}
    </group>
  );
};

export const SignBoard3D: React.FC<{
  position: [number, number, number];
  title: string;
  subtitle?: string;
  bg?: string;
  fg?: string;
}> = ({ position, title, subtitle = "", bg = "#FEF3C7", fg = "#1E293B" }) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);
  const tex = useMemo(() => createSignTexture(title, subtitle, bg, fg), [title, subtitle, bg, fg]);

  return (
    <group position={position}>
      <mesh position={[0, 1.0, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.09, 2.0, 12]} />
        <meshToonMaterial map={woodTex} color="#B45309" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0, 2.25, 0]} castShadow>
        <boxGeometry args={[2.35, 1.2, 0.16]} />
        <meshToonMaterial map={woodTex} color="#B45309" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0, 2.25, 0.09]}>
        <planeGeometry args={[2.2, 1.08]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

export const JungleTrees: React.FC = () => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);

  // Dense multi-layered jungle: packed along -X (behind side/3-4 shots),
  // far -Z (behind Act 2/5), far +Z (behind Act 3), and wide +X (>=10.5, behind cameras)
  const trees: [number, number, number, number][] = useMemo(() => {
    const list: [number, number, number, number][] = [];
    // 1. Dense -X jungle wall (3 staggered rows from z = -22 to +18)
    for (let z = -22; z <= 18; z += 3.2) {
      const jitter = ((Math.abs(z * 17) % 10) - 5) * 0.12;
      list.push([-5.2 + jitter * 0.4, 0, z, 1.1 + ((Math.abs(z * 7) % 5) * 0.08)]);
      list.push([-8.4 + jitter * 0.6, 0, z + 1.5, 1.35 + ((Math.abs(z * 11) % 5) * 0.09)]);
      list.push([-12.2 + jitter, 0, z + 0.6, 1.55 + ((Math.abs(z * 13) % 4) * 0.1)]);
    }
    // 2. Dense -Z background forest (Act 2 & Act 5 horizon, keeping track clear until z=-19)
    for (let x = -14; x <= 14; x += 2.8) {
      if (Math.abs(x) >= 2.6) {
        list.push([x, 0, -14.5 - ((Math.abs(x * 5) % 4) * 0.6), 1.2 + ((Math.abs(x * 3) % 4) * 0.08)]);
      }
      list.push([x + 0.8, 0, -19.5 - ((Math.abs(x * 7) % 3) * 0.7), 1.45 + ((Math.abs(x * 9) % 4) * 0.08)]);
    }
    // 3. Dense +Z background forest (Act 3 horizon, keeping track clear)
    for (let x = -12; x <= 10; x += 3.0) {
      if (Math.abs(x) >= 3.2) {
        list.push([x, 0, 12.0 + ((Math.abs(x * 5) % 4) * 0.6), 1.2 + ((Math.abs(x * 7) % 3) * 0.1)]);
        list.push([x + 1.2, 0, 16.5 + ((Math.abs(x * 3) % 3) * 0.7), 1.4]);
      }
    }
    // 4. Outer +X trees well behind cameras (x >= 10.8)
    for (let z = -16; z <= 12; z += 4.5) {
      list.push([11.2, 0, z, 1.25]);
    }
    return list;
  }, []);

  // Low jungle undergrowth bushes nestled between tree trunks
  const bushes: [number, number, number, number, string][] = useMemo(() => {
    const list: [number, number, number, number, string][] = [];
    const cols = ["#15803D", "#16A34A", "#166534", "#22C55E"];
    for (let z = -20; z <= 16; z += 2.6) {
      list.push([-4.4, 0.45, z + 0.8, 0.85, cols[Math.abs(z) % cols.length]]);
      list.push([-6.8, 0.55, z + 2.0, 1.05, cols[(Math.abs(z) + 1) % cols.length]]);
    }
    for (let x = -12; x <= 12; x += 3.2) {
      if (Math.abs(x) >= 2.8) {
        list.push([x, 0.5, -13.2, 0.95, cols[Math.abs(x) % cols.length]]);
      }
    }
    return list;
  }, []);

  return (
    <group>
      {/* Distant Jungle Hills */}
      {[-12, 0, 12].map((x, i) => (
        <mesh key={`hill-${i}`} position={[x, -1.0, -28]} scale={[1.8, 0.7, 1]}>
          <sphereGeometry args={[9, 18, 14]} />
          <meshToonMaterial color="#166534" gradientMap={gradientMap} />
        </mesh>
      ))}
      {/* Fluffy Clouds */}
      {[
        [-5, 8.5, -22],
        [4, 9.2, -24],
        [0, 10.0, -26],
      ].map(([x, y, z], i) => (
        <group key={`cloud-${i}`} position={[x, y, z]}>
          <mesh position={[0, 0, 0]} scale={[1.6, 0.9, 0.9]}>
            <sphereGeometry args={[1.1, 12, 12]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
          <mesh position={[-1.1, -0.15, 0]}>
            <sphereGeometry args={[0.8, 12, 12]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
          <mesh position={[1.1, -0.15, 0]}>
            <sphereGeometry args={[0.85, 12, 12]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
        </group>
      ))}
      {/* Undergrowth Bushes */}
      {bushes.map(([bx, by, bz, br, bcol], bIdx) => (
        <group key={`bush-${bIdx}`} position={[bx, by, bz]}>
          <mesh scale={[1.2, 0.75, 1.1]} castShadow>
            <sphereGeometry args={[br, 12, 12]} />
            <meshToonMaterial color={bcol} gradientMap={gradientMap} />
          </mesh>
          <mesh scale={[1.24, 0.78, 1.14]}>
            <sphereGeometry args={[br, 12, 12]} />
            <meshBasicMaterial color="#0F172A" side={THREE.BackSide} />
          </mesh>
        </group>
      ))}
      {/* Layered Tropical Trees */}
      {trees.map(([x, y, z, s], idx) => (
        <group key={idx} position={[x, y, z]} scale={s}>
          <mesh position={[0, 1.4, 0]} castShadow>
            <cylinderGeometry args={[0.2, 0.34, 2.8, 10]} />
            <meshToonMaterial map={woodTex} color="#B45309" gradientMap={gradientMap} />
          </mesh>
          {[
            [0, 3.0, 0, 1.25, "#16A34A"],
            [-0.7, 2.7, 0.3, 0.85, "#22C55E"],
            [0.7, 2.75, -0.2, 0.85, "#15803D"],
          ].map(([cx, cy, cz, r, col], cIdx) => (
            <group key={cIdx} position={[cx as number, cy as number, cz as number]}>
              <mesh castShadow>
                <sphereGeometry args={[r as number, 12, 12]} />
                <meshToonMaterial color={col as string} gradientMap={gradientMap} />
              </mesh>
              <mesh scale={1.04}>
                <sphereGeometry args={[r as number, 12, 12]} />
                <meshBasicMaterial color="#0F172A" side={THREE.BackSide} />
              </mesh>
            </group>
          ))}
        </group>
      ))}
    </group>
  );
};
