"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars, Line, Sphere, Box } from "@react-three/drei";
import * as THREE from "three";
import { MotionValue } from "framer-motion";

/**
 * Procedural Node Network representing AI/Data Connectivity
 */
function NeuralNetwork({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);

  // Generate random node positions
  const nodes = useMemo(() => {
    const temp = [];
    for (let i = 0; i < 50; i++) {
      temp.push(new THREE.Vector3(
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 15
      ));
    }
    return temp;
  }, []);

  // Generate connection lines between close nodes
  const lines = useMemo(() => {
    const temp = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 4) {
          temp.push([nodes[i], nodes[j]]);
        }
      }
    }
    return temp;
  }, [nodes]);

  useFrame(() => {
    if (groupRef.current) {
      // Slow constant rotation
      groupRef.current.rotation.y += 0.001;
      groupRef.current.rotation.x += 0.0005;
      
      // Evolve opacity/intensity based on scroll depth (e.g. Data & AI section at 0.5 scroll)
      const scroll = scrollProgress.get();
      if (materialRef.current) {
        // Brighten up the nodes as we scroll down to Business Transformation
        materialRef.current.emissiveIntensity = 1 + scroll * 2;
      }
    }
  });

  return (
    <group ref={groupRef}>
      {/* Nodes */}
      {nodes.map((pos, i) => (
        <Sphere key={i} args={[0.08, 16, 16]} position={pos}>
          <meshStandardMaterial 
            ref={i === 0 ? materialRef : undefined}
            color="#0ea5e9" 
            emissive="#0ea5e9" 
            emissiveIntensity={1} 
            toneMapped={false}
          />
        </Sphere>
      ))}
      {/* Connections */}
      {lines.map((line, i) => (
        <Line 
          key={i} 
          points={line as [THREE.Vector3, THREE.Vector3]} 
          color="#3b82f6" 
          lineWidth={0.5} 
          transparent 
          opacity={0.3} 
        />
      ))}
    </group>
  );
}

/**
 * Floating Abstract Cubes representing Cloud/Servers/Infrastructure
 */
function FloatingInfrastructure({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  const cubes = useMemo(() => {
    return Array.from({ length: 15 }).map(() => ({
      position: new THREE.Vector3(
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20
      ),
      scale: Math.random() * 0.5 + 0.2,
      rotation: [Math.random() * Math.PI, Math.random() * Math.PI, 0] as [number, number, number],
      speed: Math.random() * 2 + 1,
    }));
  }, []);

  return (
    <>
      {cubes.map((cube, i) => (
        <Float key={i} speed={cube.speed} rotationIntensity={2} floatIntensity={2} position={cube.position}>
          <Box args={[cube.scale, cube.scale, cube.scale]} rotation={cube.rotation}>
            <meshStandardMaterial 
              color="#0f172a" 
              emissive="#3b82f6"
              emissiveIntensity={0.2}
              wireframe 
              transparent 
              opacity={0.5} 
            />
          </Box>
        </Float>
      ))}
    </>
  );
}

/**
 * Camera Controller
 * Orbits and zooms the camera based on scroll position to simulate walking through the ecosystem
 */
function ScrollCameraController({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  useFrame(({ camera }) => {
    const scroll = scrollProgress.get();
    
    // Smoothly orbit camera around the center (Y axis)
    const angle = scroll * Math.PI * 0.5; // Orbit 90 degrees over the full scroll
    const radius = 18 - scroll * 5; // Zoom in from 18 to 13
    
    camera.position.x = Math.sin(angle) * radius;
    camera.position.z = Math.cos(angle) * radius;
    
    // Slight vertical drift
    camera.position.y = scroll * 4;
    
    camera.lookAt(0, 0, 0);
  });
  return null;
}

/**
 * Main WebGL Ecosystem Component
 */
export default function DigitalEcosystem({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  return (
    <div className="fixed inset-0 w-full h-full z-0 pointer-events-none bg-[#020617]">
      <Canvas camera={{ position: [0, 0, 18], fov: 45 }} gl={{ antialias: true, alpha: false }}>
        
        {/* Cinematic Lighting */}
        <ambientLight intensity={0.2} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} color="#0ea5e9" />
        <spotLight position={[-10, -10, -10]} angle={0.15} penumbra={1} intensity={1} color="#6366f1" />
        
        {/* Deep Space Background Particles */}
        <Stars radius={50} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
        
        {/* Core Ecosystem Structures */}
        <NeuralNetwork scrollProgress={scrollProgress} />
        <FloatingInfrastructure scrollProgress={scrollProgress} />
        
        {/* Camera Driver */}
        <ScrollCameraController scrollProgress={scrollProgress} />
        
        {/* Post-processing or fog to add depth */}
        <fog attach="fog" args={["#020617", 10, 40]} />
        
      </Canvas>
    </div>
  );
}
