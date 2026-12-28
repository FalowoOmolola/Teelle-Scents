import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import { DoubleSide, SRGBColorSpace, Vector3 } from 'three'

const clamp = (value, min = 0, max = 1) => Math.max(min, Math.min(max, value))
const ease = (value) => { const t = clamp(value); return t * t * (3 - 2 * t) }

function AmberBottleImage() {
  const image = useTexture('/images/amber.png')
  image.colorSpace = SRGBColorSpace
  return <mesh>
    <planeGeometry args={[3.5, 2.45]}/>
    <meshBasicMaterial map={image} transparent alphaTest={0.015} side={DoubleSide} toneMapped={false} depthWrite={false}/>
  </mesh>
}

function Scene({ progressRef, heroTargetRef, fragranceTargetRef, ingredientTargetRef, collectionTargetRef }) {
  const composition = useRef()
  const bottle = useRef()
  const cameraTarget = useMemo(() => new Vector3(), [])

  useFrame((state, delta) => {
    const progress = clamp(progressRef.current || 0, 0, 3)
    const compact = state.viewport.width < 7
    const stage = Math.min(2, Math.floor(progress))
    const amount = progress >= 3 ? 1 : ease(progress - stage)
    const getTarget = (target, fallback) => target ? {
      x: (target.x / window.innerWidth - 0.5) * state.viewport.width,
      y: (0.5 - target.y / window.innerHeight) * state.viewport.height,
      scale: Math.min((target.width / window.innerWidth * state.viewport.width) / 3.5, (target.height / window.innerHeight * state.viewport.height) / 2.45),
    } : fallback
    const heroTarget = getTarget(heroTargetRef.current, { x: state.viewport.width * (compact ? 0.12 : 0.23), y: compact ? -0.62 : 0.1, scale: compact ? 0.74 : 1.13 })
    const fragranceTarget = getTarget(fragranceTargetRef.current, { x: state.viewport.width * (compact ? 0.01 : 0.22), y: compact ? 0.15 : 0.08, scale: compact ? 0.72 : 0.86 })
    const ingredientTarget = getTarget(ingredientTargetRef.current, { x: state.viewport.width * (compact ? 0 : 0.22), y: compact ? -0.15 : 0.08, scale: compact ? 0.72 : 0.86 })
    const collectionTarget = getTarget(collectionTargetRef.current, { x: 0, y: 0.25, scale: 0.56 })
    const xTargets = [heroTarget.x, ingredientTarget.x, fragranceTarget.x, collectionTarget.x]
    const yTargets = [heroTarget.y, ingredientTarget.y, fragranceTarget.y, collectionTarget.y]
    const scaleTargets = [heroTarget.scale, ingredientTarget.scale, fragranceTarget.scale, collectionTarget.scale]
    if (composition.current) {
      const damp = Math.min(1, delta * 4)
      composition.current.position.x += (xTargets[stage] + (xTargets[stage + 1] - xTargets[stage]) * amount - composition.current.position.x) * damp
      composition.current.position.y += (yTargets[stage] + (yTargets[stage + 1] - yTargets[stage]) * amount - composition.current.position.y) * damp
      const scale = scaleTargets[stage] + (scaleTargets[stage + 1] - scaleTargets[stage]) * amount
      composition.current.scale.setScalar(composition.current.scale.x + (scale - composition.current.scale.x) * damp)
    }
    if (bottle.current) bottle.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * (compact ? 0.075 : 0.055)
    state.camera.position.x += (0 - state.camera.position.x) * Math.min(1, delta * 2)
    state.camera.position.y += (0.15 - state.camera.position.y) * Math.min(1, delta * 2)
    state.camera.position.z += (7.2 - state.camera.position.z) * Math.min(1, delta * 2)
    cameraTarget.set(0, 0, 0)
    state.camera.lookAt(cameraTarget)
  })

  return <>
    <ambientLight intensity={0.82}/>
    <directionalLight position={[-4, 5, 5]} intensity={2.5} color="#E8D6C5"/>
    <pointLight position={[2.2, 2.4, 2.5]} intensity={34} color="#E8D6C5" distance={8}/>
    <pointLight position={[-3.5, 0.3, -2]} intensity={14} color="#B98578" distance={7}/>
    <group ref={composition} position={[0, 0.1, 0]} scale={1.13}>
      <group ref={bottle}><AmberBottleImage/></group>
    </group>
  </>
}

export default function HeroBottle({ progressRef, heroTargetRef, fragranceTargetRef, ingredientTargetRef, collectionTargetRef }) {
  return <div className="absolute inset-0">
    <Canvas camera={{ position: [0, 0.15, 7.2], fov: 36 }} dpr={[1, 1.35]} gl={{ antialias: true, alpha: true }}>
      <Scene progressRef={progressRef} heroTargetRef={heroTargetRef} fragranceTargetRef={fragranceTargetRef} ingredientTargetRef={ingredientTargetRef} collectionTargetRef={collectionTargetRef}/>
    </Canvas>
  </div>
}
