import {
  Component,
  type ReactNode,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { Activity, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { useIsMobile, useReducedMotionPref } from "@/hooks/useReducedMotionPref";
import CloudInfraFallback from "./CloudInfraFallback";
import { createGlowParticleTexture } from "./cloudInfraTextures";

// ---------------------------------------------------------------------------
// WebGL Capability Check & Error Boundary
// ---------------------------------------------------------------------------

function isWebGLAvailable(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl")),
    );
  } catch {
    return false;
  }
}

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  override state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  override render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

// ---------------------------------------------------------------------------
// Interactive Zone Metadata & Camera Focus Presets
// ---------------------------------------------------------------------------

type ZoneId = "cloud" | "eks" | "vpn" | "direct" | "onprem";

interface ZonePreset {
  id: ZoneId;
  shortLabel: string;
  label: string;
  detail: string;
  cameraPos: [number, number, number];
  target: [number, number, number];
}

const ZONE_PRESETS: Record<ZoneId, ZonePreset> = {
  cloud: {
    id: "cloud",
    shortLabel: "Public Cloud",
    label: "Public Cloud",
    detail: "Elastic cloud ingress, containerized workloads & auto-scaling",
    cameraPos: [-0.85, 2.05, 3.1],
    target: [-1.15, 0.45, -0.05],
  },
  eks: {
    id: "eks",
    shortLabel: "AWS EKS",
    label: "AWS EKS & Compute",
    detail: "Kubernetes pod mesh, compute nodes & Azure SQL replication",
    cameraPos: [-0.75, 1.8, 3.15],
    target: [-1.1, -0.05, 0.2],
  },
  vpn: {
    id: "vpn",
    shortLabel: "VPN Tunnel",
    label: "VPN Gateway",
    detail: "Encrypted IPsec IKEv2 tunnel · 4.2ms ping · AES-256-GCM",
    cameraPos: [0.15, 1.7, 3.05],
    target: [0.05, 0.08, -0.18],
  },
  direct: {
    id: "direct",
    shortLabel: "Direct Connect",
    label: "Direct Connect",
    detail: "Dedicated 10 Gbps hybrid optical fiber · BGP routing active",
    cameraPos: [0.1, 1.65, 3.35],
    target: [0.0, -0.18, 0.9],
  },
  onprem: {
    id: "onprem",
    shortLabel: "On-Prem DC",
    label: "On-Prem Data Center",
    detail: "High-density server racks, Oracle RAC & hardware firewall",
    cameraPos: [1.25, 1.9, 3.2],
    target: [1.18, 0.1, 0.08],
  },
};

const OVERVIEW_CAM: [number, number, number] = [0.22, 2.25, 4.45];
const OVERVIEW_TARGET: [number, number, number] = [0, 0.08, 0.05];

// ---------------------------------------------------------------------------
// Helpers for Isometric Platform Outlines & Crisp High-DPI Labels
// ---------------------------------------------------------------------------

function FloatingLabel({
  text,
  position,
  scale = 0.85,
  color = "#e2e8f0",
}: {
  text: string;
  position: [number, number, number];
  scale?: number;
  color?: string;
}) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 192;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = "600 54px Inter, system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.shadowColor = "rgba(0, 240, 255, 0.78)";
      ctx.shadowBlur = 16;
      ctx.fillStyle = color;
      ctx.fillText(text, canvas.width / 2, canvas.height / 2);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    return tex;
  }, [text, color]);

  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <sprite position={position} scale={[scale * 1.75, scale * 0.33, 1]}>
      <spriteMaterial map={texture} transparent depthWrite={false} opacity={0.98} />
    </sprite>
  );
}

function makeRectOutline(w: number, d: number, y: number, color: string, opacity = 0.7) {
  const hw = w / 2;
  const hd = d / 2;
  const c = 0.18;
  const pts = [
    new THREE.Vector3(-hw + c, y, -hd),
    new THREE.Vector3(hw - c, y, -hd),
    new THREE.Vector3(hw, y, -hd + c),
    new THREE.Vector3(hw, y, hd - c),
    new THREE.Vector3(hw - c, y, hd),
    new THREE.Vector3(-hw + c, y, hd),
    new THREE.Vector3(-hw, y, hd - c),
    new THREE.Vector3(-hw, y, -hd + c),
    new THREE.Vector3(-hw + c, y, -hd),
  ];
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity });
  return new THREE.Line(geo, mat);
}

// ---------------------------------------------------------------------------
// 3D Particle Cloud + Micro Workload Cubes (Top-Left)
// ---------------------------------------------------------------------------

function ParticleCloud({
  isMobile,
  highlighted,
  onHover,
  onSelect,
}: {
  isMobile: boolean;
  highlighted: boolean;
  onHover: (z: ZoneId | null) => void;
  onSelect: (z: ZoneId) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const count = isMobile ? 950 : 1850;

  const glowTex = useMemo(() => createGlowParticleTexture(), []);
  useEffect(() => () => glowTex.dispose(), [glowTex]);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const lobes = [
      { cx: 0, cy: 0.08, cz: 0, rx: 0.58, ry: 0.38, rz: 0.35 },
      { cx: -0.48, cy: -0.05, cz: 0.04, rx: 0.37, ry: 0.26, rz: 0.26 },
      { cx: 0.48, cy: -0.04, cz: -0.02, rx: 0.39, ry: 0.27, rz: 0.27 },
      { cx: -0.18, cy: 0.26, cz: -0.04, rx: 0.35, ry: 0.28, rz: 0.24 },
      { cx: 0.25, cy: 0.22, cz: 0.05, rx: 0.31, ry: 0.24, rz: 0.22 },
    ];

    const cCyan = new THREE.Color("#22d3ee");
    const cBright = new THREE.Color("#a5f3fc");
    const cBlue = new THREE.Color("#38bdf8");

    for (let i = 0; i < count; i++) {
      const lobe = lobes[i % lobes.length]!;
      const u = Math.random() * Math.PI * 2;
      const v = Math.acos(2 * Math.random() - 1);
      const r = 0.78 + Math.random() * 0.22;

      const x = lobe.cx + r * lobe.rx * Math.sin(v) * Math.cos(u);
      const y = lobe.cy + r * lobe.ry * Math.cos(v);
      const z = lobe.cz + r * lobe.rz * Math.sin(v) * Math.sin(u);

      pos[i * 3] = x;
      pos[i * 3 + 1] = Math.max(-0.22, y);
      pos[i * 3 + 2] = z;

      const mixed = (i % 3 === 0 ? cBright : cCyan).clone().lerp(cBlue, Math.random() * 0.3);
      col[i * 3] = mixed.r;
      col[i * 3 + 1] = mixed.g;
      col[i * 3 + 2] = mixed.b;
    }

    return { positions: pos, colors: col };
  }, [count]);

  const beamLines = useMemo(() => {
    const offsets: [number, number][] = [
      [-0.36, -0.04],
      [-0.08, 0.08],
      [0.2, -0.04],
      [0.38, 0.06],
    ];
    return offsets.map(([ox, oz]) => {
      const pts = [new THREE.Vector3(ox, -0.18, oz), new THREE.Vector3(ox, -0.96, oz)];
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color: "#00f0ff",
        transparent: true,
        opacity: 0.72,
      });
      return new THREE.Line(geo, mat);
    });
  }, []);

  useEffect(() => {
    return () => {
      beamLines.forEach((l) => {
        l.geometry.dispose();
        (l.material as THREE.Material).dispose();
      });
    };
  }, [beamLines]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.position.y = 0.98 + Math.sin(t * 1.15) * 0.04;
    }
  });

  return (
    <group
      ref={groupRef}
      position={[-1.36, 0.98, -0.15]}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover("cloud");
      }}
      onPointerOut={() => onHover(null)}
      onClick={(e) => {
        e.stopPropagation();
        onSelect("cloud");
      }}
    >
      <mesh visible={false}>
        <boxGeometry args={[1.65, 0.78, 0.8]} />
        <meshBasicMaterial />
      </mesh>

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={highlighted ? 0.14 : 0.12}
          map={glowTex}
          vertexColors
          transparent
          opacity={1}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Micro container cubes along front-right underside of the cloud */}
      {[
        [-0.24, -0.18, 0.24],
        [0.02, -0.14, 0.28],
        [0.28, -0.1, 0.22],
      ].map(([cx, cy, cz], idx) => (
        <group key={idx} position={[cx!, cy!, cz!]}>
          <mesh>
            <boxGeometry args={[0.13, 0.13, 0.13]} />
            <meshStandardMaterial
              color="#041c38"
              emissive="#00f0ff"
              emissiveIntensity={0.45}
              transparent
              opacity={0.55}
            />
          </mesh>
          <mesh>
            <boxGeometry args={[0.135, 0.135, 0.135]} />
            <meshBasicMaterial color="#67e8f9" wireframe transparent opacity={0.9} />
          </mesh>
        </group>
      ))}

      {beamLines.map((lineObj, i) => (
        <primitive key={i} object={lineObj} />
      ))}
    </group>
  );
}

// ---------------------------------------------------------------------------
// Public Cloud Isometric 3x3 Compute / EKS Grid & Azure SQL (Left)
// ---------------------------------------------------------------------------

const GRID_CUBES: { pos: [number, number, number]; h: number; isPrimary?: boolean }[] = [
  { pos: [-1.72, -0.04, -0.22], h: 0.22 },
  { pos: [-1.32, -0.04, -0.22], h: 0.24 },
  { pos: [-0.92, -0.04, -0.22], h: 0.24 },

  { pos: [-1.72, -0.04, 0.18], h: 0.24 },
  { pos: [-1.32, 0.03, 0.18], h: 0.38, isPrimary: true },
  { pos: [-0.92, -0.02, 0.18], h: 0.28 },

  { pos: [-1.72, -0.05, 0.58], h: 0.22 },
  { pos: [-1.32, -0.04, 0.58], h: 0.24 },
  { pos: [-0.92, -0.04, 0.58], h: 0.22 },
];

function PublicCloudPlatform({
  highlighted,
  onHover,
  onSelect,
}: {
  highlighted: boolean;
  onHover: (z: ZoneId | null) => void;
  onSelect: (z: ZoneId) => void;
}) {
  const eksRingRef = useRef<THREE.Mesh>(null);

  const outerBorder = useMemo(() => makeRectOutline(1.82, 1.6, -0.21, "#00f0ff", 0.78), []);
  const innerBorder = useMemo(() => makeRectOutline(1.58, 1.36, -0.205, "#2563eb", 0.48), []);

  const meshTraces = useMemo(() => {
    const lines: THREE.Line[] = [];
    const xs = [-1.72, -1.32, -0.92];
    const zs = [-0.22, 0.18, 0.58];

    const addTrace = (pts: THREE.Vector3[]) => {
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color: "#00f0ff",
        transparent: true,
        opacity: 0.62,
      });
      lines.push(new THREE.Line(geo, mat));
    };

    zs.forEach((z) =>
      addTrace([new THREE.Vector3(xs[0]!, -0.19, z), new THREE.Vector3(xs[2]!, -0.19, z)]),
    );
    xs.forEach((x) =>
      addTrace([new THREE.Vector3(x, -0.19, zs[0]!), new THREE.Vector3(x, -0.19, zs[2]!)]),
    );
    return lines;
  }, []);

  useEffect(() => {
    return () => {
      outerBorder.geometry.dispose();
      (outerBorder.material as THREE.Material).dispose();
      innerBorder.geometry.dispose();
      (innerBorder.material as THREE.Material).dispose();
      meshTraces.forEach((l) => {
        l.geometry.dispose();
        (l.material as THREE.Material).dispose();
      });
    };
  }, [outerBorder, innerBorder, meshTraces]);

  useFrame((_, delta) => {
    if (eksRingRef.current) {
      eksRingRef.current.rotation.z += delta * 0.5;
    }
  });

  return (
    <group
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover("eks");
      }}
      onPointerOut={() => onHover(null)}
      onClick={(e) => {
        e.stopPropagation();
        onSelect("eks");
      }}
    >
      <mesh position={[-1.32, -0.23, 0.18]}>
        <boxGeometry args={[1.8, 0.035, 1.58]} />
        <meshStandardMaterial
          color="#030a1c"
          roughness={0.5}
          metalness={0.7}
          transparent
          opacity={0.78}
        />
      </mesh>
      <group position={[-1.32, 0, 0.18]}>
        <primitive object={outerBorder} />
        <primitive object={innerBorder} />
      </group>

      {meshTraces.map((l, i) => (
        <primitive key={i} object={l} />
      ))}

      {GRID_CUBES.map((cube, idx) => (
        <group key={idx} position={cube.pos}>
          <mesh>
            <boxGeometry args={[0.23, cube.h, 0.23]} />
            <meshStandardMaterial
              color="#041530"
              emissive={highlighted ? "#00f0ff" : "#0ea5e9"}
              emissiveIntensity={highlighted ? 0.85 : cube.isPrimary ? 0.52 : 0.28}
              transparent
              opacity={0.48}
              roughness={0.25}
              metalness={0.7}
            />
          </mesh>
          <mesh>
            <boxGeometry args={[0.236, cube.h + 0.006, 0.236]} />
            <meshBasicMaterial
              color={highlighted || cube.isPrimary ? "#00f0ff" : "#38bdf8"}
              wireframe
              transparent
              opacity={highlighted ? 1 : 0.85}
            />
          </mesh>
        </group>
      ))}

      {/* Stacked Azure SQL Database Plates at front-right of compute grid */}
      {[0, 0.075, 0.15].map((dy, i) => (
        <mesh key={i} position={[-0.78, -0.14 + dy, 0.42]}>
          <boxGeometry args={[0.22, 0.045, 0.22]} />
          <meshStandardMaterial
            color="#052142"
            emissive="#00f0ff"
            emissiveIntensity={highlighted ? 0.8 : 0.4}
            transparent
            opacity={0.75}
          />
        </mesh>
      ))}

      {/* AWS EKS Cluster Orbital Hex Ring */}
      <group position={[-0.62, 0.46, -0.3]}>
        <mesh ref={eksRingRef} rotation={[Math.PI / 2.2, 0.2, 0]}>
          <ringGeometry args={[0.15, 0.195, 6]} />
          <meshBasicMaterial color="#00f0ff" transparent opacity={0.95} side={THREE.DoubleSide} />
        </mesh>
        <mesh>
          <octahedronGeometry args={[0.075, 0]} />
          <meshBasicMaterial color="#67e8f9" wireframe />
        </mesh>
      </group>
    </group>
  );
}

// ---------------------------------------------------------------------------
// On-Prem Data Center Platform + Holographic Wireframe Server Towers (Right)
// ---------------------------------------------------------------------------

const ONPREM_TOWERS: { pos: [number, number, number]; w: number; h: number; d: number }[] = [
  { pos: [1.05, 0.18, -0.28], w: 0.26, h: 0.76, d: 0.26 },
  { pos: [1.4, 0.25, -0.4], w: 0.28, h: 0.9, d: 0.28 },
  { pos: [1.72, 0.16, -0.18], w: 0.26, h: 0.72, d: 0.26 },
  { pos: [1.66, 0.23, 0.34], w: 0.34, h: 0.88, d: 0.34 },
];

function OnPremDataCenter({
  highlighted,
  pulseRef,
  onHover,
  onSelect,
}: {
  highlighted: boolean;
  pulseRef: React.MutableRefObject<number>;
  onHover: (z: ZoneId | null) => void;
  onSelect: (z: ZoneId) => void;
}) {
  const towerMatsRef = useRef<(THREE.MeshStandardMaterial | null)[]>([]);

  const outerBorder = useMemo(() => makeRectOutline(1.68, 1.54, -0.21, "#00f0ff", 0.72), []);
  const innerBorder = useMemo(() => makeRectOutline(1.46, 1.32, -0.205, "#2563eb", 0.45), []);

  useEffect(() => {
    return () => {
      outerBorder.geometry.dispose();
      (outerBorder.material as THREE.Material).dispose();
      innerBorder.geometry.dispose();
      (innerBorder.material as THREE.Material).dispose();
    };
  }, [outerBorder, innerBorder]);

  useFrame((_, delta) => {
    if (pulseRef.current > 0) {
      pulseRef.current = Math.max(0, pulseRef.current - delta * 1.8);
    }
    const boost = highlighted ? 0.65 : 0;
    const p = pulseRef.current * 0.9 + boost;

    towerMatsRef.current.forEach((mat) => {
      if (mat) {
        mat.emissiveIntensity = 0.3 + p;
      }
    });
  });

  return (
    <group
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover("onprem");
      }}
      onPointerOut={() => onHover(null)}
      onClick={(e) => {
        e.stopPropagation();
        onSelect("onprem");
      }}
    >
      <mesh position={[1.36, -0.23, 0.08]}>
        <boxGeometry args={[1.66, 0.035, 1.52]} />
        <meshStandardMaterial
          color="#030a1c"
          roughness={0.5}
          metalness={0.7}
          transparent
          opacity={0.78}
        />
      </mesh>
      <group position={[1.36, 0, 0.08]}>
        <primitive object={outerBorder} />
        <primitive object={innerBorder} />
      </group>

      {/* Holographic Wireframe Server Rack Towers */}
      {ONPREM_TOWERS.map((t, idx) => (
        <group key={idx} position={t.pos}>
          <mesh>
            <boxGeometry args={[t.w, t.h, t.d]} />
            <meshStandardMaterial
              ref={(el) => {
                towerMatsRef.current[idx] = el;
              }}
              color="#031229"
              emissive="#00f0ff"
              emissiveIntensity={0.3}
              transparent
              opacity={0.34}
              roughness={0.25}
              metalness={0.75}
            />
          </mesh>
          <mesh>
            <boxGeometry args={[t.w + 0.008, t.h + 0.008, t.d + 0.008]} />
            <meshBasicMaterial
              color={highlighted ? "#00f0ff" : "#38bdf8"}
              wireframe
              transparent
              opacity={0.92}
            />
          </mesh>
          {[-0.28, -0.09, 0.1, 0.29].map((ly, bIdx) => (
            <mesh key={bIdx} position={[0, ly * t.h, t.d / 2 + 0.005]}>
              <boxGeometry args={[t.w * 0.72, 0.018, 0.008]} />
              <meshBasicMaterial color="#00f0ff" />
            </mesh>
          ))}
        </group>
      ))}

      {/* Oracle RAC Node */}
      <group position={[0.92, -0.02, 0.2]}>
        <mesh>
          <boxGeometry args={[0.26, 0.34, 0.26]} />
          <meshStandardMaterial
            color="#041530"
            emissive="#0ea5e9"
            emissiveIntensity={0.42}
            transparent
            opacity={0.44}
          />
        </mesh>
        <mesh>
          <boxGeometry args={[0.268, 0.348, 0.268]} />
          <meshBasicMaterial color="#00f0ff" wireframe transparent opacity={0.9} />
        </mesh>
      </group>

      {/* Firewall Wall + Local SQL Cylinder Props (Front-Right) */}
      <group position={[1.28, -0.1, 0.62]}>
        <mesh>
          <boxGeometry args={[0.3, 0.2, 0.05]} />
          <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.75} />
        </mesh>
        <mesh position={[-0.26, -0.02, 0.04]}>
          <cylinderGeometry args={[0.075, 0.075, 0.16, 12]} />
          <meshBasicMaterial color="#00f0ff" wireframe transparent opacity={0.75} />
        </mesh>
      </group>
    </group>
  );
}

// ---------------------------------------------------------------------------
// VPN Gateway Tunnel, Ping Rings, Direct Connect & Data Packets
// ---------------------------------------------------------------------------

function HybridConnectivity({
  hoveredZone,
  selectedZone,
  pulseRef,
  burstRef,
  onHover,
  onSelect,
}: {
  hoveredZone: ZoneId | null;
  selectedZone: ZoneId | null;
  pulseRef: React.MutableRefObject<number>;
  burstRef: React.MutableRefObject<number>;
  onHover: (z: ZoneId | null) => void;
  onSelect: (z: ZoneId) => void;
}) {
  const pingRing1Ref = useRef<THREE.Mesh>(null);
  const pingRing2Ref = useRef<THREE.Mesh>(null);
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const tempPos = useMemo(() => new THREE.Vector3(), []);

  const directLine = useMemo(() => {
    const pts = [
      new THREE.Vector3(-0.88, -0.19, 0.88),
      new THREE.Vector3(-0.42, -0.19, 1.18),
      new THREE.Vector3(0.45, -0.19, 1.18),
      new THREE.Vector3(0.92, -0.19, 0.76),
    ];
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = new THREE.LineBasicMaterial({ color: "#00f0ff", transparent: true, opacity: 0.9 });
    return new THREE.Line(geo, mat);
  }, []);

  useEffect(() => {
    return () => {
      directLine.geometry.dispose();
      (directLine.material as THREE.Material).dispose();
    };
  }, [directLine]);

  const routes = useMemo(() => {
    const vpnForward = new THREE.LineCurve3(
      new THREE.Vector3(-0.42, 0.05, -0.22),
      new THREE.Vector3(0.68, 0.05, -0.22),
    );
    const vpnReverse = new THREE.LineCurve3(
      new THREE.Vector3(0.68, 0.05, -0.22),
      new THREE.Vector3(-0.42, 0.05, -0.22),
    );

    const directForward = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.88, -0.19, 0.88),
      new THREE.Vector3(-0.42, -0.19, 1.18),
      new THREE.Vector3(0.45, -0.19, 1.18),
      new THREE.Vector3(0.92, -0.19, 0.76),
    ]);
    const directReverse = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.92, -0.19, 0.76),
      new THREE.Vector3(0.45, -0.19, 1.18),
      new THREE.Vector3(-0.42, -0.19, 1.18),
      new THREE.Vector3(-0.88, -0.19, 0.88),
    ]);

    const cloudDrop = new THREE.LineCurve3(
      new THREE.Vector3(-1.36, 0.78, -0.15),
      new THREE.Vector3(-1.36, 0.06, 0.18),
    );

    return [
      { curve: vpnForward, speed: 0.58, offset: 0.0, hitsOnPrem: true },
      { curve: vpnForward, speed: 0.58, offset: 0.5, hitsOnPrem: true },
      { curve: vpnReverse, speed: 0.5, offset: 0.25, hitsOnPrem: false },
      { curve: directForward, speed: 0.44, offset: 0.1, hitsOnPrem: true },
      { curve: directForward, speed: 0.44, offset: 0.6, hitsOnPrem: true },
      { curve: directReverse, speed: 0.4, offset: 0.35, hitsOnPrem: false },
      { curve: cloudDrop, speed: 0.68, offset: 0.0, hitsOnPrem: false },
      { curve: cloudDrop, speed: 0.68, offset: 0.5, hitsOnPrem: false },
    ];
  }, []);

  const prevProgress = useRef<Float32Array>(new Float32Array(routes.length));

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const isBurst = t - burstRef.current < 1.6;
    const speedMult = isBurst ? 2.2 : 1.0;

    [pingRing1Ref.current, pingRing2Ref.current].forEach((ring, idx) => {
      if (!ring) return;
      const phase = (t * (isBurst ? 1.6 : 0.85) + idx * 0.5) % 1;
      const s = 0.45 + phase * 1.6;
      ring.scale.setScalar(s);
      const mat = ring.material as THREE.MeshBasicMaterial;
      mat.opacity =
        (1 - phase) * (hoveredZone === "vpn" || selectedZone === "vpn" || isBurst ? 0.98 : 0.68);
    });

    const mesh = instancedRef.current;
    if (!mesh) return;

    for (let i = 0; i < routes.length; i++) {
      const r = routes[i]!;
      const p = (t * r.speed * speedMult + r.offset) % 1;
      if (r.hitsOnPrem && p < prevProgress.current[i]!) {
        pulseRef.current = 1.0;
      }
      prevProgress.current[i] = p;

      r.curve.getPoint(p, tempPos);
      dummy.position.copy(tempPos);
      dummy.scale.setScalar(isBurst ? 1.4 : 1.0);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  const vpnActive = hoveredZone === "vpn" || selectedZone === "vpn";
  const directActive = hoveredZone === "direct" || selectedZone === "direct";

  return (
    <group>
      {/* VPN Gateway Node */}
      <group
        position={[-0.42, 0.06, -0.22]}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover("vpn");
        }}
        onPointerOut={() => onHover(null)}
        onClick={(e) => {
          e.stopPropagation();
          onSelect("vpn");
        }}
      >
        <mesh>
          <boxGeometry args={[0.19, 0.38, 0.19]} />
          <meshStandardMaterial
            color="#041530"
            emissive="#00f0ff"
            emissiveIntensity={vpnActive ? 1.3 : 0.6}
            transparent
            opacity={0.72}
          />
        </mesh>
        <mesh>
          <boxGeometry args={[0.196, 0.386, 0.196]} />
          <meshBasicMaterial color="#00f0ff" wireframe transparent opacity={0.95} />
        </mesh>
      </group>

      {/* Luminous VPN Energy Tunnel */}
      <group
        position={[0.13, 0.05, -0.22]}
        rotation={[0, 0, Math.PI / 2]}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover("vpn");
        }}
        onPointerOut={() => onHover(null)}
        onClick={(e) => {
          e.stopPropagation();
          onSelect("vpn");
        }}
      >
        <mesh>
          <cylinderGeometry args={[0.115, 0.115, 1.12, 24, 1, true]} />
          <meshBasicMaterial
            color={vpnActive ? "#00f0ff" : "#38bdf8"}
            transparent
            opacity={vpnActive ? 0.5 : 0.34}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
        <mesh>
          <cylinderGeometry args={[0.034, 0.034, 1.12, 12]} />
          <meshBasicMaterial
            color="#00f0ff"
            transparent
            opacity={0.92}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>

      {/* Ping Wave Rings above VPN Tunnel */}
      <group position={[0.14, 0.3, -0.22]}>
        <mesh ref={pingRing1Ref} rotation={[-Math.PI / 2.3, 0, 0]}>
          <ringGeometry args={[0.12, 0.15, 24]} />
          <meshBasicMaterial
            color="#00f0ff"
            transparent
            opacity={0.75}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
        <mesh ref={pingRing2Ref} rotation={[-Math.PI / 2.3, 0, 0]}>
          <ringGeometry args={[0.12, 0.15, 24]} />
          <meshBasicMaterial
            color="#38bdf8"
            transparent
            opacity={0.55}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>

      {/* Direct Connect Fiber Line */}
      <group
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover("direct");
        }}
        onPointerOut={() => onHover(null)}
        onClick={(e) => {
          e.stopPropagation();
          onSelect("direct");
        }}
      >
        <primitive object={directLine} />
        <mesh position={[0, -0.19, 1.15]} visible={false}>
          <boxGeometry args={[1.6, 0.25, 0.4]} />
          <meshBasicMaterial />
        </mesh>
        {directActive && (
          <mesh position={[0.02, -0.19, 1.18]}>
            <boxGeometry args={[0.9, 0.035, 0.035]} />
            <meshBasicMaterial color="#00f0ff" transparent opacity={0.95} />
          </mesh>
        )}
      </group>

      {/* Travelling Data Packets */}
      <instancedMesh ref={instancedRef} args={[undefined, undefined, routes.length]}>
        <sphereGeometry args={[0.044, 10, 10]} />
        <meshBasicMaterial color="#00f0ff" blending={THREE.AdditiveBlending} />
      </instancedMesh>
    </group>
  );
}

// ---------------------------------------------------------------------------
// Camera Focus Controller (Smooth Transitions + Zoom Controls)
// ---------------------------------------------------------------------------

function CameraController({
  controlsRef,
  selectedZone,
  zoomOffset,
  resetVersion,
  isMobile,
}: {
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
  selectedZone: ZoneId | null;
  zoomOffset: number;
  resetVersion: number;
  isMobile: boolean;
}) {
  const { camera } = useThree();
  const desiredPos = useMemo(() => new THREE.Vector3(), []);
  const desiredTarget = useMemo(() => new THREE.Vector3(), []);
  const prevPresetKey = useRef<string>("init");

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;

    const key = `${selectedZone ?? "overview"}-${zoomOffset}-${resetVersion}-${isMobile}`;
    const preset = selectedZone ? ZONE_PRESETS[selectedZone] : null;
    const baseCam = preset ? preset.cameraPos : OVERVIEW_CAM;
    const baseTarget = preset ? preset.target : OVERVIEW_TARGET;

    const mobilePullback = isMobile ? 1.18 : 1.0;
    const zoomScale = Math.max(0.68, Math.min(1.35, 1 + zoomOffset)) * mobilePullback;

    desiredTarget.set(baseTarget[0], baseTarget[1], baseTarget[2]);
    desiredPos.set(
      desiredTarget.x + (baseCam[0] - desiredTarget.x) * zoomScale,
      desiredTarget.y + (baseCam[1] - desiredTarget.y) * zoomScale,
      desiredTarget.z + (baseCam[2] - desiredTarget.z) * zoomScale,
    );

    // Smoothly glide whenever user selects a zone or clicks zoom/reset,
    // while allowing free manual orbit drag between selections.
    if (prevPresetKey.current !== key) {
      const step = Math.min(1, delta * 5.2);
      camera.position.lerp(desiredPos, step);
      controls.target.lerp(desiredTarget, step);
      controls.update();

      if (camera.position.distanceTo(desiredPos) < 0.03) {
        prevPresetKey.current = key;
      }
    }
  });

  return null;
}

// ---------------------------------------------------------------------------
// Complete Hybrid Cloud Architecture Scene (True 3/4 Isometric Orientation)
// ---------------------------------------------------------------------------

function HybridCloudArchitecture({
  isMobile,
  hoveredZone,
  selectedZone,
  onHover,
  onSelect,
  burstRef,
  controlsRef,
  zoomOffset,
  resetVersion,
}: {
  isMobile: boolean;
  hoveredZone: ZoneId | null;
  selectedZone: ZoneId | null;
  onHover: (z: ZoneId | null) => void;
  onSelect: (z: ZoneId) => void;
  burstRef: React.MutableRefObject<number>;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
  zoomOffset: number;
  resetVersion: number;
}) {
  const pulseRef = useRef<number>(0);

  return (
    <group scale={isMobile ? 0.9 : 1.0} position={[0, -0.06, 0]} rotation={[0, -Math.PI / 6.5, 0]}>
      <ambientLight intensity={0.8} />
      <pointLight position={[-2.5, 3, 3]} intensity={2.5} color="#00f0ff" />
      <pointLight position={[2.5, 2, -2]} intensity={2.1} color="#2563eb" />

      <ParticleCloud
        isMobile={isMobile}
        highlighted={hoveredZone === "cloud" || selectedZone === "cloud"}
        onHover={onHover}
        onSelect={onSelect}
      />

      <PublicCloudPlatform
        highlighted={hoveredZone === "eks" || selectedZone === "eks"}
        onHover={onHover}
        onSelect={onSelect}
      />

      <OnPremDataCenter
        highlighted={hoveredZone === "onprem" || selectedZone === "onprem"}
        pulseRef={pulseRef}
        onHover={onHover}
        onSelect={onSelect}
      />

      <HybridConnectivity
        hoveredZone={hoveredZone}
        selectedZone={selectedZone}
        pulseRef={pulseRef}
        burstRef={burstRef}
        onHover={onHover}
        onSelect={onSelect}
      />

      {/* Carefully spaced labels in open areas — zero overlap with cubes or packets */}
      <FloatingLabel
        text="Public Cloud"
        position={[-1.36, 1.66, -0.15]}
        scale={0.96}
        color="#f8fafc"
      />
      <FloatingLabel
        text="AWS EKS Cluster"
        position={[-0.56, 0.72, -0.34]}
        scale={0.68}
        color="#bae6fd"
      />
      <FloatingLabel
        text="Compute Node"
        position={[-1.65, -0.12, 1.16]}
        scale={0.68}
        color="#cbd5e1"
      />
      <FloatingLabel
        text="Azure SQL"
        position={[-0.48, -0.02, 0.56]}
        scale={0.64}
        color="#bae6fd"
      />
      <FloatingLabel
        text="VPN Gateway"
        position={[-0.42, 0.48, -0.22]}
        scale={0.68}
        color="#e0f2fe"
      />
      <FloatingLabel text="ping" position={[0.16, 0.54, -0.22]} scale={0.66} color="#00f0ff" />
      <FloatingLabel
        text="Direct Connect"
        position={[0.02, -0.24, 1.44]}
        scale={0.72}
        color="#7dd3fc"
      />
      <FloatingLabel
        text="On-Prem Data Center"
        position={[1.22, 1.28, -0.14]}
        scale={0.94}
        color="#f8fafc"
      />
      <FloatingLabel
        text="Oracle RAC"
        position={[0.88, -0.16, 0.54]}
        scale={0.66}
        color="#bae6fd"
      />

      <CameraController
        controlsRef={controlsRef}
        selectedZone={selectedZone}
        zoomOffset={zoomOffset}
        resetVersion={resetVersion}
        isMobile={isMobile}
      />

      <OrbitControls
        ref={controlsRef}
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.07}
        rotateSpeed={0.6}
        minPolarAngle={Math.PI / 5.5}
        maxPolarAngle={Math.PI / 2.15}
        minAzimuthAngle={-Math.PI * 0.75}
        maxAzimuthAngle={Math.PI * 0.75}
      />
    </group>
  );
}

// ---------------------------------------------------------------------------
// Main Exported Component
// ---------------------------------------------------------------------------

export default function ThreeScene() {
  const isMobile = useIsMobile();
  const reduced = useReducedMotionPref();
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const burstRef = useRef<number>(-10);

  const [isVisible, setIsVisible] = useState(true);
  const [isTabActive, setIsTabActive] = useState(true);
  const [webglSupported] = useState(() => isWebGLAvailable());
  const [hoveredZone, setHoveredZone] = useState<ZoneId | null>(null);
  const [selectedZone, setSelectedZone] = useState<ZoneId | null>(null);
  const [zoomOffset, setZoomOffset] = useState(0);
  const [resetVersion, setResetVersion] = useState(0);

  const pingTriggerCountRef = useRef(0);

  const triggerPing = useCallback((zone?: ZoneId) => {
    pingTriggerCountRef.current += 1;
    if (zone) {
      setSelectedZone(zone);
    }
  }, []);

  const resetView = useCallback(() => {
    setSelectedZone(null);
    setZoomOffset(0);
    setResetVersion((v) => v + 1);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibilityChange = () => {
      setIsTabActive(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  if (reduced || !webglSupported) {
    return <CloudInfraFallback />;
  }

  const shouldAnimate = isVisible && isTabActive;
  const activeInfo = hoveredZone
    ? ZONE_PRESETS[hoveredZone]
    : selectedZone
      ? ZONE_PRESETS[selectedZone]
      : null;

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full select-none ${hoveredZone ? "cursor-pointer" : "cursor-grab active:cursor-grabbing"}`}
    >
      <CanvasErrorBoundary fallback={<CloudInfraFallback />}>
        <Canvas
          className="!absolute inset-0"
          frameloop={shouldAnimate ? "always" : "never"}
          dpr={isMobile ? [1, 1.35] : [1, 1.85]}
          camera={{ position: OVERVIEW_CAM, fov: 38 }}
          gl={{
            antialias: !isMobile,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <Suspense fallback={null}>
            <BurstClockBridge triggerRef={pingTriggerCountRef} burstRef={burstRef} />
            <HybridCloudArchitecture
              isMobile={isMobile}
              hoveredZone={hoveredZone}
              selectedZone={selectedZone}
              onHover={setHoveredZone}
              onSelect={triggerPing}
              burstRef={burstRef}
              controlsRef={controlsRef}
              zoomOffset={zoomOffset}
              resetVersion={resetVersion}
            />
          </Suspense>
        </Canvas>
      </CanvasErrorBoundary>

      {/* Top-Right Compact View Controls (Zoom In, Zoom Out, Reset) */}
      <div className="absolute top-2 right-2 z-10 flex items-center gap-1 rounded-full border border-blue-500/20 bg-black/55 p-1 backdrop-blur-md">
        <button
          type="button"
          onClick={() => setZoomOffset((z) => Math.max(-0.28, Number((z - 0.14).toFixed(2))))}
          aria-label="Zoom in 3D view"
          className="rounded-full p-1.5 text-slate-300 transition-colors hover:bg-cyan-500/15 hover:text-cyan-300"
        >
          <ZoomIn className="size-3.5" />
        </button>
        <button
          type="button"
          onClick={() => setZoomOffset((z) => Math.min(0.28, Number((z + 0.14).toFixed(2))))}
          aria-label="Zoom out 3D view"
          className="rounded-full p-1.5 text-slate-300 transition-colors hover:bg-cyan-500/15 hover:text-cyan-300"
        >
          <ZoomOut className="size-3.5" />
        </button>
        <button
          type="button"
          onClick={resetView}
          aria-label="Reset 3D view"
          className="rounded-full p-1.5 text-slate-300 transition-colors hover:bg-cyan-500/15 hover:text-cyan-300"
        >
          <RotateCcw className="size-3.5" />
        </button>
      </div>

      {/* Bottom Interactive Architecture Bar */}
      <div className="pointer-events-none absolute right-2 bottom-1 left-2 z-10 flex flex-col items-center gap-2">
        {/* Live Telemetry Readout */}
        <div className="rounded-full border border-blue-500/25 bg-black/70 px-3.5 py-1 text-center backdrop-blur-md">
          {activeInfo ? (
            <p className="font-mono text-[11px] text-cyan-200">
              <span className="font-semibold text-cyan-400">{activeInfo.label}</span>
              <span className="mx-1.5 text-blue-400/60">·</span>
              <span className="text-slate-300">{activeInfo.detail}</span>
            </p>
          ) : (
            <p className="font-mono text-[10px] tracking-wide text-slate-400">
              Drag to orbit 3D · Select a zone or click any node to inspect &amp; ping
            </p>
          )}
        </div>

        {/* Interactive Zone Focus + Ping Controls */}
        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-1.5">
          <button
            type="button"
            onClick={resetView}
            className={`rounded-full border px-2.5 py-1 font-mono text-[10px] transition-all ${
              selectedZone === null
                ? "border-cyan-400/60 bg-cyan-500/15 text-cyan-200"
                : "border-blue-500/20 bg-black/60 text-slate-400 hover:border-cyan-400/40 hover:text-cyan-200"
            }`}
          >
            Overview
          </button>

          {(Object.values(ZONE_PRESETS) as ZonePreset[]).map((zone) => {
            const isSelected = selectedZone === zone.id;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => triggerPing(zone.id)}
                className={`rounded-full border px-2.5 py-1 font-mono text-[10px] transition-all ${
                  isSelected
                    ? "border-cyan-400/70 bg-cyan-500/20 text-cyan-200 shadow-[0_0_12px_rgba(0,240,255,0.2)]"
                    : "border-blue-500/20 bg-black/60 text-slate-400 hover:border-cyan-400/40 hover:text-cyan-200"
                }`}
              >
                {zone.shortLabel}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => triggerPing()}
            className="inline-flex items-center gap-1 rounded-full border border-cyan-400/50 bg-cyan-500/15 px-2.5 py-1 font-mono text-[10px] text-cyan-300 transition-all hover:bg-cyan-500/25"
          >
            <Activity className="size-3" />
            Ping
          </button>
        </div>
      </div>
    </div>
  );
}

function BurstClockBridge({
  triggerRef,
  burstRef,
}: {
  triggerRef: React.MutableRefObject<number>;
  burstRef: React.MutableRefObject<number>;
}) {
  const seenRef = useRef(0);
  useFrame((state) => {
    if (triggerRef.current !== seenRef.current) {
      seenRef.current = triggerRef.current;
      burstRef.current = state.clock.elapsedTime;
    }
  });
  return null;
}
