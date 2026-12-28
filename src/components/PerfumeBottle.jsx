import { useMemo } from 'react'
import { RoundedBox } from '@react-three/drei'
import { CanvasTexture, SRGBColorSpace } from 'three'

export const scentColors = {
  amber: '#B98578',
  noir: '#302C25',
  rose: '#B99587',
  ocean: '#75847E',
}

export default function PerfumeBottle({ color = scentColors.amber, scale = 1 }) {
  const labelTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 300
    const context = canvas.getContext('2d')
    context.fillStyle = '#E8D6C5'
    context.fillRect(0, 0, canvas.width, canvas.height)
    context.strokeStyle = '#641B2D'
    context.lineWidth = 3
    context.strokeRect(15, 15, 482, 270)
    context.textAlign = 'center'
    context.fillStyle = '#120D0E'
    context.font = '42px Georgia'
    context.fillText('TEELLE SCENT', 256, 138)
    context.fillStyle = '#641B2D'
    context.font = '18px Arial'
    context.letterSpacing = '5px'
    context.fillText('EAU DE PARFUM', 256, 187)
    const texture = new CanvasTexture(canvas)
    texture.colorSpace = SRGBColorSpace
    texture.anisotropy = 4
    return texture
  }, [])
  return <group scale={scale}>
    <RoundedBox args={[1.42, 1.72, 0.68]} radius={0.18} smoothness={7} position={[0, -0.02, 0]}>
      <meshPhysicalMaterial color="#f4dcc0" roughness={0.09} metalness={0.02} transmission={0.72} thickness={0.48} ior={1.46} transparent opacity={0.7} clearcoat={1}/>
    </RoundedBox>
    <RoundedBox args={[1.2, 1.48, 0.52]} radius={0.12} smoothness={5} position={[0, -0.11, 0]}>
      <meshPhysicalMaterial color={color} roughness={0.18} metalness={0.08} transmission={0.15} thickness={0.28} clearcoat={0.8}/>
    </RoundedBox>
    <mesh position={[0, 0.87, 0]}><cylinderGeometry args={[0.2, 0.23, 0.28, 40]}/><meshStandardMaterial color="#641B2D" metalness={0.82} roughness={0.2}/></mesh>
    <mesh position={[0, 1.09, 0]}><cylinderGeometry args={[0.31, 0.29, 0.32, 48]}/><meshPhysicalMaterial color="#B98578" metalness={0.78} roughness={0.16} clearcoat={1}/></mesh>
    <mesh position={[0, 1.26, 0]}><cylinderGeometry args={[0.12, 0.14, 0.07, 32]}/><meshStandardMaterial color="#E8D6C5" metalness={0.72} roughness={0.17}/></mesh>
    <mesh position={[0, -0.03, 0.352]}><planeGeometry args={[0.88, 0.52]}/><meshBasicMaterial map={labelTexture} toneMapped={false}/></mesh>
    <mesh position={[0, 0.64, 0.36]}><boxGeometry args={[0.06, 0.035, 0.018]}/><meshStandardMaterial color="#fff5e7" emissive="#fff5e7" emissiveIntensity={0.18}/></mesh>
  </group>
}
