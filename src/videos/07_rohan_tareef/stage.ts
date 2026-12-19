import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {TOTAL, shotAt} from './timeline';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f: number): Stage {
  const s = shotAt(f), nm = s.name, lf = s.lf, P: PersonP[] = [];
  const extra: string[] = nm === 'bribe_deal' ? ['dim'] : nm === 'police_chase' ? ['night'] : [];
  if (['hook', 'paris_street', 'newspaper', 'idea_spark'].includes(nm)) {
    P.push({id: 'magee', who: 'magee', p: [0, 0, 0], rot: 0.15, act: nm === 'hook' ? 'wave' : 'idle', expr: nm === 'idea_spark' ? 'proud' : 'happy', talk: true, gaze: 'cam'});
    if (nm === 'paris_street') P.push({id: 'man', who: 'man', p: [1.5, 0, -0.8], rot: -0.3, act: 'walk', expr: 'neutral', talk: false, gaze: 'magee'});
  } else if (['forge_stamp', 'hotel_pitch', 'doubt', 'bribe_deal'].includes(nm)) {
    P.push({id: 'magee', who: 'magee', p: [-0.9, 0, -0.4], rot: 0.4, act: 'talk', expr: nm === 'bribe_deal' ? 'proud' : 'happy', talk: nm !== 'doubt', gaze: 'man'});
    P.push({id: 'man', who: 'man', p: [0.9, 0, -0.2], rot: -0.4, act: nm === 'bribe_deal' ? 'present' : 'think', expr: nm === 'doubt' || nm === 'bribe_deal' ? 'worried' : 'surprised', talk: false, gaze: 'magee'});
    if (nm === 'hotel_pitch') {
      P.push({id: 'youngman', who: 'youngman', p: [-2.1, 0, -1.2], rot: 0.6, act: 'idle', expr: 'surprised', talk: false, gaze: 'magee'});
      P.push({id: 'woman', who: 'woman', p: [2.1, 0, -1.2], rot: -0.6, act: 'idle', expr: 'neutral', talk: false, gaze: 'magee'});
    }
  } else if (nm === 'train_escape') {
    P.push({id: 'magee', who: 'magee', p: [0, 0.55, 0.2], rot: 0.2, act: 'wave', expr: 'happy', talk: true, gaze: 'cam'});
  } else if (nm === 'second_sale') {
    P.push({id: 'man', who: 'man', p: [-1.1, 0, -0.4], rot: 0.2, act: 'slump', expr: 'worried', talk: false, gaze: 'cam'});
    P.push({id: 'magee', who: 'magee', p: [0.9, 0, 0.2], rot: -0.2, act: 'talk', expr: 'proud', talk: true, gaze: 'cam'});
  } else {
    P.push({id: 'magee', who: 'magee', p: [0.6, 0, 0.3], rot: 0.8, act: 'walk', expr: 'surprised', talk: true, gaze: 'cam'});
    P.push({id: 'cop', who: 'cop', p: [-1.4, 0, -0.5], rot: 0.7, act: 'walk', expr: 'angry', talk: false, gaze: 'magee'});
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: f / 30, nStoryCars: 0};
}
