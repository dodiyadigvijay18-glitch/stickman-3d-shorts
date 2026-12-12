import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  gauges: [[0.0, 2.0, 0.6], 0.8],
  jetEngine: [[-2.2, 1.3, -1.2], 1.3],
  boltBench: [[0.0, 1.0, -0.8], 1.0],
  newspaper: [[0.0, 1.6, 0.9], 1.0],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'captain hanging out cockpit window', keys: [
    K(R.hook, ['cop', 'shopper2'], 'FS', 32, 10, 44, {push: 1.10, dof: 2}),
    K(R.hook + 3.0, 'cop', 'MCU', -28, 8, 40, {move: 'arc', dur: 0.9, push: 1.08, dof: 2})]},
  {name: 'gate', why: 'Birmingham airport takeoff crew', keys: [
    K(R.gate, ['cop', 'shopper2'], 'FS', 20, 10, 44, {track: 0, smooth: 0, push: 1.08, dof: 2}),
    K(R.gate + 2.5, 'cop', 'MS', -15, 6, 40, {move: 'arc', dur: 0.8, push: 1.08, dof: 2})]},
  {name: 'blowout', why: 'windshield shatters in cockpit', keys: [
    K(R.blowout, ['cop', 'shopper2'], 'FS', 18, 8, 42, {track: 0, smooth: 0, push: 1.12, dof: 2}),
    K(R.blowout + 3.0, 'cop', 'MCU', -25, 8, 40, {move: 'arc', dur: 0.8, push: 1.08, dof: 2})]},
  {name: 'wind', why: 'icy slipstream outside fuselage', keys: [
    K(R.wind, 'cop', 'MCU', -40, 8, 40, {track: 0, smooth: 0, push: 1.10, dof: 2})]},
  {name: 'cabin_grab', why: 'attendant runs & grabs legs', keys: [
    K(R.cabin_grab, ['man', 'woman', 'grandma'], 'FS', 15, 10, 44, {track: 0, smooth: 0, push: 1.08, dof: 2}),
    K(R.cabin_grab + 1.5, 'man', 'MCU', -18, 6, 40, {move: 'push', dur: 0.6, push: 1.10, dof: 2})]},
  {name: 'limp', why: 'captain slumped outside window', keys: [
    K(R.limp, 'cop', 'MCU', 45, 8, 40, {track: 0, smooth: 0, push: 1.08, dof: 2})]},
  {name: 'copilot', why: 'crew panics vs co-pilot refuses', keys: [
    K(R.copilot, ['man', 'shopper2'], 'FS', -15, 8, 42, {track: 0, smooth: 0, push: 1.06, dof: 2}),
    K(R.copilot + 1.8, 'shopper2', 'MCU', 20, 6, 40, {move: 'arc', dur: 0.7, push: 1.10, dof: 2})]},
  {name: 'engine', why: 'red danger arc to spinning turbofan', keys: [
    K(R.engine, 'prop:jetEngine', 'WS', -35, 10, 44, {track: 0, smooth: 0, push: 1.12, dof: 2})]},
  {name: 'landing', why: 'Southampton runway emergency landing', keys: [
    K(R.landing, ['shopper2', 'man'], 'FS', 18, 8, 42, {track: 0, smooth: 0, push: 1.08, dof: 2}),
    K(R.landing + 2.2, ['woman', 'youngman'], 'WS', 22, 12, 46, {move: 'arc', dur: 0.7, push: 1.08, dof: 2})]},
  {name: 'hangar', why: 'night hangar wrong-bolt comparison', keys: [
    K(R.hangar, 'magee', 'FS', 20, 10, 44, {track: 0, smooth: 0, push: 1.08, dof: 2}),
    K(R.hangar + 2.0, 'prop:boltBench', 'MCU', 0, 14, 38, {move: 'push', dur: 0.8, push: 1.14, dof: 2})]},
  {name: 'finale', why: 'miracle newspaper & triumphant crew', keys: [
    K(R.finale, 'prop:newspaper', 'MCU', 0, 6, 40, {track: 0, smooth: 0, push: 1.12, dof: 2}),
    K(R.finale + 2.2, ['cop', 'shopper2', 'man'], 'FS', 18, 8, 44, {move: 'arc', dur: 0.8, push: 1.08, dof: 2})]},
];
export const KICKS: Kick[] = [
  {t: R.hook + 0.1, a: 0.10, z: 0.03},
  {t: R.blowout + 0.35, a: 0.12, z: 0.04},
  {t: R.landing + 2.4, a: 0.10, z: 0.03},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [
  {t: R.blowout + 0.35, a: 0.75},
  {t: R.finale, a: 0.80},
];
