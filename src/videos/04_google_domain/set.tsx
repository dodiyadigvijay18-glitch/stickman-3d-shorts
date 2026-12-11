import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Town} from '../../engine/kits/downtown/town';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '04_google_domain/voice.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

function makeScreenTex(state: number): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 512; c.height = 320;
  const ctx = c.getContext('2d')!;
  const bgs = ['#ffffff', '#eef4ff', '#e6fffa', '#f0fff4', '#fffbea', '#fff5f5', '#fefcbf'];
  ctx.fillStyle = bgs[state] ?? '#ffffff'; ctx.fillRect(0, 0, 512, 320);
  ctx.strokeStyle = '#241726'; ctx.lineWidth = 8; ctx.strokeRect(4, 4, 504, 312);
  ctx.textAlign = 'center'; ctx.fillStyle = '#1a202c';
  if (state === 0) {
    ctx.font = 'bold 44px sans-serif'; ctx.fillText('Google.com', 256, 130);
    ctx.fillStyle = '#16a34a'; ctx.font = 'bold 64px sans-serif'; ctx.fillText('$12', 256, 220);
  } else if (state === 1) {
    ctx.font = 'bold 28px sans-serif'; ctx.fillText('Google Domains', 256, 80);
    ctx.strokeStyle = '#3182ce'; ctx.strokeRect(56, 130, 400, 64);
    ctx.font = 'bold 34px monospace'; ctx.fillText('google.com', 256, 174);
  } else if (state === 2) {
    ctx.fillStyle = '#16a34a'; ctx.font = 'bold 42px sans-serif'; ctx.fillText('AVAILABLE!', 256, 130);
    ctx.font = 'bold 58px sans-serif'; ctx.fillText('$12.00', 256, 210);
  } else if (state === 3) {
    ctx.fillStyle = '#15803d'; ctx.font = 'bold 42px sans-serif'; ctx.fillText('PAYMENT', 256, 130);
    ctx.fillText('SUCCESS ✓', 256, 195);
  } else if (state === 4) {
    ctx.fillStyle = '#1d4ed8'; ctx.font = 'bold 34px sans-serif'; ctx.fillText('OWNER:', 256, 110);
    ctx.fillStyle = '#111827'; ctx.font = 'bold 44px sans-serif'; ctx.fillText('SANMAY VED', 256, 175);
    ctx.fillStyle = '#dc2626'; ctx.font = 'bold 26px sans-serif'; ctx.fillText('! WEBMASTER ALERTS !', 256, 240);
  } else if (state === 5) {
    ctx.fillStyle = '#dc2626'; ctx.font = 'bold 44px sans-serif'; ctx.fillText('CANCELLED', 256, 140);
    ctx.fillStyle = '#111827'; ctx.font = 'bold 32px sans-serif'; ctx.fillText('REFUND: $12', 256, 210);
  } else {
    ctx.fillStyle = '#b7791f'; ctx.font = 'bold 34px sans-serif'; ctx.fillText('GOOGLE REWARD', 256, 120);
    ctx.fillStyle = '#15803d'; ctx.font = 'bold 48px sans-serif'; ctx.fillText('2X CHARITY!', 256, 200);
  }
  const tex = new THREE.CanvasTexture(c); tex.needsUpdate = true; return tex;
}

export const SetBefore: React.FC<P> = ({f, tod}) => {
  const t = f / 30;
  const scr = t < 11.6 ? 0 : t < 20.5 ? 1 : t < 25.6 ? 2 : t < 33.3 ? 3 : t < 43.9 ? 4 : t < 50.8 ? 5 : 6;
  const tex = useMemo(() => makeScreenTex(scr), [scr]);
  const showCard = t >= 27.3 && t < 33.3;
  const showAlerts = t >= 39.4 && t < 43.9;
  const showCharity = t >= 50.8;

  return (<>
    <Town tod={tod} />
    {/* Desk + Giant 3D Screen */}
    <group position={[0.65, 0, 5.1]} rotation={[0, -0.35, 0]}>
      <mesh position={[0, 0.72, 0]}><boxGeometry args={[1.4, 0.08, 0.75]} /><meshStandardMaterial color="#8b5a2b" /></mesh>
      <mesh position={[-0.6, 0.36, 0]}><boxGeometry args={[0.08, 0.72, 0.65]} /><meshStandardMaterial color="#5c3a21" /></mesh>
      <mesh position={[0.6, 0.36, 0]}><boxGeometry args={[0.08, 0.72, 0.65]} /><meshStandardMaterial color="#5c3a21" /></mesh>
      <mesh position={[0, 1.18, -0.1]}><boxGeometry args={[1.25, 0.8, 0.06]} /><meshStandardMaterial color="#1e293b" /></mesh>
      <mesh position={[0, 1.18, -0.06]}><planeGeometry args={[1.15, 0.72]} /><meshBasicMaterial map={tex} /></mesh>
    </group>
    {showCard && (
      <mesh position={[0.35, 1.05 + Math.sin(f * 0.2) * 0.08, 5.3]} rotation={[0.2, -0.3, 0.1]}>
        <boxGeometry args={[0.45, 0.28, 0.03]} /><meshStandardMaterial color="#eab308" />
      </mesh>
    )}
    {showAlerts && [0, 1, 2].map((i) => (
      <mesh key={i} position={[-0.8 + i * 0.75, 2.2 + Math.sin(f * 0.3 + i) * 0.12, 5.4]}>
        <sphereGeometry args={[0.16, 16, 16]} /><meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={0.6} />
      </mesh>
    ))}
    {showCharity && (
      <group position={[0.5, 0.9, 5.5]}>
        <mesh><boxGeometry args={[0.55, 0.45, 0.45]} /><meshStandardMaterial color="#2563eb" /></mesh>
        {t >= 57.0 && [0, 1, 2].map((i) => (
          <mesh key={i} position={[(i - 1) * 0.18, 0.4 + Math.sin(f * 0.25 + i) * 0.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.12, 0.12, 0.04, 16]} /><meshStandardMaterial color="#facc15" />
          </mesh>
        ))}
      </group>
    )}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
