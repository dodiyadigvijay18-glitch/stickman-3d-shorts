import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  windshield: [[-0.4, 2.3, 0.6], 1.1],
  gauges: [[0.0, 2.2, 0.7], 0.8],
  jetEngine: [[-2.6, 1.4, -1.8], 1.3],
  timer20: [[0.0, 2.3, 0.6], 0.8],
  boltBench: [[0.0, 1.0, -0.9], 1.0],
  newspaper: [[0.0, 1.6, 0.8], 1.0],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'broken windshield & hanging captain', keys: [
    K(R.hook, 'windshield', 'MS', 35, 10, 42, {push: 1.12, dof: 2}),
    K(R.hook + 3.0, 'goldman', 'MCU', -25, 8, 40, {move: 'arc', dur: 0.9, push: 1.08, dof: 2})]},
  {name: 'gate', why: 'Birmingham takeoff & flight deck', keys: [
    K(R.gate, ['goldman', 'youngman'], 'WS', 25, 12, 46, {track: 0, smooth: 0, push: 1.06, dof: 2}),
    K(R.gate + 2.5, 'gauges', 'MCU', 0, 6, 40, {move: 'push', dur: 0.8, push: 1.10, dof: 2})]},
  {name: 'blowout', why: 'decompression blast in cockpit', keys: [
    K(R.blowout, 'windshield', 'MS', 15, 6, 42, {track: 0, smooth: 0, push: 1.15, dof: 2}),
    K(R.blowout + 3.0, 'goldman', 'MCU', -30, 8, 40, {move: 'arc', dur: 0.8, push: 1.08, dof: 2})]},
  {name: 'wind', why: 'icy slipstream outside fuselage', keys: [
    K(R.wind, 'goldman', 'MCU', -45, 8, 40, {track: 0, smooth: 0, push: 1.10, dof: 2})]},
  {name: 'cabin_grab', why: 'attendant runs & grabs captain legs', keys: [
    K(R.cabin_grab, ['man', 'woman', 'grandma'], 'FS', 12, 8, 44, {track: 0, smooth: 0, push: 1.08, dof: 2}),
    K(R.cabin_grab + 1.5, 'man', 'MCU', -18, 6, 40, {move: 'push', dur: 0.6, push: 1.10, dof: 2})]},
  {name: 'limp', why: 'captain slumped outside window', keys: [
    K(R.limp, 'goldman', 'MCU', 55, 6, 40, {track: 0, smooth: 0, push: 1.08, dof: 2})]},
  {name: 'copilot', why: 'crew panics vs co-pilot refuses', keys: [
    K(R.copilot, ['man', 'youngman'], 'MS', -15, 6, 42, {track: 0, smooth: 0, push: 1.06, dof: 2}),
    K(R.copilot + 1.8, 'youngman', 'MCU', 20, 6, 40, {move: 'arc', dur: 0.7, push: 1.10, dof: 2})]},
  {name: 'engine', why: 'red danger arc to spinning turbofan', keys: [
    K(R.engine, 'jetEngine', 'WS', -35, 10, 44, {track: 0, smooth: 0, push: 1.14, dof: 2})]},
  {name: 'landing', why: '20-min timer & Southampton runway', keys: [
    K(R.landing, 'timer20', 'MCU', 10, 6, 40, {track: 0, smooth: 0, push: 1.10, dof: 2}),
    K(R.landing + 2.2, ['youngman', 'woman'], 'WS', 25, 14, 46, {move: 'arc', dur: 0.7, push: 1.08, dof: 2})]},
  {name: 'hangar', why: 'night hangar wrong-bolt comparison', keys: [
    K(R.hangar, 'magee', 'FS', 20, 10, 44, {track: 0, smooth: 0, push: 1.08, dof: 2}),
    K(R.hangar + 2.0, 'boltBench', 'MCU', 0, 14, 38, {move: 'push', dur: 0.8, push: 1.14, dof: 2})]},
  {name: 'finale', why: 'miracle newspaper & triumphant crew', keys: [
    K(R.finale, 'newspaper', 'MCU', 0, 4, 40, {track: 0, smooth: 0, push: 1.12, dof: 2}),
    K(R.finale + 2.2, ['goldman', 'youngman', 'man'], 'FS', 18, 8, 44, {move: 'arc', dur: 0.8, push: 1.08, dof: 2})]},
];
export const KICKS: Kick[] = [
  {t: R.hook + 0.1, a: 0.12, z: 0.04},
  {t: R.blowout + 0.35, a: 0.14, z: 0.05},
  {t: R.landing + 2.4, a: 0.10, z: 0.03},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [
  {t: R.blowout + 0.35, a: 0.85},
  {t: R.finale, a: 0.90},
];
