import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '03_gravity/voice.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({f, st, tod}) => {
  const t = f / 30;
  let lift = 0;
  if (t >= 11.9 && t < 49.9) lift = Math.min(3.2, (t - 11.9) * 0.28);
  if (t >= 49.9 && t < 55.4) lift = Math.max(0, 3.2 * (1 - Math.pow((t - 49.9) / 5.5, 2.2)));
  const tilt = lift > 0.1 ? Math.sin(f * 0.07) * 0.25 : 0;
  const showEarth = t >= 14.2 && t < 21.0;
  const showWater = t >= 22.0 && t < 56.2;
  const waterY = t < 49.9 ? Math.min(1.1, (t - 22.0) * 0.08) : Math.max(-0.5, 1.1 - (t - 49.9) * 0.3);

  return (<>
    <Town tod={tod} />
    <StreetClock hours={st.clock} />
    {st.cars.map((c, i) => (
      <group key={i} position={[0, lift * (i === 0 ? 0.85 : 0.65), 0]} rotation={[tilt * (i === 0 ? 1 : -1), 0, tilt * 0.7]}>
        <Car c={c} />
      </group>
    ))}
    {showEarth && (
      <group position={[0, 3.6, -2.5]} rotation={[0.2, f * 0.15, 0.3]}>
        <mesh><sphereGeometry args={[1.3, 24, 24]} /><meshStandardMaterial color="#1d6fd6" /></mesh>
        <mesh position={[0.4, 0.3, 0.9]}><sphereGeometry args={[0.55, 12, 12]} /><meshStandardMaterial color="#38a169" /></mesh>
        <mesh position={[-0.5, -0.2, 0.8]}><sphereGeometry args={[0.45, 12, 12]} /><meshStandardMaterial color="#38a169" /></mesh>
      </group>
    )}
    {showWater && (
      <mesh position={[0, waterY, 5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[28, 28]} />
        <meshStandardMaterial color="#1e90ff" transparent opacity={0.55} />
      </mesh>
    )}
    {lift > 0.2 && [0, 1, 2, 3, 4].map((i) => (
      <mesh key={i} position={[(i - 2) * 1.4, lift * 0.9 + Math.sin(f * 0.1 + i) * 0.4, 3.2 + (i % 2)]} rotation={[f * 0.05 + i, f * 0.04, 0]}>
        <boxGeometry args={[0.35, 0.35, 0.35]} />
        <meshStandardMaterial color={i % 2 === 0 ? '#c05621' : '#718096'} />
      </mesh>
    ))}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
