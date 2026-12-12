import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {shotAt, type Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '05_flight5390/voice.wav', bed: null};
export const useSetData = () => useMats();
function useSignTex(key: string, bg: string, fg: string, l1: string, l2: string) {
  return useMemo(() => {
    const c = document.createElement('canvas'); c.width = 512; c.height = 256;
    const g = c.getContext('2d')!; g.fillStyle = bg; g.fillRect(0, 0, 512, 256);
    g.strokeStyle = '#241726'; g.lineWidth = 14; g.strokeRect(10, 10, 492, 236);
    g.fillStyle = fg; g.font = 'bold 46px sans-serif'; g.textAlign = 'center';
    g.fillText(l1, 256, 110); g.font = 'bold 34px sans-serif'; g.fillText(l2, 256, 175);
    return new THREE.CanvasTexture(c);
  }, [key]);
}
const Box: React.FC<{p: [number, number, number]; s: [number, number, number]; c: string; r?: [number, number, number]}> = ({p, s, c, r}) => (
  <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={s} /><meshToonMaterial color={c} /></mesh>
);
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f}) => {
  const s = shotAt(f), nm = s.name, lf = s.lf;
  const alt = nm === 'landing' ? '3,200 FT' : nm === 'gate' ? '0 FT • GATE' : '17,300 FT';
  const gateTex = useSignTex('gate', '#f4ead6', '#241726', 'BIRMINGHAM → MALAGA', 'BA FLIGHT 5390');
  const gaugeTex = useSignTex('g_' + alt, '#1e2b3c', '#5ce1e6', 'ALT: ' + alt, nm === 'landing' ? 'TIMER 20:00' : '300 MPH WIND');
  const boltTex = useSignTex('bolt', '#fbf3e0', '#b2391f', 'WRONG BOLT: -0.66mm', 'A211-7D REQUIRED');
  const newsTex = useSignTex('news', '#f4ead6', '#241726', 'MIRACLE AT 17,000 FT!', 'PILOT SURVIVES & FLIES');
  const inSky = ['hook', 'blowout', 'wind', 'limp', 'engine'].includes(nm);
  const inCabin = ['cabin_grab', 'copilot'].includes(nm);
  const onRunway = ['gate', 'landing', 'finale'].includes(nm);
  const spin = f * 0.45;
  return (<group>
    {inSky && <group>
      <Box p={[0, 1.0, -0.5]} s={[2.4, 2.2, 8.5]} c="#e8eef5" />
      <Box p={[-3.2, 1.3, -1.5]} s={[5.2, 0.2, 1.8]} c="#cfd9e6" />
      <Box p={[3.2, 1.3, -1.5]} s={[5.2, 0.2, 1.8]} c="#cfd9e6" />
      <mesh position={[-2.6, 1.1, -1.8]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.55, 0.55, 1.4, 16]} /><meshToonMaterial color="#2a5f9a" /></mesh>
      <mesh position={[-2.6, 1.1, -1.05]} rotation={[0, 0, spin]}><boxGeometry args={[0.9, 0.12, 0.08]} /><meshToonMaterial color="#241726" /></mesh>
      {nm === 'engine' && <Box p={[-1.5, 1.6, -0.8]} s={[2.4, 0.12, 0.12]} c="#d0532f" r={[0, 0, 0.35]} />}
      {[0, 1, 2, 3].map(i => <Box key={i} p={[(i - 1.5) * 3.5, 3.2 - (i % 2), -8 + ((f * 0.18 + i * 4) % 14)]} s={[2.2, 0.6, 1.6]} c="#fbf3e0" />)}
      {(nm === 'hook' || nm === 'blowout') && [0, 1, 2].map(i => <Box key={i} p={[-0.5 + i * 0.35, 2.3 + (lf % 20) * 0.04, 0.8 + (lf % 15) * 0.08]} s={[0.14, 0.14, 0.03]} c="#9ad9ea" r={[lf * 0.1, i, 0]} />)}
    </group>}
    {(inSky || inCabin) && <group>
      <Box p={[0, 1.1, -1.5]} s={[2.3, 0.15, 6.2]} c="#3d4a66" />
      <Box p={[0, 2.2, 0.72]} s={[1.4, 0.48, 0.12]} c="#2f3a4f" />
      <mesh position={[0, 2.2, 0.79]}><planeGeometry args={[1.1, 0.38]} /><meshBasicMaterial map={gaugeTex} /></mesh>
      {inCabin && [-2.4, -3.2].map(z => <group key={z}><Box p={[-0.9, 1.0, z]} s={[0.7, 0.55, 0.6]} c="#2a5f9a" /><Box p={[0.9, 1.0, z]} s={[0.7, 0.55, 0.6]} c="#2a5f9a" /></group>)}
    </group>}
    {onRunway && <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow><planeGeometry args={[40, 40]} /><meshToonMaterial color="#4a4e5a" /></mesh>
      <Box p={[0, 1.6, -2.5]} s={[3.2, 2.6, 10.0]} c="#f4ead6" />
      <Box p={[-3.8, 1.9, -2.8]} s={[5.0, 0.25, 2.0]} c="#cfd9e6" />
      <Box p={[0, 3.3, -4.0]} s={[3.6, 1.6, 0.2]} c="#2a5f9a" />
      <mesh position={[0, 3.3, -3.88]}><planeGeometry args={[3.3, 1.3]} /><meshBasicMaterial map={nm === 'finale' ? newsTex : gateTex} /></mesh>
      {nm === 'landing' && <Box p={[3.4, 0.8, 1.5]} s={[1.8, 1.2, 3.2]} c="#c8432a" />}
      {nm === 'finale' && <mesh position={[0, 1.6, 0.8]}><planeGeometry args={[1.2, 0.65]} /><meshBasicMaterial map={newsTex} /></mesh>}
    </group>}
    {nm === 'hangar' && <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow><planeGeometry args={[24, 24]} /><meshToonMaterial color="#5c5346" /></mesh>
      <Box p={[0, 2.5, -3.5]} s={[12, 5, 0.3]} c="#6b5240" />
      <Box p={[0, 0.8, -0.9]} s={[2.2, 0.12, 1.0]} c="#8a5a32" />
      <mesh position={[0, 1.65, -1.2]}><planeGeometry args={[1.7, 0.85]} /><meshBasicMaterial map={boltTex} /></mesh>
      <mesh position={[-0.25, 0.96, -0.9]} castShadow><cylinderGeometry args={[0.09, 0.09, 0.26, 12]} /><meshToonMaterial color="#3f9a8c" /></mesh>
      <mesh position={[0.25, 0.94, -0.9]} castShadow><cylinderGeometry args={[0.055, 0.055, 0.20, 12]} /><meshToonMaterial color="#c8432a" /></mesh>
    </group>}
  </group>);
};
export const SetAfter: React.FC<P> = () => null;
