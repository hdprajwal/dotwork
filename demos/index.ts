import type { ComponentType } from 'react';
import Barcode from './barcode';
import Bars from './bars';
import Breath from './breath';
import Calendar from './calendar';
import Crumble from './crumble';
import Cycle from './cycle';
import Day from './day';
import Dial from './dial';
import Digits from './digits';
import Dots from './dots';
import Events from './events';
import Field from './field';
import Fill from './fill';
import Frame from './frame';
import Globe from './globe';
import Glyph from './glyph';
import Halftone from './halftone';
import Hole from './hole';
import Links from './links';
import Loops from './loops';
import Match from './match';
import Phases from './phases';
import PrintMarks from './print-marks';
import Pulse from './pulse';
import Radar from './radar';
import Rain from './rain';
import Range from './range';
import Relief from './relief';
import Route from './route';
import Rows from './rows';
import Scatter from './scatter';
import Seeds from './seeds';
import Share from './share';
import Sky from './sky';
import Stacks from './stacks';
import Stamp from './stamp';
import Steps from './steps';
import Tempo from './tempo';
import Tracks from './tracks';
import Tree from './tree';
import Trip from './trip';
import Wave from './wave';
import Weather from './weather';

import Spec from './spec';

export const DEMOS: Record<string, ComponentType> = {
  dots: Dots,
  share: Share,
  stacks: Stacks,
  bars: Bars,
  range: Range,
  digits: Digits,
  calendar: Calendar,
  day: Day,
  events: Events,
  weather: Weather,
  tracks: Tracks,
  cycle: Cycle,
  phases: Phases,
  dial: Dial,
  route: Route,
  trip: Trip,
  steps: Steps,
  tree: Tree,
  links: Links,
  match: Match,
  globe: Globe,
  relief: Relief,
  field: Field,
  seeds: Seeds,
  halftone: Halftone,
  loops: Loops,
  barcode: Barcode,
  stamp: Stamp,
  'print-marks': PrintMarks,
  fill: Fill,
  glyph: Glyph,
  sky: Sky,
  spec: Spec,
  breath: Breath,
  pulse: Pulse,
  tempo: Tempo,
  wave: Wave,
  rain: Rain,
  radar: Radar,
  scatter: Scatter,
  hole: Hole,
  crumble: Crumble,
  frame: Frame,
  rows: Rows,
};
