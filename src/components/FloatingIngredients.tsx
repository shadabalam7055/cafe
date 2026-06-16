"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

// Individual falling/floating luxury item (e.g. coffee bean or leaf)
function FloatingMesh({
  color,
  metalness,
  roughness,
  scale,
  position,
  speed,
  rotationSpeed,
}: {
  color: string;
  metalness: number;
  roughness: number;
  scale: [number, number, number];
  position: [number, number, number];
  speed: number;
  rotationSpeed: [number, number, number];
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const initialY = position[1];
  const [currentPos, setCurrentPos] = useState<[number, number, number]>(position);

  useFrame((state) => {
    if (!meshRef.current) return;

    // Slow rotation
    meshRef.current.rotation.x += rotationSpeed[0];
    meshRef.current.rotation.y += rotationSpeed[1];
    meshRef.current.rotation.z += rotationSpeed[2];

    // Floating upward movement
    meshRef.current.position.y += speed;

    // Reset when rising above viewport limits
    if (meshRef.current.position.y > 25) {
      meshRef.current.position.y = -25;
      meshRef.current.position.x = (Math.random() - 0.5) * 40;
    }
  });

  return (
    <mesh ref={meshRef} position={currentPos} castShadow receiveShadow>
      {/* Flattened sphere to resemble a luxury coffee bean */}
      <sphereGeometry args={[1, 32, 16]} />
      <meshPhysicalMaterial
        color={color}
        metalness={metalness}
        roughness={roughness}
        clearcoat={0.8}
        clearcoatRoughness={0.2}
      />
    </mesh>
  );
}

// Glowing golden dust particles
function DustParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const [particleCount] = useState(150);
  const positions = useRef<Float32Array>(new Float32Array(particleCount * 3));
  const speeds = useRef<Float32Array>(new Float32Array(particleCount));
  const waveFreqs = useRef<Float32Array>(new Float32Array(particleCount));

  useEffect(() => {
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions.current[i3] = (Math.random() - 0.5) * 50;     // X
      positions.current[i3 + 1] = (Math.random() - 0.5) * 45; // Y
      positions.current[i3 + 2] = (Math.random() - 0.5) * 35; // Z

      speeds.current[i] = 0.015 + Math.random() * 0.025;
      waveFreqs.current[i] = 0.5 + Math.random() * 1.5;
    }
  }, [particleCount]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.getElapsedTime();
    const pos = pointsRef.current.geometry.attributes.position.array as Float32Array;

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      // Upward floating
      pos[i3 + 1] += speeds.current[i];
      // Wave sway
      pos[i3] += Math.sin(time * waveFreqs.current[i]) * 0.005;

      // Wrap around limits
      if (pos[i3 + 1] > 22) {
        pos[i3 + 1] = -22;
        pos[i3] = (Math.random() - 0.5) * 50;
      }
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions.current, 3]}
        />
      </bufferGeometry>
      {/* Glowing amber circles */}
      <PointMaterial
        transparent
        color="#eecd91"
        size={0.6}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Scene Wrapper doing Mouse Parallax
function ParallaxScene() {
  const groupRef = useRef<THREE.Group>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame(() => {
    if (!groupRef.current) return;
    // Interpolate rotation for smooth lag effect
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      mouse.current.x * 0.08,
      0.03
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -mouse.current.y * 0.08,
      0.03
    );
  });

  return (
    <group ref={groupRef}>
      {/* Lightings */}
      <ambientLight intensity={0.2} />
      <directionalLight position={[10, 15, 5]} intensity={0.5} />
      <pointLight position={[-10, -10, -10]} intensity={0.3} color="#eecd91" />
      <spotLight
        position={[0, 20, 10]}
        angle={0.6}
        penumbra={1}
        intensity={0.8}
        color="#cfa86b"
      />

      {/* Floating ingredients (luxury coffee beans and amber leaves) */}
      {/* Premium Metallic Gold Bean */}
      <FloatingMesh
        color="#cfa86b"
        metalness={0.9}
        roughness={0.15}
        scale={[0.8, 1.2, 0.5]}
        position={[-12, 10, -5]}
        speed={0.012}
        rotationSpeed={[0.002, 0.003, 0.001]}
      />
      {/* Espresso Glossy Bean */}
      <FloatingMesh
        color="#2b1b17"
        metalness={0.2}
        roughness={0.2}
        scale={[0.6, 0.9, 0.4]}
        position={[14, -8, -12]}
        speed={0.015}
        rotationSpeed={[0.003, 0.002, 0.004]}
      />
      {/* Copper/Amber Bean */}
      <FloatingMesh
        color="#d27d2d"
        metalness={0.85}
        roughness={0.2}
        scale={[0.5, 0.8, 0.4]}
        position={[-6, -18, -8]}
        speed={0.018}
        rotationSpeed={[0.001, 0.004, 0.002]}
      />
      {/* Gold Bean 2 */}
      <FloatingMesh
        color="#eecd91"
        metalness={0.8}
        roughness={0.1}
        scale={[0.4, 0.6, 0.3]}
        position={[8, 16, -10]}
        speed={0.01}
        rotationSpeed={[0.002, 0.001, 0.003]}
      />
      {/* Warm Chocolate Bean */}
      <FloatingMesh
        color="#4a3b32"
        metalness={0.3}
        roughness={0.4}
        scale={[0.7, 1.0, 0.45]}
        position={[2, -4, -6]}
        speed={0.013}
        rotationSpeed={[0.004, 0.001, 0.002]}
      />

      {/* Golden Glowing Dust */}
      <DustParticles />
    </group>
  );
}

export default function FloatingIngredients() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 w-screen h-screen z-0 pointer-events-none overflow-hidden bg-black">
      {/* Subtle espresso gradient overlay on bottom layer */}
      <div className="absolute inset-0 bg-radial-gradient z-0 pointer-events-none opacity-40" />
      <Canvas
        shadows
        camera={{ position: [0, 0, 20], fov: 60 }}
        style={{ width: "100%", height: "100%" }}
      >
        <ParallaxScene />
      </Canvas>
    </div>
  );
}
