import {TOTAL, shotAt} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  const extra: string[] = [];
  switch (s.name) {
    case 'hook':
      P.push({who: 'goldman', p: [-0.4, 2.2, 0.2], ry: 0.4, act: 'shrug', expr: 'shock', gaze: 'cam'});
      P.push({who: 'youngman', p: [0.5, 1.5, -0.4], ry: 0, act: 'pull', expr: 'worried', gaze: [-0.4, 2.2, 0.2]});
      break;
    case 'gate':
      P.push({who: 'goldman', p: [-0.35, 1.5, -0.3], act: 'talk', expr: 'happy', talk: true, gaze: 'cam'});
      P.push({who: 'youngman', p: [0.45, 1.5, -0.3], act: 'idle', expr: 'happy', gaze: [-0.35, 1.5, -0.3]});
      P.push({who: 'man', p: [-2.4, 0, 2.4], ry: 1.2, act: 'wave', expr: 'happy'});
      P.push({who: 'woman', p: [2.2, 0, 2.2], ry: -0.9, act: 'walk', expr: 'neutral'});
      break;
    case 'blowout':
      P.push({who: 'goldman', p: [-0.4, 1.5 + Math.min(0.7, lf / 35), -0.3 + lf * 0.015], ry: 0.2, act: 'shrug', expr: 'shock', gaze: 'cam'});
      P.push({who: 'youngman', p: [0.45, 1.5, -0.3], ...seq(lf, [[0, 'pull', 'shock'], [25, 'pull', 'worried']]), gaze: [-0.4, 2.1, 0.2]});
      break;
    case 'wind':
      P.push({who: 'goldman', p: [-0.4, 2.2, 0.4], ry: 0.6, act: 'slump', expr: 'shock', gaze: 'cam'});
      P.push({who: 'youngman', p: [0.45, 1.5, -0.3], act: 'pull', expr: 'worried'});
      break;
    case 'cabin_grab':
      P.push({who: 'man', p: [-0.2, 1.5, -1.6 + Math.min(1.1, lf * 0.03)], ry: 0, ...seq(lf, [[0, 'walk', 'worried'], [30, 'pull', 'rage']]), gaze: [-0.4, 2.1, 0.3]});
      P.push({who: 'goldman', p: [-0.4, 2.2, 0.3], ry: 0.4, act: 'slump', expr: 'worried'});
      P.push({who: 'woman', p: [-1.1, 1.2, -3.0], act: 'shrug', expr: 'worried'});
      P.push({who: 'grandma', p: [1.1, 1.2, -3.2], act: 'slump', expr: 'sad'});
      break;
    case 'limp':
      P.push({who: 'goldman', p: [-0.5, 2.1, 0.2], ry: 1.1, act: 'slump', expr: 'closed'});
      P.push({who: 'man', p: [-0.2, 1.5, -0.5], act: 'pull', expr: 'tired', gaze: [-0.5, 2.1, 0.2]});
      P.push({who: 'youngman', p: [0.45, 1.5, -0.3], act: 'pull', expr: 'worried'});
      break;
    case 'copilot':
      P.push({who: 'man', p: [-0.25, 1.5, -0.5], act: 'talk', expr: 'worried', talk: true, gaze: [0.45, 1.5, -0.3]});
      P.push({who: 'youngman', p: [0.45, 1.5, -0.3], ...seq(lf, [[0, 'pull', 'angry'], [35, 'point', 'rage']]), talk: true, gaze: 'cam'});
      P.push({who: 'shopper2', p: [1.1, 1.2, -2.8], act: 'shrug', expr: 'worried'});
      break;
    case 'engine':
      P.push({who: 'goldman', p: [-0.5, 2.1, 0.2], ry: 1.1, act: 'slump', expr: 'closed'});
      P.push({who: 'man', p: [-0.2, 1.5, -0.5], act: 'pull', expr: 'worried'});
      break;
    case 'landing':
      P.push({who: 'youngman', p: [0.45, 1.5, -0.3], act: 'pull', expr: 'worried', gaze: 'cam'});
      P.push({who: 'man', p: [-0.2, 1.5, -0.5], act: 'pull', expr: 'tired'});
      P.push({who: 'woman', p: [-2.6, 0, 2.8], ry: 0.8, act: 'wave', expr: 'worried'});
      P.push({who: 'shopper2', p: [2.8, 0, 2.5], ry: -0.7, act: 'point', expr: 'surprised'});
      break;
    case 'hangar':
      extra.push('sepia');
      P.push({who: 'magee', p: [0, 0, 0.2], ...seq(lf, [[0, 'think', 'smirk'], [45, 'point', 'surprised']]), talk: true, gaze: [0, 0.9, -0.8]});
      P.push({who: 'man', p: [-2.2, 0, 1.5], ry: 1.1, act: 'walk', expr: 'neutral'});
      break;
    case 'finale':
      P.push({who: 'goldman', p: [0, 0, 0.6], ...seq(lf, [[0, 'present', 'proud'], [60, 'cheer', 'happy']]), talk: true, gaze: 'cam'});
      P.push({who: 'youngman', p: [-1.1, 0, 0.2], act: 'cheer', expr: 'happy', gaze: [0, 0, 0.6]});
      P.push({who: 'man', p: [1.1, 0, 0.2], act: 'cheer', expr: 'happy', gaze: [0, 0, 0.6]});
      P.push({who: 'woman', p: [-2.2, 0, -0.6], act: 'wave', expr: 'happy'});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra, cars: K, meters: Mt, things: {}, clock: 8.3 + f / 30 / 120, nStoryCars: 0};
}
