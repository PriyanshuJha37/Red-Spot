import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial } from '@react-three/drei';
import { motion } from 'framer-motion';

function AnimatedPlanet() {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <mesh ref={meshRef}>
      <Sphere args={[1, 64, 64]}>
        <MeshDistortMaterial
          color="#00f7ff"
          speed={2}
          distort={0.3}
          radius={1}
          transparent
          opacity={0.8}
        />
      </Sphere>
    </mesh>
  );
}

function Planet() {
  return (
    <motion.div 
      className="relative w-32 h-32"
      initial={{ scale: 0, rotate: 180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ duration: 2, ease: "easeOut" }}
    >
      <Canvas camera={{ position: [0, 0, 3], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00f7ff" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ff3c6f" />
        <AnimatedPlanet />
      </Canvas>
      
      {/* Glow effect */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-space-cyan/20 to-space-pink/20 blur-xl animate-pulse-glow"></div>
      
      {/* Orbital rings */}
      <div className="absolute inset-0 rounded-full border border-space-cyan/30 animate-spin" style={{ animationDuration: '20s' }}></div>
      <div className="absolute inset-0 rounded-full border border-space-pink/20 animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }}></div>
    </motion.div>
  );
}

export default Planet;
