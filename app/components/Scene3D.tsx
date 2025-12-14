"use client";

import { useFrame, useThree } from "@react-three/fiber";
import {
  Sphere,
  Torus,
  Icosahedron,
  Environment,
  OrbitControls,
} from "@react-three/drei";
import { useRef, useEffect } from "react";
import * as THREE from "three";
import { FloatingElement } from "./FloatingElement";

interface Scene3DProps {
  prefersReducedMotion: boolean;
}

export function Scene3D({ prefersReducedMotion }: Scene3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const lightRef = useRef<THREE.Light>(null);
  const { camera } = useThree();

  // Set up initial camera position
  useEffect(() => {
    camera.position.z = 5;
  }, [camera]);

  // Animate camera and lights
  useFrame((state) => {
    if (prefersReducedMotion || !groupRef.current) return;

    // Gentle camera orbit
    const time = state.clock.getElapsedTime() * 0.3;
    camera.position.x = Math.sin(time) * 2;
    camera.position.y = Math.cos(time * 0.7) * 1.5;
    camera.lookAt(0, 0, 0);

    // Rotate the group
    groupRef.current.rotation.x += 0.0003;
    groupRef.current.rotation.y += 0.0005;

    // Animate light position
    if (lightRef.current) {
      lightRef.current.position.x = Math.sin(time * 0.5) * 4;
      lightRef.current.position.y = Math.cos(time * 0.3) * 4;
      lightRef.current.position.z = 3 + Math.sin(time * 0.4) * 1;
    }
  });

  return (
    <>
      {/* Lighting setup */}
      <ambientLight intensity={0.6} color="#b8b8ff" />
      <pointLight
        ref={lightRef}
        intensity={1.5}
        color="#ff6b9d"
        position={[3, 3, 3]}
        distance={20}
      />
      <pointLight
        intensity={1}
        color="#4d96ff"
        position={[-3, -2, 2]}
        distance={20}
      />

      {/* Main group for rotating geometry */}
      <group ref={groupRef}>
        {/* Central sphere with gradient */}
        <Sphere args={[1.5, 64, 64]} position={[0, 0, 0]}>
          <meshStandardMaterial
            color="#ff6b9d"
            emissive="#ff3d7f"
            emissiveIntensity={0.3}
            metalness={0.3}
            roughness={0.4}
          />
        </Sphere>

        {/* Torus ring */}
        <Torus args={[2.2, 0.4, 32, 100]} position={[0, 0, 0]}>
          <meshStandardMaterial
            color="#4d96ff"
            emissive="#2563eb"
            emissiveIntensity={0.2}
            metalness={0.5}
            roughness={0.3}
          />
        </Torus>

        {/* Secondary sphere */}
        <Sphere
          args={[0.8, 32, 32]}
          position={[2.5, 1.5, -1]}
          rotation={[0.5, 0.5, 0.5]}
        >
          <meshStandardMaterial
            color="#a78bfa"
            emissive="#7c3aed"
            emissiveIntensity={0.25}
            metalness={0.4}
            roughness={0.4}
          />
        </Sphere>

        {/* Icosahedron */}
        <Icosahedron args={[0.6, 4]} position={[-2, 1.8, 0]}>
          <meshStandardMaterial
            color="#fbbf24"
            emissive="#f59e0b"
            emissiveIntensity={0.2}
            metalness={0.3}
            roughness={0.5}
          />
        </Icosahedron>

        {/* Floating elements */}
        <FloatingElement
          position={[1.5, -1.5, 1.5]}
          color="#ec4899"
          speed={0.8}
          radius={0.3}
        />
        <FloatingElement
          position={[-1.5, 1.5, -1.5]}
          color="#06b6d4"
          speed={0.6}
          radius={0.25}
        />
        <FloatingElement
          position={[0, -2, 0]}
          color="#10b981"
          speed={0.7}
          radius={0.2}
        />
      </group>

      {/* Optional: Orbit controls for subtle interaction (disabled for smooth animation) */}
      {/* <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} /> */}
    </>
  );
}
