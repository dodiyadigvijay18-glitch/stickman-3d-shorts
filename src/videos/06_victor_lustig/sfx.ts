import {type Sfx, cue, cameraSfx, WHOOSH_LEAD} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';
export const SFX: Sfx[] = [
  ...cameraSfx(),
  cue(R.hook + 0.1, 'impact', 'hook: Eiffel Tower sale shock', 0.26),
  cue(R.paris_street - WHOOSH_LEAD, 'whoosh', 'cut to 1925 Paris street', 0.22),
  cue(R.newspaper - WHOOSH_LEAD, 'whoosh_soft', 'newspaper headline reveal', 0.22),
  cue(R.idea_spark + 0.2, 'pop', 'con idea spark', 0.24),
  cue(R.forge_stamp + 0.4, 'thud', 'fake govt stamp slam', 0.25),
  cue(R.hotel_pitch - WHOOSH_LEAD, 'whoosh', 'cut to Hotel de Crillon pitch', 0.22),
  cue(R.doubt + 0.3, 'buzz_wrong', 'Andre Poisson doubts the deal', 0.20),
  cue(R.bribe_deal + 0.4, 'pop', 'bribe suitcase deal sealed', 0.24),
  cue(R.train_escape - WHOOSH_LEAD, 'swish', 'escape train to Vienna', 0.24),
  cue(R.second_sale + 0.3, 'shutter', 'returns to sell Eiffel Tower again', 0.24),
  cue(R.police_chase - WHOOSH_LEAD, 'whoosh', 'police chase finale', 0.24),
];
