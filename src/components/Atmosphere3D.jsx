import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useReducedMotion } from 'framer-motion'
import * as THREE from 'three'

function createGlobeNetwork() {
  const count = 92
  const points = []
  const directions = []

  for (let index = 0; index < count; index += 1) {
    const y = 1 - (index / (count - 1)) * 2
    const radius = Math.sqrt(1 - y * y)
    const angle = Math.PI * (3 - Math.sqrt(5)) * index
    const point = new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius)
    directions.push(point)
    points.push(point.x * 2.05, point.y * 2.05, point.z * 2.05)
  }

  const links = []
  directions.forEach((point, index) => {
    directions.slice(index + 1).forEach((other, offset) => {
      if (point.distanceToSquared(other) < 0.18) {
        const next = directions[index + offset + 1]
        links.push(
          point.x * 2.05,
          point.y * 2.05,
          point.z * 2.05,
          next.x * 2.05,
          next.y * 2.05,
          next.z * 2.05,
        )
      }
    })
  })

  return {
    points: new Float32Array(points),
    links: new Float32Array(links),
  }
}

function createLabelTexture(label, color) {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 192
  const context = canvas.getContext('2d')

  context.beginPath()
  context.roundRect(10, 10, 492, 172, 32)
  context.fillStyle = 'rgba(9, 17, 38, 0.84)'
  context.fill()
  context.strokeStyle = color
  context.globalAlpha = 0.65
  context.lineWidth = 3
  context.stroke()
  context.globalAlpha = 1
  context.fillStyle = '#e8f6ff'
  context.font = '600 58px "JetBrains Mono", monospace'
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  context.fillText(label, 256, 96)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function StarField({ reducedMotion, pointer }) {
  const pointsRef = useRef()
  const positions = useMemo(() => {
    const values = new Float32Array(780 * 3)
    for (let index = 0; index < values.length; index += 3) {
      values[index] = (Math.random() - 0.5) * 19
      values[index + 1] = (Math.random() - 0.5) * 11
      values[index + 2] = -Math.random() * 9 - 2
    }
    return values
  }, [])

  useFrame((_, delta) => {
    if (!pointsRef.current || reducedMotion) return
    pointsRef.current.rotation.y += delta * 0.006
    pointsRef.current.rotation.x = pointer.current.y * 0.018
    pointsRef.current.position.x = pointer.current.x * 0.1
    pointsRef.current.position.y = pointer.current.y * 0.06
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#9bdcff"
        size={0.022}
        transparent
        opacity={0.48}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

function NetworkGlobe({ reducedMotion, pointer }) {
  const globeRef = useRef()
  const { size } = useThree()
  const network = useMemo(createGlobeNetwork, [])
  const compact = size.width < 700
  const x = compact ? 2.75 : Math.min(4.1, size.width * 0.004)

  useFrame((_, delta) => {
    if (!globeRef.current || reducedMotion) return
    globeRef.current.rotation.y += delta * 0.035
    globeRef.current.rotation.x = pointer.current.y * 0.035
    globeRef.current.rotation.z = pointer.current.x * 0.018
  })

  return (
    <group ref={globeRef} position={[x, 0.05, -1.4]}>
      <mesh>
        <sphereGeometry args={[2.05, 32, 24]} />
        <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.075} />
      </mesh>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[network.points, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#8beaff"
          size={0.055}
          transparent
          opacity={0.9}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[network.links, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#519cff" transparent opacity={0.24} depthWrite={false} />
      </lineSegments>
      <mesh rotation={[0.8, 0.2, 0.5]}>
        <torusGeometry args={[2.36, 0.007, 6, 128]} />
        <meshBasicMaterial color="#7c6cff" transparent opacity={0.5} />
      </mesh>
      <mesh rotation={[1.3, -0.5, -0.2]}>
        <torusGeometry args={[2.52, 0.005, 6, 128]} />
        <meshBasicMaterial color="#28d9ef" transparent opacity={0.3} />
      </mesh>
      <OrbitPulse reducedMotion={reducedMotion} />
      <pointLight color="#397cff" intensity={2.2} distance={7} />
    </group>
  )
}

function OrbitPulse({ reducedMotion }) {
  const pulseRef = useRef()

  useFrame((state) => {
    if (!pulseRef.current || reducedMotion) return
    const angle = state.clock.elapsedTime * 0.22
    pulseRef.current.position.set(
      Math.cos(angle) * 2.36,
      Math.sin(angle) * 0.8,
      Math.sin(angle) * 2.36,
    )
  })

  return (
    <mesh ref={pulseRef}>
      <sphereGeometry args={[0.045, 12, 12]} />
      <meshBasicMaterial color="#a6f5ff" />
    </mesh>
  )
}

function TechCard({ label, color, position, reducedMotion, delay = 0 }) {
  const cardRef = useRef()
  const texture = useMemo(() => createLabelTexture(label, color), [label, color])

  useEffect(() => () => texture.dispose(), [texture])

  useFrame((state) => {
    if (!cardRef.current || reducedMotion) return
    const time = state.clock.elapsedTime + delay
    cardRef.current.position.y = position[1] + Math.sin(time * 0.45) * 0.1
    cardRef.current.rotation.y = Math.sin(time * 0.22) * 0.1
  })

  return (
    <mesh ref={cardRef} position={position}>
      <planeGeometry args={[1.32, 0.5]} />
      <meshBasicMaterial
        map={texture}
        transparent
        opacity={0.77}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  )
}

function AmbientObjects({ reducedMotion, pointer }) {
  const objectsRef = useRef()

  useFrame((_, delta) => {
    if (!objectsRef.current || reducedMotion) return
    objectsRef.current.rotation.y += delta * 0.012
    objectsRef.current.rotation.x = pointer.current.y * 0.012
  })

  return (
    <group ref={objectsRef}>
      <mesh position={[-5.7, 2.4, -2.8]} rotation={[0.4, 0.6, 0.2]}>
        <icosahedronGeometry args={[0.56, 1]} />
        <meshStandardMaterial
          color="#586bff"
          emissive="#2339a8"
          emissiveIntensity={0.65}
          metalness={0.68}
          roughness={0.26}
          transparent
          opacity={0.38}
          wireframe
        />
      </mesh>
      <mesh position={[6.3, 2.9, -3.2]}>
        <octahedronGeometry args={[0.64, 0]} />
        <meshStandardMaterial
          color="#64ddff"
          emissive="#087cbd"
          emissiveIntensity={0.4}
          metalness={0.72}
          roughness={0.22}
          transparent
          opacity={0.34}
          wireframe
        />
      </mesh>
      <mesh position={[-6.4, -2.1, -3]}>
        <torusKnotGeometry args={[0.46, 0.012, 96, 8, 2, 3]} />
        <meshBasicMaterial color="#a28cff" transparent opacity={0.58} />
      </mesh>
      <mesh position={[6.8, -2.6, -3.4]}>
        <icosahedronGeometry args={[0.48, 0]} />
        <meshStandardMaterial
          color="#a3eaff"
          metalness={0.6}
          roughness={0.15}
          transparent
          opacity={0.19}
        />
      </mesh>
      <mesh position={[-3.4, 0.4, -4.5]}>
        <sphereGeometry args={[0.16, 20, 16]} />
        <meshBasicMaterial color="#74edff" transparent opacity={0.7} />
      </mesh>
      <mesh position={[-3.4, 0.4, -4.5]}>
        <sphereGeometry args={[0.28, 20, 16]} />
        <meshBasicMaterial color="#39c9ff" transparent opacity={0.13} />
      </mesh>
      <TechCard label="REACT" color="#62d9ff" position={[-4.5, 1.1, -2.5]} reducedMotion={reducedMotion} delay={0.2} />
      <TechCard label="JS / ES6" color="#d7cc65" position={[5.2, 1.45, -2.8]} reducedMotion={reducedMotion} delay={1.3} />
      <TechCard label="PYTHON" color="#7b9dff" position={[6.3, -0.4, -2.4]} reducedMotion={reducedMotion} delay={2.1} />
      <TechCard label="NODE.JS" color="#75d9a1" position={[-4.3, -2.1, -3]} reducedMotion={reducedMotion} delay={0.9} />
      <TechCard label="AI / ML" color="#c0a2ff" position={[3.2, -2.5, -2.5]} reducedMotion={reducedMotion} delay={1.7} />
    </group>
  )
}

function Scene({ reducedMotion }) {
  const rigRef = useRef()
  const pointer = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const updatePointer = (event) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = 1 - (event.clientY / window.innerHeight) * 2
    }

    window.addEventListener('pointermove', updatePointer, { passive: true })
    return () => window.removeEventListener('pointermove', updatePointer)
  }, [])

  useFrame((_, delta) => {
    if (!rigRef.current || reducedMotion) return
    rigRef.current.position.x = THREE.MathUtils.damp(
      rigRef.current.position.x,
      pointer.current.x * 0.12,
      1.5,
      delta,
    )
    rigRef.current.position.y = THREE.MathUtils.damp(
      rigRef.current.position.y,
      pointer.current.y * 0.07,
      1.5,
      delta,
    )
  })

  return (
    <group ref={rigRef}>
      <ambientLight intensity={0.42} />
      <StarField reducedMotion={reducedMotion} pointer={pointer} />
      <NetworkGlobe reducedMotion={reducedMotion} pointer={pointer} />
      <AmbientObjects reducedMotion={reducedMotion} pointer={pointer} />
    </group>
  )
}

export default function Atmosphere3D() {
  const reducedMotion = useReducedMotion()

  return (
    <div className="atmosphere-canvas" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 45 }}
        dpr={[1, 1.4]}
        frameloop={reducedMotion ? 'demand' : 'always'}
        gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      >
        <Scene reducedMotion={Boolean(reducedMotion)} />
      </Canvas>
    </div>
  )
}
