import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

function Particles({ count = 200, gameState }) {
  const mesh = useRef()
  const light = useRef()

  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)

    const colorOptions = [
      new THREE.Color('#00f0ff'),
      new THREE.Color('#b400ff'),
      new THREE.Color('#ff00d4'),
      new THREE.Color('#00ff88'),
    ]

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 30
      positions[i * 3 + 1] = (Math.random() - 0.5) * 30
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20 - 5

      const color = colorOptions[Math.floor(Math.random() * colorOptions.length)]
      colors[i * 3] = color.r
      colors[i * 3 + 1] = color.g
      colors[i * 3 + 2] = color.b

      sizes[i] = Math.random() * 3 + 0.5
    }

    return { positions, colors, sizes }
  }, [count])

  useFrame((state) => {
    if (!mesh.current) return
    const time = state.clock.elapsedTime

    mesh.current.rotation.y = time * 0.02
    mesh.current.rotation.x = Math.sin(time * 0.01) * 0.1

    const positions = mesh.current.geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      positions[i3 + 1] += Math.sin(time + i * 0.5) * 0.002
      positions[i3] += Math.cos(time + i * 0.3) * 0.001
    }
    mesh.current.geometry.attributes.position.needsUpdate = true

    if (light.current) {
      light.current.position.x = Math.sin(time * 0.5) * 5
      light.current.position.y = Math.cos(time * 0.3) * 5
    }
  })

  return (
    <>
      <pointLight ref={light} color="#b400ff" intensity={2} distance={30} />
      <pointLight position={[5, 5, 5]} color="#00f0ff" intensity={1.5} distance={25} />
      <pointLight position={[-5, -5, 3]} color="#ff00d4" intensity={1} distance={20} />
      <mesh ref={mesh}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={count}
            array={particles.positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={count}
            array={particles.colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.08}
          vertexColors
          transparent
          opacity={0.8}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </>
  )
}

function FloatingRing({ position, rotation, color, scale = 1 }) {
  const ref = useRef()

  useFrame((state) => {
    if (!ref.current) return
    const time = state.clock.elapsedTime
    ref.current.rotation.x = rotation[0] + time * 0.1
    ref.current.rotation.y = rotation[1] + time * 0.15
    ref.current.rotation.z = rotation[2] + Math.sin(time * 0.2) * 0.3
  })

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={ref} position={position} scale={scale}>
        <torusGeometry args={[1, 0.02, 16, 100]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.5}
          transparent
          opacity={0.4}
        />
      </mesh>
    </Float>
  )
}

function GridPlane() {
  const ref = useRef()

  useFrame((state) => {
    if (!ref.current) return
    ref.current.position.z = -8 + Math.sin(state.clock.elapsedTime * 0.1) * 0.5
  })

  return (
    <mesh ref={ref} rotation={[-0.5, 0, 0]} position={[0, -5, -8]}>
      <planeGeometry args={[50, 50, 40, 40]} />
      <meshBasicMaterial
        color="#00f0ff"
        wireframe
        transparent
        opacity={0.04}
      />
    </mesh>
  )
}

export default function Scene3D({ gameState }) {
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
      <Canvas
        camera={{ position: [0, 0, 10], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.2} />
        <Particles count={300} gameState={gameState} />
        <FloatingRing position={[-6, 3, -5]} rotation={[1, 0.5, 0]} color="#00f0ff" scale={2} />
        <FloatingRing position={[7, -2, -8]} rotation={[0.5, 1.5, 0.3]} color="#b400ff" scale={3} />
        <FloatingRing position={[0, 5, -12]} rotation={[2, 0, 1]} color="#ff00d4" scale={2.5} />
        <GridPlane />
        <fog attach="fog" args={['#050510', 5, 25]} />
      </Canvas>
    </div>
  )
}
