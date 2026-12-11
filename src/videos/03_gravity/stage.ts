import {TOTAL, shotAt} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], Mt: MeterP[] = [];
  const t = f / 30;
  let lift = 0;
  if (t >= 11.9 && t < 49.9) lift = Math.min(3.4, (t - 11.9) * 0.28) + Math.sin(f * 0.08) * 0.15;
  if (t >= 49.9 && t < 55.5) lift = Math.max(0, 3.4 * (1 - Math.pow((t - 49.9) / 5.6, 2)));
  const K: CarP[] = [
    {p: [6.75, lift * 0.7, 9.45], ry: Math.PI, col: '#2f4f6a'},
    {p: [-6.75, lift * 0.5, 9.45], ry: Math.PI, col: '#a8443a'},
  ];
  const wind = t >= 31.7 && t < 42.6;
  const slamDone = t >= 55.5;
  P.push({
    who: 'youngman',
    p: [-0.4, lift, 7.4],
    ...seq(lf, [[0, t < 11.9 ? 'present' : slamDone ? 'tired' : 'shrug', t < 11.9 ? 'proud' : wind || t >= 42.6 ? 'shock' : 'surprised']]),
    sweat: wind || t >= 42.6,
    gaze: 'cam',
  });
  P.push({who: 'woman', p: [1.1, lift * 0.85, 7.8], act: t < 11.9 ? 'idle' : slamDone ? 'slump' : 'wave', expr: t < 11.9 ? 'happy' : 'shock', bg: true});
  P.push({who: 'oldman', p: [-1.8, lift * 0.65, 8.1], act: t < 11.9 ? 'idle' : slamDone ? 'tired' : 'lookSide', expr: t < 11.9 ? 'neutral' : 'worried', bg: true});
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 12 + f / 30 / 120, nStoryCars: K.length};
}
