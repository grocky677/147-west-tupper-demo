export const nav = [
  { href: '#proposition', label: 'Proposition' },
  { href: '#residences', label: 'Residences' },
  { href: '#finishes', label: 'Finishes' },
  { href: '#community', label: 'Place' },
  { href: '#precinct', label: 'Precinct' },
  { href: '#waitlist', label: 'Waitlist' },
] as const;

export const places = [
  {
    time: 'Allentown',
    name: 'Allentown',
    image: 'allentown' as const,
    alt: 'Tree-lined Allentown street with brick galleries and dining rooms',
  },
  {
    time: 'Nearby',
    name: 'Elmwood Village',
    image: 'elmwood' as const,
    alt: 'Elmwood Village cafe sidewalk with outdoor tables',
  },
  {
    time: 'Nearby',
    name: 'Buffalo Niagara Medical Campus & Roswell Park',
    image: 'medical' as const,
    alt: 'Landscaped walk at the Buffalo Niagara Medical Campus',
  },
  {
    time: 'Nearby',
    name: "Shea's Performing Arts Center & Theatre District",
    image: 'canalside' as const,
    alt: "Shea's Performing Arts Center marquee",
  },
  {
    time: 'Nearby',
    name: 'Allen / Medical Campus Metro Rail',
    image: 'medical' as const,
    alt: 'Allen / Medical Campus Metro Rail station',
  },
  {
    time: 'Nearby',
    name: 'Canalside & Buffalo Waterfront',
    image: 'canalside' as const,
    alt: 'Golden-hour Buffalo skyline reflected at Erie Basin Marina',
  },
] as const;

export const layouts = [
  {
    name: 'Studio',
    text: 'A Studio layout is planned. Exact square footage and floor plans will be shared first with VIP Waitlist members.',
  },
  {
    name: '1 Bedroom',
    text: 'A 1-Bedroom layout is planned. Exact square footage and floor plans will be shared first with VIP Waitlist members.',
  },
  {
    name: '2 Bedroom',
    text: 'A 2-Bedroom layout is planned. Exact square footage and floor plans will be shared first with VIP Waitlist members.',
  },
] as const;

export const prompts = [
  'What apartment layouts are planned?',
  'How does parking work?',
  'How close is Roswell Park & Medical Campus?',
  'Tell me about the ground-floor retail space',
] as const;

export const disclaimer =
  'Interior images are artist’s impressions. Exact floor plans, rents, pet policies, and move-in dates have not been publicly announced. Those details will be shared first with VIP Waitlist members.';

export const fairHousing =
  'We are pledged to the letter and spirit of U.S. policy for the achievement of equal housing opportunity throughout the Nation. We encourage and support an affirmative advertising and marketing program in which there are no barriers to obtaining housing because of race, color, religion, sex, handicap, familial status, or national origin.';
