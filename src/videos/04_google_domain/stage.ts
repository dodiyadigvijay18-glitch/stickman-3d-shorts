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
  const act = t < 11.6 ? 'present' : t < 20.5 ? 'point' : t < 25.6 ? 'eureka' : t < 33.3 ? 'bounce' : t < 43.9 ? 'cheer' : t < 50.8 ? 'slump' : 'proud';
  const expr = t < 11.6 ? 'smirk' : t < 20.5 ? 'neutral' : t < 33.3 ? 'shock' : t < 43.9 ? 'grin' : t < 50.8 ? 'sad' : 'happy';
  P.push({who: 'youngman', p: [-0.35, 0, 5.4], ...seq(lf, [[0, act, expr]]), talk: true, sweat: t >= 39.4 && t < 43.9, gaze: t < 11.6 || t >= 50.8 ? 'cam' : [0.55, 1.1, 5.2]});
  if (t >= 50.8) P.push({who: 'goldman', p: [1.3, 0, 5.5], act: 'present', expr: 'proud', gaze: [-0.35, 1.4, 5.4]});
  P.push({who: 'woman', p: [-2.1, 0, 7.6], act: 'walk', expr: 'neutral', bg: true});
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: [], meters: Mt, things: {}, clock: t < 50.8 ? 23.5 : 10, nStoryCars: 0};
}
