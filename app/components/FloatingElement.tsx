"use client";

import { useFrame } from "@react-three/fiber";
import { Sphere } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

interface FloatingElementProps {
  position: [number, number, number];
  color: string;
  speed: number;
  radius: number;
}

export function FloatingElement({
  position,
  color,
  speed,
  radius,
}: FloatingElementProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const startTime = useRef(Math.random() * Math.PI * 2);

  useFrame((state) => {
    if (!meshRef.current) return;

    const time = state.clock.getElapsedTime() * speed;
    const offsetX = Math.sin(time + startTime.current) * 0.5;
    const offsetY = Math.cos(time * 0.7 + startTime.current) * 0.5;
    const offsetZ = Math.sin(time * 0.5 + startTime.current) * 0.3;

    meshRef.current.position.x = position[0] + offsetX;
    meshRef.current.position.y = position[1] + offsetY;
    meshRef.current.position.z = position[2] + offsetZ;

    meshRef.current.rotation.x += 0.01;
    meshRef.current.rotation.y += 0.015;
  });

  return (
    <Sphere ref={meshRef} args={[radius, 32, 32]} position={position}>
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.3}
        metalness={0.6}
        roughness={0.2}
      />
    </Sphere>
  );
}
