"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Torus, PointMaterial, Points, Float } from "@react-three/drei";
import * as THREE from "three";
import { MotionValue } from "framer-motion";

/**
 * Procedural Translucent Orbital Rings (The Hero)
 */
function OrbitalRings({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  const ringsRef = useRef<THREE.Group>(null);
  const gyroRef = useRef<THREE.Group>(null);

  const ringData = useMemo(() => {
    return Array.from({ length: 6 }).map((_, i) => ({
      radius: 12 + i * 6, // Massive rings that fill the viewport
      tube: 0.08 + Math.random() * 0.15,
      rotation: [
        (Math.random() - 0.5) * Math.PI,
        (Math.random() - 0.5) * Math.PI,
        (Math.random() - 0.5) * Math.PI,
      ] as [number, number, number],
      speedX: (Math.random() - 0.5) * 0.08,
      speedY: (Math.random() - 0.5) * 0.08,
    }));
  }, []);

  useFrame((state) => {
    const scroll = scrollProgress.get();

    // The entire gyroscope physically rotates as the user scrolls,
    // causing massive glowing arcs to sweep across the screen and interact with the text.
    if (gyroRef.current) {
      gyroRef.current.rotation.x = THREE.MathUtils.lerp(gyroRef.current.rotation.x, scroll * Math.PI, 0.05);
      gyroRef.current.rotation.y = THREE.MathUtils.lerp(gyroRef.current.rotation.y, scroll * Math.PI * 1.5, 0.05);
    }

    // Individual rings continue their subtle internal evolution
    if (ringsRef.current) {
      ringsRef.current.children.forEach((child, i) => {
        child.rotation.x += ringData[i].speedX * 0.01;
        child.rotation.y += ringData[i].speedY * 0.01;
      });
    }
  });

  return (
    <group ref={gyroRef}>
      <Float speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
        <group ref={ringsRef}>
          {ringData.map((data, i) => (
            <Torus key={i} args={[data.radius, data.tube, 64, 128]} rotation={data.rotation}>
              <meshPhysicalMaterial 
                color="#3b82f6" 
                transparent 
                opacity={0.2} 
                roughness={0.1}
                metalness={0.9}
                transmission={0.95} // Beautiful glass-like transmission
                ior={1.5}
                thickness={3}
                side={THREE.DoubleSide}
              />
            </Torus>
          ))}
        </group>
      </Float>
    </group>
  );
}

/**
 * Nano-scale flowing particle system
 */
function NanoParticles({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, phases] = useMemo(() => {
    const count = 4000;
    const pos = new Float32Array(count * 3);
    const phs = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      // Distribute particles in a massive dense volume
      pos[i * 3] = (Math.random() - 0.5) * 100;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 100;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 100;
      phs[i] = Math.random() * Math.PI * 2;
    }
    return [pos, phs];
  }, []);

  useFrame((state) => {
    const scroll = scrollProgress.get();
    
    if (pointsRef.current) {
      const positionsAttr = pointsRef.current.geometry.attributes.position;
      
      // Particles react to scroll depth
      const scrollOffset = scroll * 20;

      for (let i = 0; i < positionsAttr.count; i++) {
        const x = positionsAttr.getX(i);
        const y = positionsAttr.getY(i);
        const z = positionsAttr.getZ(i);
        const phase = phases[i];
        
        // Gentle drift + scroll push
        positionsAttr.setX(i, x + Math.sin(state.clock.elapsedTime * 0.1 + phase) * 0.01);
        positionsAttr.setY(i, y + Math.cos(state.clock.elapsedTime * 0.1 + phase) * 0.01);
      }
      positionsAttr.needsUpdate = true;
      
      // Entire particle field shifts forward as user descends
      pointsRef.current.position.z = THREE.MathUtils.lerp(pointsRef.current.position.z, scrollOffset, 0.05);
    }
  });

  return (
    <Points ref={pointsRef} positions={positions}>
      <PointMaterial transparent color="#93c5fd" size={0.15} sizeAttenuation={true} depthWrite={false} opacity={0.6} />
    </Points>
  );
}

/**
 * Camera Controller for Deep Narrative Immersion
 */
function CinematicController({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  useFrame((state) => {
    const scroll = scrollProgress.get();
    
    // Smooth camera breathing
    const breathX = Math.sin(state.clock.elapsedTime * 0.15) * 1.5;
    const breathY = Math.cos(state.clock.elapsedTime * 0.1) * 1.5;

    // Plunging through the orbital rings
    const narrativeZ = THREE.MathUtils.lerp(60, 5, scroll);
    
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, breathX, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, breathY, 0.05);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, narrativeZ, 0.05);
    
    state.camera.lookAt(0, 0, -50);
  });
  return null;
}

/**
 * The Digital Infrastructure Ecosystem
 */
export default function DigitalInfrastructure({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  return (
    <div className="fixed inset-0 w-full h-full z-0 pointer-events-none bg-[#020406]">
      <Canvas camera={{ position: [0, 0, 60], fov: 45 }} gl={{ antialias: true, alpha: true }}>
        {/* Deep Cinematic Fog */}
        <fogExp2 attach="fog" args={["#020406", 0.012]} />
        
        {/* Volumetric / Premium Lighting */}
        <ambientLight intensity={0.4} />
        <spotLight position={[30, 40, 20]} angle={0.5} penumbra={1} intensity={3} color="#60a5fa" />
        <spotLight position={[-30, -40, -20]} angle={0.5} penumbra={1} intensity={2} color="#3b82f6" />
        <pointLight position={[0, 0, 0]} intensity={1.5} color="#ffffff" distance={50} />
        
        <OrbitalRings scrollProgress={scrollProgress} />
        <NanoParticles scrollProgress={scrollProgress} />

        <CinematicController scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}
