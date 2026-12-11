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
  if (t >= 11.9 && t < 49.9) lift = Math.min(3.2, (t - 11.9) * 0.28) + Math.sin(f * 0.11) * 0.18;
  if (t >= 49.9 && t < 55.4) lift = Math.max(0, 3.2 * (1 - Math.pow((t - 49.9) / 5.5, 2.2)));
  const K: CarP[] = [
    {p: [2.2, 0, 5.2], ry: Math.PI * 0.85, col: '#2f4f6a'},
    {p: [-2.4, 0, 4.6], ry: Math.PI * 1.1, col: '#a8443a'},
  ];
  const wind = t >= 31.7 && t < 42.6;
  const slamDone = t >= 55.4;
  const heroAct = t < 3.5 ? 'present' : t < 9.7 ? 'point' : t < 11.9 ? 'walk' : t < 20.8 ? 'eureka' : t < 31.7 ? 'shrug' : t < 49.9 ? 'pull' : slamDone ? 'slump' : 'tired';
  const heroExpr = t < 11.9 ? 'proud' : wind || t >= 42.6 ? 'shock' : slamDone ? 'worried' : 'surprised';
  const walkX = t >= 9.7 && t < 11.9 ? -0.4 + (t - 9.7) * 0.25 : 0.15;
  P.push({
    who: 'youngman',
    p: [walkX, lift, 5.4],
    ...seq(lf, [[0, heroAct, heroExpr]]),
    talk: true,
    sweat: wind || t >= 42.6,
    gaze: 'cam',
  });
  P.push({who: 'woman', p: [1.5, lift * 0.85, 6.2], act: t < 11.9 ? 'talk' : slamDone ? 'slump' : 'wave', expr: t < 11.9 ? 'happy' : 'shock', gaze: [walkX, lift + 1.5, 5.4]});
  P.push({who: 'magee', p: [-1.4, lift * 0.7, 6.4], act: t < 11.9 ? 'lookSide' : slamDone ? 'tired' : 'eureka', expr: t < 11.9 ? 'smug' : 'shock', bg: true});
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 12 + f / 30 / 120, nStoryCars: K.length};
}
