import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'street intro, punch in on 6th second warning', keys: [
    K(R.hook, ['youngman', 'woman'], 'FS', 14, 6, 44, {push: 1.08}),
    K(6.86, 'youngman', 'MCU', -14, 3, 38, {move: 'arc', dur: 0.8, push: 1.14})]},
  {name: 'zero_g', why: 'walk then sudden zero-G liftoff + globe reveal', keys: [
    K(R.zero_g, 'youngman', 'MS', 10, 4, 42, {push: 1.06}),
    K(14.5, ['youngman', 'woman', 'magee'], 'FS', -18, 12, 50, {move: 'arc', dur: 1.1, push: 1.06})]},
  {name: 'float_up', why: 'wide shot showing floating cars, water, and people', keys: [
    K(R.float_up, ['youngman', 'woman'], 'FS', 24, 14, 52, {push: 1.08})]},
  {name: 'wind', why: 'supersonic wind whipping past characters', keys: [
    K(R.wind, 'youngman', 'MCU', -26, 8, 42, {push: 1.12})]},
  {name: 'twist', why: 'dramatic tight close-up before gravity returns', keys: [
    K(R.twist, 'youngman', 'CU', 8, 10, 36, {push: 1.18})]},
  {name: 'slam', why: 'plummet down with cars and debris', keys: [
    K(R.slam, ['youngman', 'woman'], 'FS', -16, 4, 48, {push: 1.05})]},
  {name: 'outro', why: 'dazed aftermath on road', keys: [
    K(R.outro, 'youngman', 'MCU', 12, 3, 40, {push: 1.08})]},
];
export const KICKS: Kick[] = [{t: 55.4, amp: 0.22, dur: 0.45}, {t: 11.9, amp: 0.12, dur: 0.3}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: 11.9, dur: 0.2}, {t: 55.4, dur: 0.25}];
