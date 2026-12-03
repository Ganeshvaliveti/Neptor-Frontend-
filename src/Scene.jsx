import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, MeshTransmissionMaterial, ContactShadows } from '@react-three/drei';

function SculpturalMark() {
  const group = useRef();
  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.12;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.25) * 0.08;
    }
  });
  return <group ref={group}>
    <Float speed={1.1} rotationIntensity={0.16} floatIntensity={0.3}>
      <mesh position={[-0.58, 0.08, 0]} rotation={[0, 0, -0.42]} castShadow>
        <boxGeometry args={[0.5, 2.35, 0.42]} />
        <meshStandardMaterial color="#171717" roughness={0.27} metalness={0.22} />
      </mesh>
      <mesh position={[0.48, -0.2, 0.02]} castShadow>
        <torusGeometry args={[0.72, 0.23, 48, 100, Math.PI]} />
        <meshStandardMaterial color="#242424" roughness={0.22} metalness={0.3} />
      </mesh>
      <mesh position={[0.48, -0.55, 0.02]} castShadow>
        <boxGeometry args={[0.46, 0.95, 0.46]} />
        <meshStandardMaterial color="#242424" roughness={0.24} metalness={0.25} />
      </mesh>
      <mesh position={[0.48, 0.5, 0.02]} castShadow>
        <sphereGeometry args={[0.23, 48, 48]} />
        <meshStandardMaterial color="#343434" roughness={0.2} metalness={0.3} />
      </mesh>
    </Float>
  </group>;
}

export default function Scene() {
  return <div className="scene-shell" aria-label="Interactive 3D Neptor sculpture">
    <Canvas camera={{ position: [0, 0, 5.5], fov: 38 }} dpr={[1, 1.6]} shadows gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={1.25} />
      <directionalLight position={[3, 4, 5]} intensity={2.2} castShadow />
      <pointLight position={[-3, -2, 2]} intensity={1.1} color="#d7cbb5" />
      <Suspense fallback={null}>
        <SculpturalMark />
        <Environment preset="studio" />
        <ContactShadows position={[0, -1.8, 0]} opacity={0.22} scale={6} blur={2.8} far={4} />
      </Suspense>
    </Canvas>

  </div>;
}