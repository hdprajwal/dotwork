// These sounds and their engine are from beUI, https://beui.dev/sounds (MIT,
// see LICENSE here). This file picks which one each interaction gets.
import { copySound } from './copy';
import { navigateSound } from './navigate';
import { selectSound } from './select';
import { tapSound } from './tap';
import { toggleOffSound, toggleOnSound } from './toggle';

export const SOUNDS = {
  tap: tapSound,
  select: selectSound,
  navigate: navigateSound,
  on: toggleOnSound,
  off: toggleOffSound,
  copy: copySound,
};

export type SoundName = keyof typeof SOUNDS;
