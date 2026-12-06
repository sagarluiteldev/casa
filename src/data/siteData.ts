import { ASSETS } from './assets';

export interface StatItem {
  value: string;
  label: string;
}

export interface ProcessPhase {
  number: string;
  weeks: string;
  title: string;
  description: string;
  startCol: number;
  spanCols: number;
}

export interface AvailabilityMonth {
  month: string;
  status: 'Full' | 'Few slots' | 'Open';
  fillRatio: number;
}

export interface OfficeLocation {
  city: string;
  timeZone: string;
  addressLines: [string, string];
  openHour: number;
  closeHour: number;
}

export interface TeamMember {
  id: 'claire' | 'lukas' | 'elena' | 'arjun' | 'maya' | 'matteo' | 'sofia' | 'diego';
  index: string;
  name: string;
  role: string;
  image: string;
  bio?: string;
}

export interface AwardItem {
  org: string;
  prize: string;
  image: string;
  alt: string;
}

export const CASA_INFO = {
  name: 'Casa',
  email: 'concierge@casatravel.ch',
  phone: '+41 44 580 42 10',
  years: '© 2016–26',
  copyright: '© 2026 Casa Travel AG, Switzerland. All rights reserved.',
  heroTagline:
    'Casa® is a Swiss private travel house crafting unhurried journeys across Europe, Asia, Oceania and the Americas from Zürich and Zermatt.',
  preloaderTagline: 'A private travel house in Zürich and Zermatt, Switzerland',
  showreelCaption:
    'Ten years, thirty-eight countries, one rule: if a place doesn’t change your pulse at dusk, we find another route.',
  aboutStatement:
    'A Swiss travel atelier for people who would rather arrive well than move fast. We scout every mountain pass, coastal village and private rail route ourselves, then build each departure around season and light.',
  footerAbout:
    'A private Swiss travel house based in Zürich and Zermatt. Rooted in European Alps and coastlines, with curated expeditions through Indonesia, Nepal, India, Asia, Oceania and the Americas.',
  bookingNote: 'Designing private departures from Mar 2027',
  ctaSubcopy:
    'Share when you plan to travel and where your curiosity leans. A Casa journey curator in Zürich or Zermatt will reply by the next working day.',
};

export const NAV_LINKS = [
  { label: 'Destinations', path: '/destinations' },
  { label: 'Experiences', path: '/experiences' },
  { label: 'About', path: '/about' },
  { label: 'Journal', path: '/journal' },
] as const;

export const FOOTER_LINKS = [
  { label: 'Destinations', path: '/destinations' },
  { label: 'Experiences', path: '/experiences' },
  { label: 'About', path: '/about' },
  { label: 'Journal', path: '/journal' },
  { label: 'Contact', path: '/contact' },
] as const;

export const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://www.instagram.com/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { label: 'Journal RSS', href: '/journal' },
] as const;

export const OFFICES: OfficeLocation[] = [
  {
    city: 'Zürich',
    timeZone: 'Europe/Zurich',
    addressLines: ['Talstrasse 82', '8001 Zürich, Switzerland'],
    openHour: 9,
    closeHour: 18,
  },
  {
    city: 'Zermatt',
    timeZone: 'Europe/Zurich',
    addressLines: ['Bahnhofstrasse 28', '3920 Zermatt, Switzerland'],
    openHour: 9,
    closeHour: 18,
  },
];

export const CASA_STATS: StatItem[] = [
  { value: '2016', label: 'Founded in Zürich, Switzerland' },
  { value: '2', label: 'Swiss houses: Zürich & Zermatt' },
  { value: '18', label: 'Route scouts, guides & journey curators' },
  { value: '38', label: 'Countries curated across four continents' },
  { value: '48', label: 'Hours from enquiry to first route sketch' },
  { value: '94%', label: 'Guests returning for a second departure' },
];

export const PROCESS_PHASES: ProcessPhase[] = [
  {
    number: '01',
    weeks: 'Weeks 1 to 2',
    title: 'Listen & Map',
    description:
      'A long conversation in Zürich or by video about pace, climate, landscape and the kind of silence you travel for.',
    startCol: 1,
    spanCols: 2,
  },
  {
    number: '02',
    weeks: 'Weeks 3 to 4',
    title: 'Sketch the Route',
    description:
      'Two hand-drawn itinerary routes balancing alpine passes, harbour stays and unhurried three-night stops.',
    startCol: 3,
    spanCols: 2,
  },
  {
    number: '03',
    weeks: 'Weeks 5 to 9',
    title: 'Reserve & Scout',
    description:
      'Private chalets, heritage rail berths, local historians and coastal skippers confirmed directly by our Swiss desk.',
    startCol: 5,
    spanCols: 5,
  },
  {
    number: '04',
    weeks: 'Week 10 onward',
    title: 'Depart With Casa',
    description:
      'Clothbound field guide posted to your door, plus 24-hour Swiss concierge support from takeoff to return.',
    startCol: 10,
    spanCols: 1,
  },
];

export const AVAILABILITY_MONTHS: AvailabilityMonth[] = [
  { month: 'Dec 2026', status: 'Full', fillRatio: 1 },
  { month: 'Jan 2027', status: 'Full', fillRatio: 1 },
  { month: 'Feb 2027', status: 'Few slots', fillRatio: 0.42 },
  { month: 'Mar 2027', status: 'Open', fillRatio: 1 },
  { month: 'Apr 2027', status: 'Open', fillRatio: 1 },
  { month: 'May 2027', status: 'Open', fillRatio: 1 },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'claire',
    index: '01',
    name: 'Claire Bonnard',
    role: 'Founder & Chief Journey Curator, Zürich',
    image: ASSETS.team.claire,
    bio: 'Claire founded Casa in Zürich in 2016 after a decade mapping alpine rail routes and Mediterranean heritage estates. She still reviews every Europe and Swiss departure in person.',
  },
  {
    id: 'lukas',
    index: '02',
    name: 'Lukas Brunner',
    role: 'Head of Alpine & European Routes, Zermatt',
    image: ASSETS.team.lukas,
    bio: 'Born in Valais, Lukas leads our mountain, glacier and Nordic coastal curations from Zermatt, testing pass openings and private rifugi every spring.',
  },
  {
    id: 'elena',
    index: '03',
    name: 'Elena Rossi',
    role: 'Mediterranean & Iberian Specialist, Zürich',
    image: ASSETS.team.elena,
  },
  {
    id: 'arjun',
    index: '04',
    name: 'Arjun Mehta',
    role: 'South & Southeast Asia Lead (India, Nepal, Indonesia), Zürich',
    image: ASSETS.team.arjun,
    bio: 'Arjun curates our Himalayan passes in Nepal, heritage palaces and Ladakh expeditions in India, and island sanctuaries across Indonesia.',
  },
  {
    id: 'maya',
    index: '05',
    name: 'Maya Takahashi',
    role: 'East Asia & Oceania Curator, Zürich',
    image: ASSETS.team.maya,
  },
  {
    id: 'matteo',
    index: '06',
    name: 'Matteo Bernasconi',
    role: 'Heritage Rail & Mountain Guides Director, Zermatt',
    image: ASSETS.team.matteo,
  },
  {
    id: 'sofia',
    index: '07',
    name: 'Sofia Lindholm',
    role: 'Nordic & North Atlantic Expeditions, Zürich',
    image: ASSETS.team.sofia,
    bio: 'Sofia oversees fjord sailings in Norway and wild coastal crossings across the Scottish Highlands and Hebrides.',
  },
  {
    id: 'diego',
    index: '08',
    name: 'Diego Alarcón',
    role: 'Americas & Southern Andes Lead, Zürich',
    image: ASSETS.team.diego,
  },
];

export const BELIEFS = [
  {
    number: '01',
    title: 'Scouted Before It’s Recommended',
    body: 'No chalet, mountain lodge or coastal boat enters a Casa journey unless one of our Zürich or Zermatt specialists has walked its halls after sunset and verified the route firsthand.',
    image: ASSETS.beliefs.scouting,
    imageAlt: 'Brass field compass resting on a leather-bound expedition journal and topographic trail map',
  },
  {
    number: '02',
    title: 'Paced by Daylight, Never Checklists',
    body: 'We design journeys around golden hour, local train connections and quiet village mornings—protecting slow unscheduled afternoons so places have room to unfold.',
    image: ASSETS.beliefs.daylight,
    imageAlt: 'Morning sunlight streaming across custom oak cabinetry, travel volumes and fresh botanicals',
  },
  {
    number: '03',
    title: 'Swiss Precision Behind Every Mile',
    body: 'Every departure travels with live concierge backing in Switzerland, vetted mountain guides, seamless border logistics and printed clothbound field notes built solely for you.',
    image: ASSETS.beliefs.concierge,
    imageAlt: 'Minimalist Swiss lime-plaster and timber courtyard hall filled with soft afternoon daylight',
  },
];

export const AWARDS: AwardItem[] = [
  {
    org: 'Condé Nast Traveler',
    prize: 'Gold List Specialist',
    image: ASSETS.awards.cnt,
    alt: 'Condé Nast Traveler Gold List 2026 sculpture trophy',
  },
  {
    org: 'Travel + Leisure',
    prize: 'World’s Best Tour Operator',
    image: ASSETS.awards.tl,
    alt: 'Travel + Leisure World’s Best sculpture trophy',
  },
  {
    org: 'Swiss Tourism',
    prize: 'Milestone Excellence',
    image: ASSETS.awards.swiss,
    alt: 'Swiss Tourism Milestone Award sculpture trophy',
  },
  {
    org: 'Nat Geo Traveller',
    prize: 'Editor’s Collection',
    image: ASSETS.awards.natgeo,
    alt: 'National Geographic Traveller Editor’s Pick sculpture trophy',
  },
  {
    org: 'Pure Life Experiences',
    prize: 'Transformative Travel',
    image: ASSETS.awards.pure,
    alt: 'Pure Life Experiences Experiential Honors sculpture trophy',
  },
  {
    org: 'Alpine Heritage Guild',
    prize: 'Low-Impact Charter',
    image: ASSETS.awards.alpine,
    alt: 'Alpine Heritage Guild conservation award trophy',
  },
  {
    org: 'Small Luxury Partners',
    prize: 'European Curator Award',
    image: ASSETS.awards.slh,
    alt: 'Small Luxury Curator Partner award trophy',
  },
];
