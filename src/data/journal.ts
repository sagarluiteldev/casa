import { ASSETS } from './assets';

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  subheadings?: { title: string; body: string }[];
  image?: { src: string; alt: string };
}

export interface JournalArticle {
  slug: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  author: string;
  authorRole: string;
  authorImage: string;
  authorBio: string;
  featured?: boolean;
  lead: string[];
  sections: ArticleSection[];
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'why-we-design-around-blue-hour',
    category: 'Alps & Europe',
    date: 'Nov 14, 2026',
    readTime: '4 min read',
    title: 'Why We Plan Every European Route Around the Last Hour of Light.',
    excerpt:
      'Day-trippers leave mountain villages and coastal harbours at five o’clock. That’s when Switzerland, Norway and northern Spain actually open up.',
    image: ASSETS.journal.engadin,
    imageAlt: 'Engadin village glowing warmly beside an alpine lake beneath rose-lit Swiss peaks at twilight',
    author: 'Claire Bonnard',
    authorRole: 'Founder & Chief Journey Curator, Zürich',
    authorImage: ASSETS.team.claire,
    authorBio:
      'Claire founded Casa in Zürich in 2016 after a decade mapping alpine rail routes and coastal villages across Europe.',
    featured: true,
    lead: [
      'Watch any great alpine lake or coastal harbour between four-thirty and seven in the evening. Coaches pull away, day ferries clear the pier, shutters open along stone lanes and kitchen chimneys send up their first woodsmoke.',
      'For ten years at Casa, we have built itineraries backwards from blue hour—choosing where you sleep by how a town breathes after sunset rather than how easily a bus parks beside it at noon.',
    ],
    sections: [
      {
        id: 'after-the-day-trains',
        heading: 'After the Last Train Leaves',
        paragraphs: [
          'In the Engadin, along Norway’s Lofoten fjords or down on Spain’s Costa Verde, afternoon tourism flattens every square into a queue. Ninety minutes later, locals walk dogs along the quay and mountain light turns sapphire and coral.',
          'Spending three consecutive nights in one valley ensures you experience that shift three times without packing a suitcase.',
        ],
      },
      {
        id: 'harbour-and-ridge-rhythm',
        heading: 'Timing Daylight to Terrain',
        paragraphs: [
          'In Europe’s steep valleys and coastal inlets, dawn is for walking high ridges before afternoon cloud builds, while twilight belongs to waterfront walks and unhurried dinners.',
        ],
        image: {
          src: ASSETS.journal.norwayDusk,
          alt: 'Ochre and crimson Norwegian boathouses glowing beside still Arctic fjord water at dusk',
        },
      },
      {
        id: 'three-rules-of-pace',
        heading: 'Three Rules We Never Break',
        paragraphs: [
          'Before any Casa itinerary leaves Zürich, we check it against three simple thresholds.',
        ],
        subheadings: [
          {
            title: 'Never More Than Four Hours in Transit',
            body: 'If a drive or crossing exceeds half a day, you arrive exhausted instead of observant. We break long distances with quiet lake or vineyard stops.',
          },
          {
            title: 'Two-to-Four-Night Anchors',
            body: 'One-night hotel hops turn holidays into logistics. Three nights let a town know your morning coffee order.',
          },
        ],
      },
    ],
  },
  {
    slug: 'northern-spain-where-mountains-meet-atlantic',
    category: 'Coastlines',
    date: 'Oct 28, 2026',
    readTime: '4 min read',
    title: 'Asturias and Cantabria: Where Jagged Peaks Drop Straight Into Fishing Harbours.',
    excerpt:
      'Forty minutes separates Atlantic surf estuaries from 2,500-meter limestone ridges in northern Spain. Our favourite autumn European drive.',
    image: ASSETS.journal.asturiasCoast,
    imageAlt: 'Northern Spanish terracotta coastal harbour glowing at sunset below Cantabrian peaks',
    author: 'Elena Rossi',
    authorRole: 'Mediterranean & Iberian Specialist, Zürich',
    authorImage: ASSETS.team.elena,
    authorBio:
      'Elena leads Iberian, Italian and Aegean route scouting for Casa from Zürich and Lugano.',
    lead: [
      'Drive west out of San Sebastián along the green northern shelf of Spain and the climate shifts into misty Atlantic coves, red-tiled fishing ports and sudden vertical limestone cliffs.',
      'Most Europe first-timers skip straight to Madrid or Andalusia, leaving Asturias’ tranquil marinas and apple-orchard valleys to Spanish families.',
    ],
    sections: [
      {
        id: 'coast-to-picos',
        heading: 'Forty Minutes From Pier to Ridge',
        paragraphs: [
          'Few places in Europe pack such vertical drama into so compact a corner: morning sea air over turquoise river estuaries, afternoon walks beneath the soaring spires of Picos de Europa.',
        ],
      },
      {
        id: 'stay-in-stone-casonas',
        heading: 'Stone Casonas & Harbour Tables',
        paragraphs: [
          'Our favourite base sits two hills inland behind a timbered cider mill—quiet at night, ten minutes down cobbled lanes for grilled sea bream as harbour lights flicker on.',
        ],
      },
    ],
  },
  {
    slug: 'crossing-indonesia-between-rice-terraces-and-flores',
    category: 'Asia',
    date: 'Oct 9, 2026',
    readTime: '3 min read',
    title: 'Beyond Southern Bali: Pairing Highland Terraces With the Flores Sea.',
    excerpt:
      'Skip the beach traffic and combine northern Bali’s quiet misty rice valleys with a week aboard a private wooden phinisi schooner.',
    image: ASSETS.journal.baliDawn,
    imageAlt: 'Indonesian rice terraces and carved wooden pavilion lit softly by golden sunrise mist',
    author: 'Arjun Mehta',
    authorRole: 'South & Southeast Asia Lead, Zürich',
    authorImage: ASSETS.team.arjun,
    authorBio:
      'Arjun designs Casa’s journeys across Indonesia, Nepal, India and the broader Himalayan arc.',
    lead: [
      'Bali still holds astonishing calm the moment you climb north of Ubud into emerald valley bowls watered by thousand-year-old subak irrigation springs.',
      'Step onto a veranda before six in the morning and volcanic silhouettes rise above mist while offerings drift gently past carved teak pillars.',
    ],
    sections: [
      {
        id: 'eastward-by-sail',
        heading: 'Sailing East Into Empty Straits',
        paragraphs: [
          'After four contemplative upland days, a short morning hop to Labuan Bajo trades jungle terraces for cobalt reefs, pink sandbars and volcanic calderas explored under full timber sail.',
        ],
      },
    ],
  },
  {
    slug: 'acclimatizing-slowly-on-upper-mustang-trails',
    category: 'Himalayas',
    date: 'Sep 21, 2026',
    readTime: '4 min read',
    title: 'How We Pace Upper Mustang in Nepal So Altitude Feels Effortless.',
    excerpt:
      'Reaching Nepal’s walled sky-kingdom behind Annapurna isn’t a race. Our Zermatt-tested acclimatization rhythm for high Himalayan trails.',
    image: ASSETS.journal.mustangPass,
    imageAlt: 'Golden sunset light bursting across high Himalayan ridges overlooking a winding valley river in Nepal',
    author: 'Lukas Brunner',
    authorRole: 'Head of Alpine & European Routes, Zermatt',
    authorImage: ASSETS.team.lukas,
    authorBio:
      'Born in Valais, Lukas pairs Swiss high-altitude logistics with Nepal and Patagonia mountain expeditions.',
    lead: [
      'Upper Mustang sits in the dry rain shadow north of Annapurna—a world of ochre cliffs, twelfth-century Tibetan cave frescoes and snow peaks rimming the horizon.',
      'Treating high Himalayan passes with Swiss mountaineering patience—climbing high, sleeping slightly lower, hydrating and building two-night rests—makes 3,840 meters feel celebratory instead of gruelling.',
    ],
    sections: [
      {
        id: 'two-desks-one-standard',
        heading: 'Alpine Rigour, Himalayan Warmth',
        paragraphs: [
          'Every Nepal itinerary is cross-checked by both our Zermatt guide desk and Kathmandu Sherpa partners before a guest boards a flight in Zürich.',
        ],
      },
    ],
  },
  {
    slug: 'kyoto-backstreets-after-five',
    category: 'Asia',
    date: 'Sep 4, 2026',
    readTime: '3 min read',
    title: 'Quiet Kyoto: Walking Canal Lanes and Maple Courtyards After Sunset.',
    excerpt:
      'Where cedar machiya doors glow amber beside mossy stone pagodas, and which historic inns still welcome travellers by personal introduction.',
    image: ASSETS.journal.kyotoLanterns,
    imageAlt: 'Kyoto wooden canal lane and stone pagoda glowing warmly among crimson autumn maples at twilight',
    author: 'Maya Takahashi',
    authorRole: 'East Asia & Oceania Curator, Zürich',
    authorImage: ASSETS.team.maya,
    authorBio:
      'Maya curates Japan, New Zealand and French Polynesia journeys for Casa from Zürich.',
    lead: [
      'Kyoto can feel busy around iconic temple gates at midday, yet walk three blocks east along narrow stone canals as dusk drops and paper lanterns light up cedar lattices in near silence.',
    ],
    sections: [
      {
        id: 'early-doors-and-kiso-valleys',
        heading: 'Early Temple Doors & Mountain Inns',
        paragraphs: [
          'We time moss-garden visits for private seven-o’clock entries before moving north into forested Kiso Valley ryokan heated by cypress baths.',
        ],
      },
    ],
  },
  {
    slug: 'reading-weather-in-the-hebrides',
    category: 'North Atlantic',
    date: 'Aug 18, 2026',
    readTime: '3 min read',
    title: 'Why North Atlantic Weather Makes the Hebrides and Skye Better, Not Worse.',
    excerpt:
      'Lavender dusk reflections across sea lochs only appear between Atlantic squalls. Learning to travel with changing Scottish skies.',
    image: ASSETS.journal.skyeLochs,
    imageAlt: 'Twin whitewashed Highland crofts glowing on a Hebridean rocky peninsula surrounded by quiet twilight water',
    author: 'Sofia Lindholm',
    authorRole: 'Nordic & North Atlantic Expeditions, Zürich',
    authorImage: ASSETS.team.sofia,
    authorBio:
      'Sofia scouts coastal Norway, Scotland and North Atlantic islands for Casa.',
    lead: [
      'Visitors ask when Scotland’s weather is guaranteed calm. The honest answer is never—and that shifting slate-to-violet light is half of why Skye and Harris stay unforgettable.',
    ],
    sections: [
      {
        id: 'peat-fires-and-buffer-days',
        heading: 'Pack Wool, Leave Room in the Plan',
        paragraphs: [
          'Building flexible boat days around waterfront stone lodges lets you wait out a morning squall beside a peat hearth and step outside into mirror-flat twilight.',
        ],
      },
    ],
  },
  {
    slug: 'why-we-still-print-clothbound-field-books',
    category: 'Swiss House',
    date: 'Jul 29, 2026',
    readTime: '3 min read',
    title: 'Every Casa Departure Still Travels With a Printed Clothbound Field Book.',
    excerpt:
      'Apps lose signal above 2,800 meters and on outer coral atolls. Why Swiss bookbinding remains part of every journey we design.',
    image: ASSETS.journal.fieldbook,
    imageAlt: 'Open clothbound travel field book and pen beside planning workstation on warm oak desk',
    author: 'Matteo Bernasconi',
    authorRole: 'Heritage Rail & Guides Director, Zermatt',
    authorImage: ASSETS.team.matteo,
    authorBio:
      'Matteo oversees Swiss rail bookings, mountain guides and Casa’s printed expedition field books.',
    lead: [
      'Two weeks before your departure leaves Zürich, a linen-bound pocket volume lands on your table—printed with your train platforms, walking elevation notes, local bakers and direct emergency contacts.',
    ],
    sections: [
      {
        id: 'paper-survives-altitudes',
        heading: 'Zero Battery Required',
        paragraphs: [
          'Digital itineraries sit in your inbox whenever you need a quick lookup, yet nothing beats opening a crisp page of hand-edited valley notes on a wooden train seat crossing the Alps.',
        ],
      },
    ],
  },
];
