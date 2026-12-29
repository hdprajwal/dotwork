export interface CatalogItem {
  name: string;
  title: string;
  description: string;
  /** What the demo shows, and its caption. */
  value: string;
  note: string;
}

export interface CatalogGroup {
  name: string;
  items: CatalogItem[];
}

const item = (
  name: string,
  value: string,
  note: string,
  description: string
): CatalogItem => {
  const title = name.replace('-', ' ');
  return {
    name,
    title: title[0].toUpperCase() + title.slice(1),
    value,
    note,
    description,
  };
};

export const GROUPS: CatalogGroup[] = [
  {
    name: 'Count',
    items: [
      item(
        'dots',
        '7 of 10',
        'Filled, done. Hollow, to go.',
        'A row of dots, filled up to a count and hollow up to a goal.'
      ),
      item(
        'share',
        '71% of Earth',
        'Large dots, water. Small dots, land.',
        'A part of a whole, as a block of dots.'
      ),
      item(
        'stacks',
        'Scrabble tiles, A to Z',
        'E has the most, with 12.',
        'Columns of stacked dots, with one picked out.'
      ),
      item(
        'bars',
        'daylight, 51° north',
        'One line a week. Blue, midsummer.',
        'Thin lines side by side, scaled to the tallest.'
      ),
      item(
        'range',
        'sleep, hours a day',
        'Tall, the least. Short, up to the most.',
        'A least and a most, as tall and short lines.'
      ),
      item(
        'digits',
        '12:45',
        'Takes 0 to 9, colon, dot and dash.',
        'Numbers on a dot matrix.'
      ),
    ],
  },
  {
    name: 'Time',
    items: [
      item(
        'calendar',
        'the moon, 2026',
        'A dot a day, bigger as the moon fills.',
        'A row for each month and a dot for each day, sized by value.'
      ),
      item(
        'day',
        '09:40',
        'Lines, gone. Dots, left.',
        'How much of the day has gone.'
      ),
      item(
        'events',
        'dreams in a night',
        'One stack, one dream. One dot, four minutes.',
        'Things that happened, stacked at their time on a line.'
      ),
      item(
        'weather',
        'April, seven days',
        'Orange, the high. Blue, the low.',
        'A forecast: the sky each day, with its high and low on one scale.'
      ),
      item(
        'tracks',
        'dinner, 90 min',
        'Start apart, finish together.',
        'Rows of dots filled from a start to an end.'
      ),
      item(
        'cycle',
        'the moon, day 9',
        'Bigger dots, fuller moon. Orange, today.',
        'A cycle as a ring that swells and shrinks, with a marker for now.'
      ),
      item(
        'phases',
        'new moon to new moon',
        'About two days between each.',
        'Moon phases, from new to full and back.'
      ),
    ],
  },
  {
    name: 'Progress',
    items: [
      item(
        'dial',
        'humidity, 68%',
        'A bit damp. Under 60% is better.',
        'A reading on a ticked scale.'
      ),
      item(
        'route',
        'stop 3 of 5',
        'Halfway to the fourth.',
        'Stops on a line, with the distance travelled.'
      ),
      item(
        'trip',
        'Tokyo to Paris',
        'Over halfway there.',
        'Two places, the line between them and how far along you are.'
      ),
      item(
        'steps',
        'a loaf of bread',
        'Four steps, in order.',
        'Numbered steps with an icon each.'
      ),
    ],
  },
  {
    name: 'Connections',
    items: [
      item(
        'tree',
        "an orchestra's strings",
        "A guitar isn't usually one of them.",
        'One root with many branches, and an optional loose end.'
      ),
      item(
        'links',
        'dishes and ingredients',
        'Each ingredient is in two dishes.',
        'Two lists and the lines that join them.'
      ),
      item(
        'match',
        'recieve, receive',
        'Hollow, where they differ.',
        'Two words compared letter by letter.'
      ),
    ],
  },
  {
    name: 'Shape',
    items: [
      item(
        'globe',
        'Tokyo',
        '35.7° north, 139.7° east.',
        'A wireframe globe turned to a place.'
      ),
      item(
        'relief',
        'hills',
        'Teal, the highest ridge.',
        'A surface drawn as stacked ridge lines.'
      ),
      item(
        'field',
        'a flow',
        'Each needle points the way it moves.',
        'A grid of needles that follow a direction.'
      ),
      item(
        'seeds',
        'a sunflower',
        'Each seed turns 137.5° from the last.',
        'Dots in a sunflower spiral.'
      ),
      item(
        'halftone',
        'a gradient',
        'One colour. Only the size changes.',
        'A gradient made of dots that change size.'
      ),
      item(
        'loops',
        '30 circles',
        'They all cross in the middle.',
        'Overlapping circles set around a ring.'
      ),
    ],
  },
  {
    name: 'Print',
    items: [
      item(
        'barcode',
        'Code 39',
        'Scan it. It says DOT.',
        'A barcode that scans, in Code 39.'
      ),
      item(
        'stamp',
        "a baker's mark",
        'Your words, around your icon.',
        'Words set around a circle, with room for an icon.'
      ),
      item(
        'print-marks',
        "a printer's proof",
        'Where to cut, line up and check ink.',
        "A printer's crop marks, targets and colour bar."
      ),
      item(
        'fill',
        '6 textures',
        "For when colour alone isn't enough.",
        'Six hatched textures to use in place of flat colour.'
      ),
      item(
        'glyph',
        '30 icons',
        'All one line weight.',
        'A set of 30 thin line icons.'
      ),
      item(
        'sky',
        '12 skies',
        'Any weather, in seven dots by seven.',
        'A set of 12 weather icons made of dots.'
      ),
      item(
        'spec',
        'a seed packet',
        'Green, from sowing to picking.',
        'A spec label: a title, lines joined by dotted leaders, and a strip for a drawing.'
      ),
    ],
  },
  {
    name: 'Motion',
    items: [
      item(
        'breath',
        '4, 7, 8 seconds',
        'In, hold, out. Breathe along.',
        'A breathing guide: in, hold, out.'
      ),
      item(
        'pulse',
        'heartbeats a minute',
        'Each beats at its real rate.',
        'Dots that beat together at a real rate.'
      ),
      item(
        'tempo',
        'steps a minute',
        'Closer lines, faster feet.',
        'A beat moving past, with each hit marked.'
      ),
      item(
        'wave',
        'sound, low and high',
        'Higher notes have shorter waves.',
        'A moving wave, as long or short as you like.'
      ),
      item(
        'rain',
        '20 mm in an hour',
        'One line, one millimetre.',
        'Falling lines, one for each thing you count.'
      ),
      item(
        'radar',
        'a turn in 5 seconds',
        'Dots light up as it passes.',
        'A sweep that lights the dots it passes.'
      ),
      item(
        'scatter',
        'move over it',
        'The dots make way.',
        'Numbers whose dots move away from the pointer.'
      ),
      item(
        'hole',
        'move over it',
        'The dots bend around you.',
        'A field of dots pushed aside by the pointer.'
      ),
      item(
        'crumble',
        '365',
        'Falls into a pile, then stands again.',
        'Numbers that fall into a pile, then stand up again.'
      ),
    ],
  },
  {
    name: 'Layout',
    items: [
      item(
        'frame',
        'water, 6 of 8 glasses',
        'A frame for any of these.',
        'A title, a line, a value, one drawing and short captions.'
      ),
      item(
        'rows',
        'sleep, 8 hours',
        'One dot, ten minutes.',
        'Drawings in rows, each with a name and a value.'
      ),
    ],
  },
];

export const ITEMS = GROUPS.flatMap((group) => group.items);
