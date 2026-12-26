import { media } from './media';

export type PrecinctPin = {
  id: string;
  slug: string;
  title: string;
  short: string;
  eyebrow: string;
  lede: string;
  image: string;
  imageSm: string;
  alt: string;
  secondImage: string;
  secondImageSm: string;
  secondAlt: string;
  narrative: string;
  story: [string, string];
  context: [string, string];
  contextLede: string;
  details: Array<{ label: string; value: string }>;
  commercial?: boolean;
  preview: string;
  mapLabel: string;
  labelShift?: string;
  x: number;
  y: number;
};

export const precinctPins: PrecinctPin[] = [
  {
    id: '01',
    slug: 'corner-retail',
    title: 'Arched Corner Retail',
    short: 'Corner Retail',
    eyebrow: 'Ground floor · 14,960 sq. ft.',
    lede: 'The ground floor holds 14,960 square feet of high-ceilinged commercial and retail space, with arched openings at South Elmwood Avenue and West Tupper Street.',
    image: media.archedCornerRetail,
    imageSm: media.archedCornerRetailSm,
    alt: 'Artist’s impression of arched ground-floor retail openings in cream brick',
    secondImage: media.precinctAerial,
    secondImageSm: media.precinctAerialSm,
    secondAlt: 'Golden-hour aerial view of 147 West Tupper Street and downtown Buffalo',
    narrative:
      'The commercial floor is 14,960 square feet of high-ceilinged space at the northwest corner of South Elmwood Avenue and West Tupper Street. The architecture includes arched ground-floor openings. Lease terms for the floor have not been publicly announced yet.',
    story: ['Ground-floor commercial space', 'with arched openings.'],
    context: ['South Elmwood Avenue', 'and West Tupper Street.'],
    contextLede: 'The address is 147 West Tupper Street, in Allentown / West Village, Buffalo, NY 14201.',
    details: [
      { label: 'Area', value: '14,960 sq. ft.' },
      { label: 'Frontage', value: 'South Elmwood & West Tupper' },
      { label: 'Parking', value: '73 on-site spaces' },
      { label: 'Interest', value: 'Commercial waitlist' },
    ],
    commercial: true,
    preview: '14,960 sq. ft. · corner',
    mapLabel: 'Corner Retail · 14,960 SF',
    labelShift: 'below',
    x: 50.91,
    y: 77.17,
  },
  {
    id: '02',
    slug: 'elmwood-entrance',
    title: 'South Elmwood Entrance',
    short: 'S. Elmwood Entrance',
    eyebrow: 'Frontage · South Elmwood Avenue',
    lede: '147 West Tupper Street is at the northwest corner of South Elmwood Avenue and West Tupper Street.',
    image: media.southElmwoodEntrance,
    imageSm: media.southElmwoodEntranceSm,
    alt: 'Artist’s impression of the arched South Elmwood entrance',
    secondImage: media.precinctAerial,
    secondImageSm: media.precinctAerialSm,
    secondAlt: 'Golden-hour aerial view of 147 West Tupper Street along South Elmwood Avenue',
    narrative:
      'The published address is 147 West Tupper Street, at the northwest corner of South Elmwood Avenue and West Tupper Street, in Allentown / West Village, Buffalo, NY 14201.',
    story: ['The South Elmwood', 'frontage.'],
    context: ['South Elmwood Avenue', 'and West Tupper Street.'],
    contextLede: 'The site is at the northwest corner of South Elmwood Avenue and West Tupper Street.',
    details: [
      { label: 'Address', value: '147 West Tupper Street' },
      { label: 'Corner', value: 'South Elmwood & West Tupper' },
      { label: 'Neighborhood', value: 'Allentown / West Village' },
      { label: 'City', value: 'Buffalo, NY 14201' },
    ],
    preview: 'South Elmwood Avenue frontage',
    mapLabel: 'S. Elmwood Entrance',
    labelShift: 'below',
    x: 62.16,
    y: 83.83,
  },
  {
    id: '03',
    slug: 'trinity-facade',
    title: 'Trinity Place Historic Facade',
    short: 'Trinity Facade',
    eyebrow: 'Architecture · Trinity Place',
    lede: 'The project includes a recreated 19th-century historic facade along Trinity Place, honoring 44 Trinity Place.',
    image: media.trinityPlaceFacade,
    imageSm: media.trinityPlaceFacadeSm,
    alt: 'Artist’s impression of the recreated Trinity Place facade beside the cream-brick building',
    secondImage: media.precinctAerial,
    secondImageSm: media.precinctAerialSm,
    secondAlt: 'Golden-hour aerial view of the Trinity Place side of 147 West Tupper Street',
    narrative:
      'Studio V Architecture and Silvestri Architects designed two 4-story buildings in light cream brick. The recreated 19th-century facade along Trinity Place honors 44 Trinity Place.',
    story: ['A recreated facade', 'along Trinity Place.'],
    context: ['Trinity Place', 'honors 44 Trinity Place.'],
    contextLede: 'The recreated 19th-century facade along Trinity Place honors 44 Trinity Place.',
    details: [
      { label: 'Architects', value: 'Studio V & Silvestri' },
      { label: 'Height', value: 'Four stories' },
      { label: 'Street', value: 'Trinity Place' },
      { label: 'Honors', value: '44 Trinity Place' },
    ],
    preview: 'Trinity Place facade',
    mapLabel: 'Trinity Place Facade',
    labelShift: 'below',
    x: 74.66,
    y: 80.5,
  },
  {
    id: '04',
    slug: 'mid-block-bridge',
    title: 'Mid-Block Architectural Bridge',
    short: 'Mid-Block Bridge',
    eyebrow: 'Architecture · Connecting span',
    lede: 'The two 4-story buildings are connected at the upper levels mid-block.',
    image: media.midblockBridge,
    imageSm: media.midblockBridgeSm,
    alt: 'Artist’s impression of the mid-block bridge connecting the two buildings',
    secondImage: media.precinctAerial,
    secondImageSm: media.precinctAerialSm,
    secondAlt: 'Golden-hour aerial view of the connected buildings at 147 West Tupper Street',
    narrative:
      'The published architecture connects the two 4-story buildings at the upper levels mid-block.',
    story: ['Two 4-story buildings,', 'connected mid-block.'],
    context: ['Connected at', 'the upper levels.'],
    contextLede: 'The two 4-story buildings are connected at the upper levels mid-block.',
    details: [
      { label: 'Span', value: 'Upper-level connection' },
      { label: 'Buildings', value: 'Two four-story wings' },
      { label: 'Connection', value: 'Upper levels, mid-block' },
      { label: 'Address', value: '147 West Tupper' },
    ],
    preview: 'Upper-level connection',
    mapLabel: '',
    labelShift: 'above',
    x: 65.28,
    y: 67.17,
  },
  {
    id: '05',
    slug: 'underground-garage',
    title: 'Underground Garage',
    short: 'Underground Garage',
    eyebrow: 'Parking · 42 spaces',
    lede: 'Forty-two spaces sit in an underground parking garage.',
    image: media.undergroundGarage,
    imageSm: media.undergroundGarageSm,
    alt: 'Modern underground parking garage with marked spaces and overhead lighting',
    secondImage: media.precinctAerial,
    secondImageSm: media.precinctAerialSm,
    secondAlt: 'Golden-hour aerial view of the buildings at 147 West Tupper Street',
    narrative:
      'The project includes 42 spaces in an underground parking garage. Underground garage walls were completed in late 2025.',
    story: ['Forty-two spaces', 'in an underground garage.'],
    context: ['Underground garage', 'and rear surface parking.'],
    contextLede: 'Together with 31 rear surface spaces, the site has 73 parking spaces.',
    details: [
      { label: 'Spaces', value: '42 underground garage spaces' },
      { label: 'Garage walls', value: 'Completed late 2025' },
      { label: 'Surface parking', value: '31 rear spaces' },
      { label: 'Total parking', value: '73 on-site spaces' },
    ],
    preview: '42 underground garage spaces',
    mapLabel: '',
    labelShift: 'left',
    x: 57.79,
    y: 62.16,
  },
  {
    id: '06',
    slug: 'courtyard-parking',
    title: 'Landscaped Courtyard & Surface Parking',
    short: 'Courtyard & Parking',
    eyebrow: 'Landscape · Rear court',
    lede: 'The site includes a landscaped courtyard and greenspace, with 31 rear surface parking spaces.',
    image: media.landscapedCourtyard,
    imageSm: media.landscapedCourtyardSm,
    alt: 'Artist’s impression of the landscaped courtyard and rear parking',
    secondImage: media.allentown,
    secondImageSm: media.allentownSm,
    secondAlt: 'Tree-lined Allentown street with brick galleries and dining rooms',
    narrative:
      'The site includes a landscaped courtyard and greenspace, with 31 rear surface parking spaces. Together with 42 underground garage spaces, the site has 73 parking spaces.',
    story: ['Courtyard, greenspace,', 'and rear parking.'],
    context: ['Rear court', 'and surface parking.'],
    contextLede: 'The published outdoor space is a landscaped courtyard and greenspace, with 31 rear surface spaces.',
    details: [
      { label: 'Outdoor space', value: 'Courtyard & greenspace' },
      { label: 'Surface parking', value: '31 rear spaces' },
      { label: 'Garage', value: '42 underground garage spaces' },
      { label: 'Total parking', value: '73 on-site spaces' },
    ],
    preview: 'Courtyard and 31 surface spaces',
    mapLabel: '',
    labelShift: 'right',
    x: 70.91,
    y: 61.06,
  },
  {
    id: '07',
    slug: 'allentown',
    title: 'Allentown Historic District',
    short: 'Allentown',
    eyebrow: 'Neighborhood · Allentown',
    lede: '147 West Tupper Street is in Allentown / West Village, at the northwest corner of South Elmwood Avenue and West Tupper Street.',
    image: media.allentown,
    imageSm: media.allentownSm,
    alt: 'Tree-lined Allentown street with brick galleries and dining rooms',
    secondImage: media.precinctAerial,
    secondImageSm: media.precinctAerialSm,
    secondAlt: 'Golden-hour aerial view toward the Allentown blocks beside 147 West Tupper Street',
    narrative:
      'Allentown is the neighborhood of the address. The site is at South Elmwood Avenue and West Tupper Street in Allentown / West Village, Buffalo.',
    story: ['The address sits', 'in Allentown.'],
    context: ['Allentown', 'and West Village.'],
    contextLede: 'Allentown / West Village is the published neighborhood of 147 West Tupper Street.',
    details: [
      { label: 'Neighborhood', value: 'Allentown / West Village' },
      { label: 'Address', value: '147 West Tupper Street' },
      { label: 'Corner', value: 'South Elmwood & West Tupper' },
      { label: 'City', value: 'Buffalo, NY 14201' },
    ],
    preview: 'The neighborhood of the address.',
    mapLabel: 'Allentown Historic District',
    labelShift: 'below',
    x: 84.04,
    y: 60.5,
  },
  {
    id: '08',
    slug: 'downtown-city-hall',
    title: 'Downtown & Buffalo City Hall',
    short: 'Downtown & City Hall',
    eyebrow: 'Place · Downtown Buffalo',
    lede: 'Downtown Buffalo and City Hall are nearby destinations from 147 West Tupper Street.',
    image: media.canalsideBoardwalk,
    imageSm: media.canalsideBoardwalkSm,
    alt: 'Canalside boardwalk with the downtown Buffalo skyline',
    secondImage: media.precinctAerial,
    secondImageSm: media.precinctAerialSm,
    secondAlt: 'Golden-hour aerial view toward Buffalo City Hall and downtown',
    narrative:
      'Downtown Buffalo and Canalside are nearby destinations from this address. Buffalo City Hall stands in the downtown view from this corner.',
    story: ['Downtown Buffalo', 'and City Hall.'],
    context: ['Downtown Buffalo', 'and City Hall.'],
    contextLede: 'Downtown Buffalo and City Hall are nearby destinations from 147 West Tupper.',
    details: [
      { label: 'Places', value: 'Downtown & City Hall' },
      { label: 'From', value: '147 West Tupper' },
      { label: 'Relation', value: 'Nearby destination' },
      { label: 'City', value: 'Buffalo' },
    ],
    preview: 'Downtown and City Hall.',
    mapLabel: 'Downtown & City Hall · 3 min',
    labelShift: 'below',
    x: 58.59,
    y: 26.06,
  },
  {
    id: '09',
    slug: 'canalside',
    title: 'Canalside & Buffalo Waterfront',
    short: 'Buffalo Waterfront',
    eyebrow: 'Place · Canalside',
    lede: 'Canalside opens onto the Buffalo waterfront, with a promenade, marina, and sunset views.',
    image: media.canalside,
    imageSm: media.canalsideSm,
    alt: 'Golden-hour Buffalo skyline reflected at Erie Basin Marina',
    secondImage: media.precinctAerial,
    secondImageSm: media.precinctAerialSm,
    secondAlt: 'Golden-hour aerial view toward Canalside and the Buffalo waterfront',
    narrative: 'Canalside is a nearby waterfront destination from 147 West Tupper Street, with a promenade and marina beside the downtown skyline.',
    story: ['Beside the skyline', 'and the marina.'],
    context: ['Promenade, marina,', 'and sunset views.'],
    contextLede: 'The waterfront promenade and marina sit beside the downtown Buffalo skyline.',
    details: [
      { label: 'Places', value: 'Canalside & Buffalo Waterfront' },
      { label: 'From', value: '147 West Tupper' },
      { label: 'Relation', value: 'Nearby destination' },
      { label: 'City', value: 'Buffalo' },
    ],
    preview: 'Promenade, marina & sunset views',
    mapLabel: 'Canalside & Waterfront · 5 min',
    labelShift: 'below',
    x: 47.78,
    y: 17.94,
  },
];

export const PLAN = { x: 0, y: 0, w: 100, h: 100 };

export function pinById(id: string | null) {
  if (!id) return null;
  return precinctPins.find((pin) => pin.id === id) ?? null;
}

export function pinIndex(id: string) {
  return precinctPins.findIndex((pin) => pin.id === id);
}
