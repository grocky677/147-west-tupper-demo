export type AssistantReply = {
  text: string;
  follow: string[];
};

type Topic = {
  keys: string[];
  text: string;
  follow: string[];
};

const unreleased =
  'That detail has not been publicly announced yet. Final pricing, floor plans, and dates will be shared first with VIP Waitlist members.';

const topics: Topic[] = [
  {
    keys: ['layout', 'layouts', 'apartment', 'apartments', 'studio', 'bedroom', 'bedrooms', 'unit', 'units', 'residence', 'residences', 'home', 'homes', 'floor plan', 'floorplan', 'square footage'],
    text: 'The project includes 42 apartments in Studio, 1-Bedroom, and 2-Bedroom layouts. Exact unit square footages and floor plans have not been publicly announced yet. Those details will be shared first with VIP Waitlist members.',
    follow: ['How does parking work?', 'When can I move in?'],
  },
  {
    keys: ['parking', 'garage', 'park', 'car', 'cars', 'vehicle', 'heated', 'underground', 'surface parking'],
    text: 'Parking is 73 spaces on site: 42 spaces in an underground garage and 31 rear surface spaces, with a landscaped courtyard and greenspace. How spaces are offered has not been publicly announced yet.',
    follow: ['What apartment layouts are planned?', 'Tell me about the ground-floor retail space'],
  },
  {
    keys: ['ev', 'charger', 'chargers', 'doorman', 'gym', 'pool', 'rooftop', 'amenity', 'amenities'],
    text: 'EV chargers, a doorman, a gym, a pool, and a rooftop patio are not part of the published leasing facts for this site. The published outdoor space is the landscaped courtyard and greenspace. Join the VIP Waitlist for priority release of details that are not yet public.',
    follow: ['How does parking work?', 'How do I join the waitlist?'],
  },
  {
    keys: ['roswell', 'medical', 'campus', 'bnmc', 'hospital', 'how close'],
    text: 'Nearby destinations include Buffalo Niagara Medical Campus and Roswell Park, Allentown, Elmwood Village, Shea\'s Performing Arts Center and the Theatre District, the Allen / Medical Campus Metro Rail station, and Canalside and the Buffalo waterfront. Travel times have not been published on this site.',
    follow: ['Where is the building?', 'How do I join the waitlist?'],
  },
  {
    keys: ['retail', 'commercial', 'restaurant', 'cafe', 'shop', 'store', 'tenant', '14960', '14,960'],
    text: 'The ground floor holds 14,960 square feet of high-ceilinged commercial and retail space, with arched openings. Lease terms for that floor have not been publicly announced yet. Use the Commercial Retail option on the VIP Waitlist to register a business interest.',
    follow: ['How does parking work?', 'Where is the building?'],
  },
  {
    keys: ['where', 'address', 'location', 'corner', 'elmwood', 'tupper', 'allentown', 'west village', 'buffalo', '14201'],
    text: '147 West Tupper Street, Buffalo, NY 14201, at the northwest corner of South Elmwood Avenue and West Tupper Street, in Allentown / West Village.',
    follow: ['What is being built?', 'How do I join the waitlist?'],
  },
  {
    keys: ['architect', 'architecture', 'studio v', 'silvestri', 'design', 'designed', 'facade', 'trinity', 'brick', 'proposition', 'development', 'developing', 'developer', 'dyno', 'chris wan', 'chris', 'wan', 'million', '$10', 'project cost', 'being built', 'two buildings'],
    text: '147 West Tupper is a $10 million mixed-use development by Chris Wan and Dyno Group, designed by Studio V Architecture and Silvestri Architects. It is two 4-story buildings connected at the upper levels mid-block, in light cream brick with arched ground-floor openings, and a recreated 19th-century facade along Trinity Place honoring 44 Trinity Place. The program is 42 apartments, 14,960 square feet of ground-floor commercial space, and 73 parking spaces.',
    follow: ['What apartment layouts are planned?', 'Is the building under construction?'],
  },
  {
    keys: ['construction', 'under construction', 'status', 'progress', 'garage walls', 'windows', 'brickwork', 'stonework'],
    text: 'The project is under construction. Underground garage walls were completed in late 2025. Windows, stonework, and brickwork and interiors were underway in late 2026. Official leasing and tour dates will be announced.',
    follow: ['When can I move in?', 'How do I join the waitlist?'],
  },
  {
    keys: ['price', 'pricing', 'rent', 'rents', 'afford', 'fee', 'fees'],
    text: unreleased,
    follow: ['What apartment layouts are planned?', 'How do I join the waitlist?'],
  },
  {
    keys: ['move', 'move-in', 'move in', 'available', 'availability', 'opening', 'timeline', 'tour', 'leasing', 'move-in date'],
    text: 'Exact move-in dates and official leasing and tour dates have not been publicly announced yet. Those details will be shared first with VIP Waitlist members.',
    follow: ['Is the building under construction?', 'How do I join the waitlist?'],
  },
  {
    keys: ['waitlist', 'register', 'interest', 'vip', 'join', 'apply', 'inquiry', 'enquire'],
    text: 'The VIP Waitlist is on this page under Register your interest. Choose Residential or Commercial Retail. Final pricing, floor plans, and dates will be shared first with VIP Waitlist members.',
    follow: ['What apartment layouts are planned?', 'Tell me about the ground-floor retail space'],
  },
  {
    keys: ['walk', 'elmwood village', 'canalside', 'waterfront', 'marina', 'downtown', 'neighborhood', 'neighbourhood', 'community', 'shea', 'theatre', 'theater', 'metro', 'rail', 'station'],
    text: "Nearby verified destinations are Allentown, Elmwood Village, Buffalo Niagara Medical Campus and Roswell Park, Shea's Performing Arts Center and the Theatre District, the Allen / Medical Campus Metro Rail station, and Canalside and the Buffalo waterfront. The waterfront has a promenade, marina, and sunset views. Travel times have not been published on this site.",
    follow: ['Where is the building?', 'How do I join the waitlist?'],
  },
  {
    keys: ['pet', 'pets', 'dog', 'cat', 'utility', 'utilities', 'lease', 'lease length', 'lease terms'],
    text: 'Pet policies, pet fees, utilities, and lease terms have not been publicly announced yet. Those details will be shared first with VIP Waitlist members.',
    follow: ['How do I join the waitlist?', 'What apartment layouts are planned?'],
  },
  {
    keys: ['finish', 'finishes', 'kitchen', 'bath', 'bathroom', 'appliance', 'interior'],
    text: 'Interior images on this site are artist\'s impressions, not final specifications. Final finishes have not been publicly announced yet and will be shared first with VIP Waitlist members.',
    follow: ['What apartment layouts are planned?', 'How do I join the waitlist?'],
  },
  {
    keys: ['courtyard', 'greenspace', 'landscape', 'outdoor'],
    text: 'The site includes a landscaped courtyard and greenspace, along with 31 rear surface parking spaces and 42 spaces in an underground garage.',
    follow: ['How does parking work?', 'How do I join the waitlist?'],
  },
];

const fallback: AssistantReply = {
  text: 'I can speak to the verified facts for 147 West Tupper: the address, the 42 apartments, parking, the commercial floor, construction status, and nearby Buffalo destinations. Rents, pet policies, floor plans, and exact dates have not been publicly announced yet. Join the VIP Waitlist for priority release.',
  follow: [
    'What apartment layouts are planned?',
    'How does parking work?',
    'Is the building under construction?',
    'Where is the building?',
  ],
};

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9,&+$/\s-]/g, ' ').replace(/\s+/g, ' ').trim();
}

function hasKey(query: string, key: string) {
  const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`).test(query);
}

export function answerQuestion(raw: string): AssistantReply {
  const q = normalize(raw);
  if (!q) return fallback;

  if (/\b(where|address|location)\b/.test(q) && !/\b(develop|developer|developing|architect|designed|design)\b/.test(q)) {
    const address = topics.find((topic) => topic.keys.includes('address'));
    if (address) return { text: address.text, follow: address.follow };
  }

  const asksRent = /\b(rent|rents|pricing|price|afford)\b/.test(q) || (/\b(cost|how much|fee|fees)\b/.test(q) && !/\b(project|development|million|build|built)\b/.test(q));
  if (asksRent) {
    return { text: unreleased, follow: ['What apartment layouts are planned?', 'How do I join the waitlist?'] };
  }
  if (/\b(project cost|development cost|how much is the project|10 million|\$10)\b/.test(q) || (/\b(cost|how much)\b/.test(q) && /\b(project|development|build|built)\b/.test(q))) {
    const project = topics.find((topic) => topic.keys.includes('chris wan'));
    if (project) return { text: project.text, follow: project.follow };
  }

  let best: Topic | null = null;
  let score = 0;
  for (const topic of topics) {
    let next = 0;
    for (const key of topic.keys) {
      if (hasKey(q, key)) next += key.length > 6 ? 3 : 2;
    }
    if (next > score) {
      score = next;
      best = topic;
    }
  }

  if (!best || score < 2) return fallback;
  return { text: best.text, follow: best.follow };
}
