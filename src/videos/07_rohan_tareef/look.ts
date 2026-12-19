import type {Tod} from '../../engine/look/look';
export const STORE_FX = false;
export const TOD: [number, Tod][] = [
  [0, 'day'],
  [20.0, 'day'],
  [44.4, 'golden'],
  [49.6, 'workshop'],
  [54.9, 'day'],
];
export const INTERIOR = {
  shots: ['hangar'],
  centre: [0, 0] as [number, number],
  pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.6, -1.2] as [number, number, number],
  lampPt: [0, 2.4, -1.2] as [number, number, number],
  cool: [0, 2.2, 1.5] as [number, number, number],
  warm: [0, 2.6, -1.2] as [number, number, number],
};
export const MOOD = (f: number) => (f >= 1488 && f < 1647 ? 0.65 : 0);
