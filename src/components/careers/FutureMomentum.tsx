"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line, Sphere } from "@react-three/drei";
import * as THREE from "three";
import { MotionValue } from "framer-motion";

/**
 * A single vertical vector flow ribbon
 */
function VectorFlow({ xOffset, zOffset, speed, height, phase }: { xOffset: number, zOffset: number, speed: number, height: number, phase: number }) {
  const particleRef = useRef<THREE.Mesh>(null);
  
  // Create a gentle procedural curve using a sine wave
  const points = useMemo(() => {
    const pts = [];
    const segments = 50;
    for (let i = 0; i <= segments; i++) {
      const y = (i / segments) * height - (height / 2);
      // Gentle curve based on height and phase
      const x = Math.sin(y * 0.2 + phase) * 1.5 + xOffset;
      const z = Math.cos(y * 0.15 + phase) * 1.5 + zOffset;
      pts.push(new THREE.Vector3(x, y, z));
    }
    return pts;
  }, [xOffset, zOffset, height, phase]);

  // Animate a light particle upward along the ribbon
  useFrame((state) => {
    if (particleRef.current) {
      const time = state.clock.elapsedTime * speed + phase;
      const normalizedY = (time % 1); // 0 to 1 looping
      const currentY = normalizedY * height - (height / 2);
      
      const currentX = Math.sin(currentY * 0.2 + phase) * 1.5 + xOffset;
      const currentZ = Math.cos(currentY * 0.15 + phase) * 1.5 + zOffset;
      
      particleRef.current.position.set(currentX, currentY, currentZ);
      
      // Fade in/out particle based on height to prevent hard edges
      const material = particleRef.current.material as THREE.MeshBasicMaterial;
      // opacity is strongest in the middle
      material.opacity = Math.sin(normalizedY * Math.PI) * 0.8;
    }
  });

  return (
    <group>
      {/* Very soft energy ribbon */}
      <Line points={points} color="#60a5fa" lineWidth={1} transparent opacity={0.08} />
      
      {/* Ascending Light Particle */}
      <Sphere ref={particleRef} args={[0.03, 8, 8]}>
        <meshBasicMaterial color="#ffffff" transparent opacity={0} />
      </Sphere>
    </group>
  );
}

/**
 * Camera Controller for Breathing and Upward Scroll Integration
 */
function FlowController({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  useFrame((state) => {
    const scroll = scrollProgress.get();
    
    // Very slow camera breathing
    const breathX = Math.sin(state.clock.elapsedTime * 0.1) * 0.5;
    const breathZ = Math.cos(state.clock.elapsedTime * 0.08) * 0.5;

    // Scrolling moves the camera slightly upward to match the momentum
    const scrollLift = scroll * 5;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, breathX, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, scrollLift, 0.05);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, 15 + breathZ, 0.05);
    
    // Look slightly upward to emphasize growth
    const targetY = THREE.MathUtils.lerp(0, 5, scroll);
    state.camera.lookAt(0, targetY, 0);
  });
  return null;
}

/**
 * The Future Momentum Ecosystem
 */
export default function FutureMomentum({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  // Generate random vector flows spread across the X/Z plane
  const flows = useMemo(() => {
    return Array.from({ length: 40 }).map(() => ({
      xOffset: (Math.random() - 0.5) * 25,
      zOffset: (Math.random() - 0.5) * 20,
      speed: 0.05 + Math.random() * 0.1, // Slow upward crawl
      height: 40,
      phase: Math.random() * Math.PI * 2
    }));
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full z-0 pointer-events-none bg-gradient-to-b from-[#020406] via-[#04060A] to-[#05080D]">
      <Canvas camera={{ position: [0, 0, 15], fov: 45 }} gl={{ antialias: true, alpha: true }}>
        
        {/* Layered Cinematic Fog (Deep Indigo) */}
        <fogExp2 attach="fog" args={["#030712", 0.035]} />
        
        {/* Flow Field */}
        {flows.map((flow, i) => (
          <VectorFlow key={i} {...flow} />
        ))}

        <FlowController scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}
