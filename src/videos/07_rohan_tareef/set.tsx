import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {shotAt, type Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '06_victor_lustig/voice.wav', bed: null};
export const useSetData = () => useMats();
const useSignTex = (k: string, bg: string, fg: string, l1: string, l2: string) => useMemo(() => {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256;
  const g = c.getContext('2d')!; g.fillStyle = bg; g.fillRect(0, 0, 512, 256);
  g.strokeStyle = '#241726'; g.lineWidth = 14; g.strokeRect(10, 10, 492, 236);
  g.fillStyle = fg; g.font = 'bold 42px sans-serif'; g.textAlign = 'center';
  g.fillText(l1, 256, 110); g.font = 'bold 32px sans-serif'; g.fillText(l2, 256, 175);
  return new THREE.CanvasTexture(c);
}, [k]);
const Box: React.FC<{p: [number, number, number]; s: [number, number, number]; c: string; r?: [number, number, number]}> = ({p, s, c, r}) => (
  <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={s} /><meshToonMaterial color={c} /></mesh>
);
const Eiffel3D: React.FC<{p: [number, number, number]}> = ({p}) => (
  <group position={p}>
    <Box p={[-0.9, 1.4, 0.9]} s={[0.35, 3.0, 0.35]} c="#8c6d46" r={[0.18, 0, -0.18]} /><Box p={[0.9, 1.4, 0.9]} s={[0.35, 3.0, 0.35]} c="#8c6d46" r={[0.18, 0, 0.18]} />
    <Box p={[-0.9, 1.4, -0.9]} s={[0.35, 3.0, 0.35]} c="#8c6d46" r={[-0.18, 0, -0.18]} /><Box p={[0.9, 1.4, -0.9]} s={[0.35, 3.0, 0.35]} c="#8c6d46" r={[-0.18, 0, 0.18]} />
    <Box p={[0, 2.8, 0]} s={[1.8, 0.25, 1.8]} c="#6e5332" /><Box p={[0, 4.6, 0]} s={[1.1, 3.5, 1.1]} c="#8c6d46" />
    <Box p={[0, 6.4, 0]} s={[1.2, 0.25, 1.2]} c="#6e5332" />
    <mesh position={[0, 8.6, 0]} castShadow><coneGeometry args={[0.45, 4.2, 8]} /><meshToonMaterial color="#8c6d46" /></mesh>
  </group>
);
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f}) => {
  const s = shotAt(f), nm = s.name;
  const tagT = useSignTex('tag', '#fbf3e0', '#b2391f', 'FOR SALE!', '7,000 TON IRON');
  const newsT = useSignTex('n1', '#f4ead6', '#241726', 'EIFFEL TOWER RUSTING!', 'REPAIR TOO EXPENSIVE');
  const news2T = useSignTex('n2', '#f4ead6', '#b2391f', 'SOLD AGAIN!', 'POLICE HUNT CON MAN');
  const isHotel = ['forge_stamp', 'hotel_pitch', 'doubt', 'bribe_deal'].includes(nm);
  return (<group>
    <hemisphereLight args={['#ffd9a0', '#2b3648', 0.55]} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow><planeGeometry args={[48, 48]} /><meshToonMaterial color={nm === 'police_chase' ? '#252b36' : isHotel ? '#5c4028' : '#7a7467'} /></mesh>
    {!isHotel && nm !== 'train_escape' && <Eiffel3D p={[0, 0, -9.5]} />}
    {nm === 'hook' && <mesh position={[0.55, 1.35, 0.45]}><planeGeometry args={[0.9, 0.55]} /><meshBasicMaterial map={tagT} /></mesh>}
    {nm === 'newspaper' && <mesh position={[0, 1.45, 0.55]}><planeGeometry args={[1.2, 0.7]} /><meshBasicMaterial map={newsT} /></mesh>}
    {nm === 'idea_spark' && <><pointLight position={[0, 2.2, 0.2]} color="#ffd32a" intensity={3.5} distance={6} /><mesh position={[0, 2.25, 0]}><sphereGeometry args={[0.25, 12, 12]} /><meshBasicMaterial color="#ffd32a" /></mesh></>}
    {isHotel && <group><pointLight position={[0, 3.2, -0.5]} color="#ffbe76" intensity={3.5} distance={10} /><Box p={[0, 2.4, -5.5]} s={[14, 4.8, 0.3]} c="#7d3b2e" /><Box p={[0, 0.75, -0.4]} s={[2.6, 0.14, 1.4]} c="#52321c" /><Box p={[0.15, 0.95, 0.2]} s={[0.6, 0.35, 0.4]} c="#3d2616" /></group>}
    {nm === 'train_escape' && <group position={[0, 0, -0.8]}><Box p={[0, 0.1, 0]} s={[16, 0.12, 1.4]} c="#4a4339" /><mesh position={[0, 1.1, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.7, 0.7, 3.6, 16]} /><meshToonMaterial color="#241726" /></mesh><mesh position={[-1.2, 2.0, 0]}><cylinderGeometry args={[0.2, 0.25, 0.8, 12]} /><meshToonMaterial color="#b2391f" /></mesh>{[0, 1, 2].map(i => <mesh key={i} position={[-1.2 + ((f * 0.12 + i * 0.8) % 2.4), 2.6 + i * 0.45, 0]}><sphereGeometry args={[0.3 + i * 0.1, 10, 10]} /><meshToonMaterial color="#eef3f8" /></mesh>)}</group>}
    {nm === 'second_sale' && <mesh position={[0, 1.5, 0.7]}><planeGeometry args={[1.25, 0.72]} /><meshBasicMaterial map={news2T} /></mesh>}
    {nm === 'police_chase' && <group position={[-2.8, 0, -2.5]}><Box p={[0, 0.6, 0]} s={[2.4, 0.9, 1.3]} c="#1e2b45" /><Box p={[0, 1.2, 0]} s={[0.35, 0.2, 0.5]} c={f % 8 < 4 ? '#ff3b30' : '#3b82f6'} /></group>}
  </group>);
};
export const SetAfter: React.FC<P> = () => null;
