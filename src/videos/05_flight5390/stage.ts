import {TOTAL, shotAt} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [];
  const extra: string[] = [];
  switch (s.name) {
    case 'hook':
      P.push({who: 'cop', p: [-0.4, 1.5, 0.3], ry: 0.5, act: 'shrug', expr: 'surprised', gaze: 'cam'});
      P.push({who: 'shopper2', p: [0.55, 1.3, -0.4], act: 'pull', expr: 'worried', gaze: [-0.4, 1.5, 0.3]});
      break;
    case 'gate':
      P.push({who: 'cop', p: [-0.8, 0, 1.2], act: 'talk', expr: 'happy', talk: true, gaze: 'cam'});
      P.push({who: 'shopper2', p: [0.8, 0, 1.2], act: 'idle', expr: 'happy', gaze: [-0.8, 0, 1.2]});
      P.push({who: 'man', p: [-2.2, 0, 1.8], ry: 1.0, act: 'wave', expr: 'happy'});
      P.push({who: 'woman', p: [2.2, 0, 1.8], ry: -0.9, act: 'walk', expr: 'neutral'});
      break;
    case 'blowout':
      P.push({who: 'cop', p: [-0.4, 1.3 + Math.min(0.4, lf / 40), -0.2 + lf * 0.015], ry: 0.3, act: 'shrug', expr: 'surprised', gaze: 'cam'});
      P.push({who: 'shopper2', p: [0.55, 1.3, -0.4], ...seq(lf, [[0, 'pull', 'surprised'], [25, 'pull', 'worried']]), gaze: [-0.4, 1.5, 0.3]});
      break;
    case 'wind':
      P.push({who: 'cop', p: [-0.4, 1.6, 0.4], ry: 0.7, act: 'slump', expr: 'surprised', gaze: 'cam'});
      P.push({who: 'shopper2', p: [0.55, 1.3, -0.4], act: 'pull', expr: 'worried'});
      break;
    case 'cabin_grab':
      P.push({who: 'man', p: [-0.2, 1.3, -1.2 + Math.min(1.0, lf * 0.03)], ...seq(lf, [[0, 'walk', 'worried'], [28, 'pull', 'angry']]), gaze: [-0.4, 1.6, 0.3]});
      P.push({who: 'cop', p: [-0.4, 1.6, 0.3], ry: 0.4, act: 'slump', expr: 'worried'});
      P.push({who: 'woman', p: [-1.1, 1.1, -2.2], act: 'shrug', expr: 'worried'});
      P.push({who: 'grandma', p: [1.1, 1.1, -2.4], act: 'slump', expr: 'sad'});
      break;
    case 'limp':
      P.push({who: 'cop', p: [-0.5, 1.5, 0.2], ry: 1.0, act: 'slump', expr: 'closed'});
      P.push({who: 'man', p: [-0.2, 1.3, -0.5], act: 'pull', expr: 'tired', gaze: [-0.5, 1.5, 0.2]});
      P.push({who: 'shopper2', p: [0.55, 1.3, -0.4], act: 'pull', expr: 'worried'});
      break;
    case 'copilot':
      P.push({who: 'man', p: [-0.35, 1.3, -0.3], act: 'talk', expr: 'worried', talk: true, gaze: [0.55, 1.3, -0.3]});
      P.push({who: 'shopper2', p: [0.55, 1.3, -0.3], ...seq(lf, [[0, 'pull', 'angry'], [35, 'point', 'angry']]), talk: true, gaze: 'cam'});
      P.push({who: 'youngwoman', p: [1.1, 1.1, -2.2], act: 'shrug', expr: 'worried'});
      break;
    case 'engine':
      P.push({who: 'cop', p: [-0.5, 1.6, 0.2], ry: 1.0, act: 'slump', expr: 'closed'});
      P.push({who: 'man', p: [-0.2, 1.3, -0.5], act: 'pull', expr: 'worried'});
      break;
    case 'landing':
      P.push({who: 'shopper2', p: [0.5, 1.3, -0.3], act: 'pull', expr: 'worried', gaze: 'cam'});
      P.push({who: 'man', p: [-0.3, 1.3, -0.5], act: 'pull', expr: 'tired'});
      P.push({who: 'woman', p: [-2.4, 0, 2.2], ry: 0.7, act: 'wave', expr: 'worried'});
      P.push({who: 'youngman', p: [2.4, 0, 2.2], ry: -0.7, act: 'point', expr: 'surprised'});
      break;
    case 'hangar':
      extra.push('sepia');
      P.push({who: 'magee', p: [0, 0, 0.3], ...seq(lf, [[0, 'think', 'smirk'], [45, 'point', 'surprised']]), talk: true, gaze: [0, 0.9, -0.8]});
      P.push({who: 'man', p: [-2.0, 0, 1.2], ry: 1.1, act: 'walk', expr: 'neutral'});
      break;
    case 'finale':
      P.push({who: 'cop', p: [0, 0, 0.8], ...seq(lf, [[0, 'present', 'proud'], [60, 'cheer', 'happy']]), talk: true, gaze: 'cam'});
      P.push({who: 'shopper2', p: [-1.1, 0, 0.5], act: 'cheer', expr: 'happy', gaze: [0, 0, 0.8]});
      P.push({who: 'man', p: [1.1, 0, 0.5], act: 'cheer', expr: 'happy', gaze: [0, 0, 0.8]});
      P.push({who: 'woman', p: [-2.2, 0, -0.2], act: 'wave', expr: 'happy'});
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 8.3 + f / 30 / 120, nStoryCars: 0};
}
