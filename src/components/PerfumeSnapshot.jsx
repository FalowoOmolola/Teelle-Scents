import { Canvas } from '@react-three/fiber'
import { ContactShadows } from '@react-three/drei'
import PerfumeBottle, { scentColors } from './PerfumeBottle'

export default function PerfumeSnapshot({ tone = 'amber' }) {
  return <Canvas camera={{ position: [0, 0.08, 4.9], fov: 34 }} dpr={[1, 1.2]} frameloop="demand" gl={{ antialias: true, alpha: true }}>
    <ambientLight intensity={1.1}/><directionalLight position={[-3, 4, 4]} intensity={2.5} color="#fff0d7"/><pointLight position={[2, 1, 2]} intensity={13} color="#e98d4d" distance={5}/>
    <group position={[0, -0.05, 0]} scale={0.94}><PerfumeBottle color={scentColors[tone] || scentColors.amber}/></group><ContactShadows position={[0, -1.65, 0]} opacity={0.28} scale={3.6} blur={2.4} far={2.5}/>
  </Canvas>
}
