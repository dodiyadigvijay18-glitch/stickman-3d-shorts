import {type Sfx, cue, cameraSfx, WHOOSH_LEAD} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';
export const SFX: Sfx[] = [
  ...cameraSfx(),
  cue(11.9, 'pop_soft', 'gravity drops to zero and characters begin lifting', 0.24),
  cue(R.float_up - WHOOSH_LEAD, 'whoosh_soft', 'camera sweeps up to floating crowd', 0.22),
  cue(31.7, 'whoosh', 'supersonic atmosphere rush begins', 0.25),
  cue(R.twist, 'riser', 'tension before 6th second gravity return', 0.24),
  cue(55.4, 'impact', 'everyone slams back to the street on second 6', 0.30),
  cue(56.6, 'ding', 'final realization on sidewalk', 0.22),
];
