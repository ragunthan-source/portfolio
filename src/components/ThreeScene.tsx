import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useIsMobile, useReducedMotionPref } from "@/hooks/useReducedMotionPref";

// Tests if a (lat, lon) coordinate corresponds to major Earth landmasses
function isLand(lat: number, lon: number): boolean {
  // North America
  if (lat >= 15 && lat <= 72 && lon >= -168 && lon <= -52) {
    if (lat > 50 && lon < -120) return false;
    return true;
  }
  // South America
  if (lat >= -56 && lat <= 15 && lon >= -84 && lon <= -34) return true;
  // Europe
  if (lat >= 35 && lat <= 72 && lon >= -12 && lon <= 45) return true;
  // Africa
  if (lat >= -35 && lat <= 37 && lon >= -18 && lon <= 51) return true;
  // Asia & India
  if (lat >= 5 && lat <= 75 && lon >= 45 && lon <= 145) return true;
  // Australia & Oceania
  if (lat >= -45 && lat <= -10 && lon >= 112 && lon <= 178) return true;
  // Greenland
  if (lat >= 60 && lat <= 83 && lon >= -72 && lon <= -12) return true;
  // Antarctica
  if (lat <= -64) return true;

  return false;
}

function latLonToVector3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function TechEarthGlobe() {
  const globeGroupRef = useRef<THREE.Group>(null);
  const landPointsRef = useRef<THREE.Points>(null);
  const { pointer } = useThree();

  // Generate Earth landmass particles & ocean grid points
  const [landPositions, landColors, oceanPositions] = useMemo(() => {
    const totalPoints = 9500;
    const landPos: number[] = [];
    const landCols: number[] = [];
    const oceanPos: number[] = [];

    const radius = 1.6;
    const colorCyan = new THREE.Color("#00f0ff");
    const colorBlue = new THREE.Color("#3b82f6");
    const colorRoyal = new THREE.Color("#1d4ed8");

    for (let i = 0; i < totalPoints; i++) {
      const phi = Math.acos(-1 + (2 * i) / totalPoints);
      const theta = Math.sqrt(totalPoints * Math.PI) * phi;

      const lat = 90 - (phi * 180) / Math.PI;
      const lon = (((theta * 180) / Math.PI) % 360) - 180;

      const isContinental = isLand(lat, lon);

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      if (isContinental) {
        const rJitter = radius + (Math.random() * 0.04 - 0.01);
        landPos.push(
          rJitter * Math.sin(phi) * Math.cos(theta),
          rJitter * Math.sin(phi) * Math.sin(theta),
          rJitter * Math.cos(phi)
        );

        const col = colorCyan
          .clone()
          .lerp(Math.random() > 0.4 ? colorBlue : colorRoyal, Math.random() * 0.6);
        landCols.push(col.r, col.g, col.b);
      } else if (i % 3 === 0) {
        oceanPos.push(x, y, z);
      }
    }

    return [
      new Float32Array(landPos),
      new Float32Array(landCols),
      new Float32Array(oceanPos),
    ];
  }, []);

  // 3D Global Data Connection Arcs
  const connectionArcs = useMemo(() => {
    const hubs = [
      { lat: 20.59, lon: 78.96 }, // India
      { lat: 37.77, lon: -122.41 }, // USA West
      { lat: 51.5, lon: -0.12 }, // Europe
      { lat: 35.67, lon: 139.65 }, // Japan
      { lat: -33.86, lon: 151.2 }, // Australia
    ];

    const curves: THREE.Vector3[][] = [];
    const radius = 1.6;

    for (let i = 0; i < hubs.length; i++) {
      const h1 = hubs[i];
      const h2 = hubs[(i + 1) % hubs.length];
      if (!h1 || !h2) continue;

      const p1 = latLonToVector3(h1.lat, h1.lon, radius);
      const p2 = latLonToVector3(h2.lat, h2.lon, radius);

      const mid = p1.clone().add(p2).multiplyScalar(0.5);
      const dist = p1.distanceTo(p2);
      mid.normalize().multiplyScalar(radius + dist * 0.35);

      const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2);
      curves.push(curve.getPoints(32));
    }

    return curves;
  }, []);

  useFrame((state, delta) => {
    const g = globeGroupRef.current;
    const t = state.clock.elapsedTime;

    if (g) {
      g.rotation.y += delta * 0.2;
      g.rotation.x = Math.sin(t * 0.3) * 0.08 + (pointer.y * 0.35 - g.rotation.x) * 0.05;
      g.rotation.z = (pointer.x * 0.3 - g.rotation.z) * 0.05;
    }
  });

  return (
    <group ref={globeGroupRef}>
      <ambientLight intensity={0.9} />
      <pointLight position={[5, 5, 5]} intensity={3} color="#00f0ff" />
      <pointLight position={[-5, -5, -5]} intensity={2} color="#1d4ed8" />

      {/* Earth Continental Tech Node Particles */}
      <points ref={landPointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[landPositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[landColors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.038}
          vertexColors
          transparent
          opacity={0.95}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Ocean Grid Particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[oceanPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.018}
          color="#1e40af"
          transparent
          opacity={0.35}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Holographic Wireframe Grid Sphere */}
      <mesh>
        <sphereGeometry args={[1.58, 28, 28]} />
        <meshBasicMaterial
          color="#2563eb"
          wireframe
          transparent
          opacity={0.18}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Outer Atmosphere Glow Shell */}
      <mesh>
        <sphereGeometry args={[1.65, 32, 32]} />
        <meshBasicMaterial
          color="#00f0ff"
          transparent
          opacity={0.06}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Orbiting Satellite Tech Ring */}
      <group rotation={[0.4, 0.8, 0.2]}>
        <mesh>
          <ringGeometry args={[1.88, 1.91, 64]} />
          <meshBasicMaterial
            color="#00f0ff"
            wireframe
            transparent
            opacity={0.25}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* Global Connection Arcs */}
      <group>
        {connectionArcs.map((pts, idx) => (
          <line key={idx}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                args={[new Float32Array(pts.flatMap((p) => [p.x, p.y, p.z])), 3]}
              />
            </bufferGeometry>
            <lineBasicMaterial color="#00f0ff" transparent opacity={0.6} />
          </line>
        ))}
      </group>
    </group>
  );
}

export default function ThreeScene() {
  const isMobile = useIsMobile();
  const reduced = useReducedMotionPref();

  if (reduced) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <div className="size-64 rounded-full border border-blue-500/30 bg-blue-950/20" aria-hidden />
      </div>
    );
  }

  return (
    <Canvas
      className="!absolute inset-0"
      dpr={isMobile ? [1, 1.3] : [1, 2]}
      camera={{ position: [0, 0, 4.8], fov: 45 }}
      gl={{ antialias: !isMobile, powerPreference: "high-performance" }}
    >
      <Suspense fallback={null}>
        <TechEarthGlobe />
      </Suspense>
    </Canvas>
  );
}
