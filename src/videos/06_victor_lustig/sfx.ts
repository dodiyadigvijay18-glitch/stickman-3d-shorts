import {type Sfx, cue, cameraSfx, WHOOSH_LEAD} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';
export const SFX: Sfx[] = [
  ...cameraSfx(),
  cue(R.hook + 0.1, 'impact', 'hook: front windshield blows out', 0.28),
  cue(R.gate - WHOOSH_LEAD, 'whoosh', 'cut to Birmingham airport gate', 0.22),
  cue(R.blowout - WHOOSH_LEAD, 'whoosh', 'cut into cockpit', 0.22),
  cue(R.blowout + 0.35, 'shutter', 'decompression flash + bang', 0.26),
  cue(R.wind - WHOOSH_LEAD, 'swish', 'icy slipstream outside cockpit', 0.24),
  cue(R.cabin_grab - WHOOSH_LEAD, 'whoosh_soft', 'cut to cabin attendant running', 0.22),
  cue(R.cabin_grab + 1.2, 'thud', 'attendant grabs captain legs', 0.26),
  cue(R.limp + 1.5, 'chime_down', 'captain goes limp outside', 0.22),
  cue(R.copilot + 0.6, 'pop', 'co-pilot refuses to let go', 0.24),
  cue(R.engine - WHOOSH_LEAD, 'whoosh', 'pan to spinning jet engine', 0.24),
  cue(R.engine + 1.4, 'buzz_wrong', 'engine intake danger arc', 0.22),
  cue(R.landing - WHOOSH_LEAD, 'whoosh', 'cut to 20-min timer and runway', 0.22),
  cue(R.landing + 2.4, 'thud', 'emergency runway touchdown', 0.28),
  cue(R.hangar - WHOOSH_LEAD, 'whoosh_soft', 'flashback to night hangar', 0.22),
  cue(R.hangar + 1.8, 'click', 'wrong size bolt mismatch', 0.25),
  cue(R.finale - WHOOSH_LEAD, 'shutter', 'miracle headline reveal', 0.26),
  cue(R.finale + 2.0, 'chime_up', 'captain survives and returns', 0.26),
];
