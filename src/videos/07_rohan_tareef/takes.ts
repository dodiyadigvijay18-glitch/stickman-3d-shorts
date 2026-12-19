import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  forSaleTag: [[0.55, 1.35, 0.45], 0.9],
  newspaper: [[0.0, 1.45, 0.55], 0.9],
  stampDesk: [[0.0, 0.95, -0.4], 1.0],
  briefcase: [[0.15, 0.95, 0.2], 0.9],
  trainEngine: [[0.0, 1.3, -0.8], 1.3],
  secondNews: [[0.0, 1.5, 0.7], 0.9],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'Eiffel Tower FOR SALE hook', keys: [K(R.hook, 'magee', 'FS', 22, 10, 44, {push: 1.10, dof: 2}), K(R.hook + 2.5, 'prop:forSaleTag', 'MCU', -18, 8, 40, {move: 'arc', dur: 0.8, push: 1.12, dof: 2})]},
  {name: 'paris_street', why: 'Paris businessman intro', keys: [K(R.paris_street, 'man', 'FS', -20, 10, 44, {track: 0, smooth: 0, push: 1.08, dof: 2})]},
  {name: 'newspaper', why: 'Rusting Eiffel Tower headline', keys: [K(R.newspaper, 'magee', 'MS', 15, 8, 42, {track: 0, smooth: 0, push: 1.06, dof: 2}), K(R.newspaper + 2.2, 'prop:newspaper', 'MCU', 0, 8, 38, {move: 'push', dur: 0.7, push: 1.14, dof: 2})]},
  {name: 'idea_spark', why: 'Con man scheme spark', keys: [K(R.idea_spark, 'magee', 'MCU', -12, 6, 38, {track: 0, smooth: 0, push: 1.14, dof: 2})]},
  {name: 'forge_stamp', why: 'Fake government stamp & hotel', keys: [K(R.forge_stamp, 'prop:stampDesk', 'MCU', 18, 12, 40, {track: 0, smooth: 0, push: 1.10, dof: 2}), K(R.forge_stamp + 2.6, ['magee', 'man'], 'FS', -22, 10, 44, {move: 'arc', dur: 0.8, push: 1.08, dof: 2})]},
  {name: 'hotel_pitch', why: '7000 ton iron pitch', keys: [K(R.hotel_pitch, ['magee', 'man', 'youngman'], 'WS', 25, 12, 46, {track: 0, smooth: 0, push: 1.08, dof: 2}), K(R.hotel_pitch + 2.5, 'magee', 'MCU', -15, 8, 40, {move: 'push', dur: 0.7, push: 1.12, dof: 2})]},
  {name: 'doubt', why: 'Andre Poisson doubts', keys: [K(R.doubt, 'man', 'MCU', 14, 6, 38, {track: 0, smooth: 0, push: 1.12, dof: 2})]},
  {name: 'bribe_deal', why: 'Secret bribe & briefcase', keys: [K(R.bribe_deal, ['magee', 'man'], 'MS', -18, 8, 42, {track: 0, smooth: 0, push: 1.08, dof: 2}), K(R.bribe_deal + 3.2, 'prop:briefcase', 'MCU', 12, 12, 38, {move: 'push', dur: 0.7, push: 1.14, dof: 2})]},
  {name: 'train_escape', why: 'Steam train to Austria', keys: [K(R.train_escape, 'prop:trainEngine', 'WS', 35, 10, 44, {track: 0, smooth: 0, push: 1.10, dof: 2})]},
  {name: 'second_sale', why: 'Sold again newspaper twist', keys: [K(R.second_sale, 'man', 'MS', -16, 8, 42, {track: 0, smooth: 0, push: 1.06, dof: 2}), K(R.second_sale + 2.5, 'prop:secondNews', 'MCU', 0, 8, 38, {move: 'push', dur: 0.6, push: 1.14, dof: 2})]},
  {name: 'police_chase', why: 'Night Paris police chase', keys: [K(R.police_chase, ['cop', 'magee'], 'FS', -28, 10, 44, {track: 0, smooth: 0, push: 1.12, dof: 2})]},
];
export const KICKS: Kick[] = [{t: R.hook + 4.8, a: 0.10, z: 0.03}, {t: R.idea_spark + 0.1, a: 0.08, z: 0.02}, {t: R.second_sale + 2.5, a: 0.10, z: 0.03}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: R.idea_spark, a: 0.75}, {t: R.second_sale + 2.5, a: 0.80}];
