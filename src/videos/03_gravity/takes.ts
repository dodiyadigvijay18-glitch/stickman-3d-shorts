import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'casual street setup, push in on 6th second warning', keys: [
    K(R.hook, ['youngman', 'woman'], 'FS', 18, 6, 44, {push: 1.08}),
    K(6.86, 'youngman', 'MCU', -12, 3, 40, {move: 'arc', dur: 0.9, push: 1.12})]},
  {name: 'zero_g', why: 'gravity drops to zero, reveal floating crowd and cars', keys: [
    K(R.zero_g, 'youngman', 'MS', 15, 4, 42, {push: 1.05}),
    K(14.5, ['youngman', 'woman', 'oldman'], 'FS', -20, 10, 48, {move: 'arc', dur: 1.2, push: 1.06})]},
  {name: 'float_up', why: 'rising higher above street', keys: [K(R.float_up, 'youngman', 'MS', 22, 12, 46, {push: 1.08})]},
  {name: 'wind', why: 'supersonic air rush', keys: [K(R.wind, ['youngman', 'woman'], 'MCU', -24, 6, 44, {push: 1.1})]},
  {name: 'twist', why: 'dramatic push-in before 6th second slam', keys: [K(R.twist, 'youngman', 'CU', 8, 10, 38, {push: 1.15})]},
  {name: 'slam', why: 'gravity snaps back ON, plummet to ground', keys: [K(R.slam, ['youngman', 'woman'], 'FS', -15, 4, 46, {push: 1.05})]},
  {name: 'outro', why: 'dazed aftermath on sidewalk', keys: [K(R.outro, 'youngman', 'MCU', 12, 3, 40, {push: 1.08})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
