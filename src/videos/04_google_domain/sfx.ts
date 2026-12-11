import {type Sfx, cue, cameraSfx, WHOOSH_LEAD} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';
export const SFX: Sfx[] = [
  ...cameraSfx(),
  cue(4.85, 'pop', 'Google.com $12 badge appears', 0.24),
  cue(18.6, 'type', 'typing google.com into search bar', 0.22),
  cue(23.58, 'ding', 'Available for $12 pops on screen', 0.26),
  cue(29.5, 'click', 'credit card payment clicked', 0.24),
  cue(32.0, 'cash', 'payment goes through', 0.28),
  cue(41.1, 'buzz_wrong', 'internal Google webmaster alerts pop up', 0.24),
  cue(46.2, 'stamp', 'Google cancels order and refunds $12', 0.28),
  cue(53.4, 'chime_up', 'Google reward check appears', 0.25),
  cue(58.3, 'coins', 'charity amount doubled', 0.28),
];
