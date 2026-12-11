import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'introduce $12 Google.com hook with glowing screen', keys: [
    K(R.hook, 'youngman', 'MS', 14, 4, 42, {push: 1.08}),
    K(4.85, 'youngman', 'MCU', -10, 3, 38, {move: 'arc', dur: 0.8, push: 1.12})]},
  {name: 'laptop', why: 'typing google.com into Google Domains', keys: [K(R.laptop, 'youngman', 'MS', 22, 6, 42, {push: 1.08})]},
  {name: 'available', why: 'shock at seeing Available $12', keys: [K(R.available, 'youngman', 'MCU', -16, 4, 38, {push: 1.14})]},
  {name: 'checkout', why: 'credit card tap and payment success', keys: [K(R.checkout, 'youngman', 'MS', 12, 5, 40, {push: 1.1})]},
  {name: 'owner', why: 'Sanmay becomes owner + webmaster alerts pop', keys: [K(R.owner, 'youngman', 'FS', -18, 6, 46, {push: 1.08})]},
  {name: 'cancel', why: 'order cancelled & $12 refund stamp', keys: [K(R.cancel, 'youngman', 'MCU', 10, 4, 38, {push: 1.12})]},
  {name: 'reward', why: 'Google banker doubles charity reward', keys: [K(R.reward, ['youngman', 'goldman'], 'FS', 14, 5, 44, {push: 1.08})]},
];
export const KICKS: Kick[] = [{t: 32.0, amp: 0.12, dur: 0.25}, {t: 46.2, amp: 0.18, dur: 0.35}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: 23.58, dur: 0.18}, {t: 32.0, dur: 0.2}, {t: 57.15, dur: 0.2}];
