import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF, Float, MeshDistortMaterial } from '@react-three/drei'


export default function Model() {
  
  const meshRef = useRef()
  
  // Hna tqder t-loader ay modèle 3D 3ndek f public folder
  // Ila ma-3ndekch, n-qdro n-st3mlo Sphere b-hal l-effect dyal l-biqa
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshDistortMaterial
          color="#8b5cf6" // Lon violet bhal t-tswira
          speed={3}
          distort={0.4}
        />
      </mesh>
    </Float>
  )
}