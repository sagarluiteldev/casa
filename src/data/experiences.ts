import { ASSETS } from './assets';

export interface ExperienceDeliverableGroup {
  tier: string;
  image: string;
  items: string[];
}

export interface ExperiencePricingTier {
  name: 'Classic' | 'Atelier' | 'Private Horizon';
  summary: string;
  projectPrice: string;
  projectDuration: string;
  retainerPrice: string;
  retainerNote: string;
}

export interface ExperienceStep {
  title: string;
  body: string;
}

export interface ExperienceItem {
  number: string;
  slug: string;
  title: string;
  shortDesc: string;
  heroDesc: string;
  image: string;
  imageAlt: string;
  video?: string;
  videoPoster?: string;
  tags: string[];
  howItRunsIntro: string;
  steps: ExperienceStep[];
  whyCopy: [string, string];
  whoItsFor: { title: string; copy: string }[];
  whatYouGet: ExperienceDeliverableGroup[];
  relatedDestinationSlugs: [string, string, string];
  quote: {
    text: string;
    author: string;
    role: string;
    avatar: string;
  };
  pricing: ExperiencePricingTier[];
  defaultWeeks: { start: number; span: number };
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    number: '01',
    slug: 'alpine-and-european-trails',
    title: 'Alpine & Mountain Trails',
    shortDesc:
      'High passes across Switzerland, the Dolomites and Pyrenees paced around ridge weather and quiet mountain inns.',
    heroDesc:
      'Guided multi-valley walking and high-altitude stays across Switzerland, Italy and Spain—timed around first light, quiet passes and warm larchwood chalets.',
    image: ASSETS.experiences.alpine,
    imageAlt: 'Engadin alpine village glowing at blue hour beside a reflective Swiss mountain lake',
    video: ASSETS.europeFilm,
    videoPoster: ASSETS.europeFilmPoster,
    tags: ['Swiss Alps', 'Dolomites', 'Private guides', 'High huts'],
    howItRunsIntro:
      'Four calm phases, from mountain brief in Zürich to step-by-step ridge timing.',
    steps: [
      {
        title: 'Brief',
        body: 'We listen to how far you love to walk each day, altitude comfort and whether luggage should travel ahead.',
      },
      {
        title: 'Scout',
        body: 'Our Zermatt desk selects valleys open for your exact snowline and wildflower season.',
      },
      {
        title: 'Reserve',
        body: 'Private IFMGA guides, historic mountain inns and glacier rail seats locked in directly.',
      },
      {
        title: 'Walk',
        body: 'Daily dawn weather checks from Switzerland with effortless valley adjustments whenever clouds roll in.',
      },
    ],
    whyCopy: [
      'Most mountain holidays crowd people onto the same three cable cars at noon. Stepping onto a ridge at seven in the morning or lingering until alpenglow changes everything.',
      'From our Zermatt house, we build ridge-to-valley itineraries with luggage forwarding, heated boot rooms and cellar dinners waiting at the end of every trail.',
    ],
    whoItsFor: [
      {
        title: 'Unhurried Walkers',
        copy: 'You want four to six hours on dramatic high trails each day, followed by good linen and hot timber saunas.',
      },
      {
        title: 'Families Crossing Generations',
        copy: 'Routes combining valley electric cars and panoramic rail with optional summit ridges for stronger hikers.',
      },
      {
        title: 'Seasoned Alpinists',
        copy: 'Quiet back-country passes linking Engadin, South Tyrol and Valais away from weekend day-trippers.',
      },
    ],
    whatYouGet: [
      {
        tier: 'Route & Maps',
        image: ASSETS.destinations.switzerland,
        items: [
          'Swisstopo & offline GPS trail packs',
          'Luggage transfers between every valley',
          'Backup bad-weather cultural alternatives',
        ],
      },
      {
        tier: 'Stays & Guides',
        image: ASSETS.destinations.italy,
        items: [
          'Licensed IFMGA mountain & glacier guides',
          'Stone-and-timber historic inns & private chalets',
          'Chef-hosted rifugio & alpine farm lunches',
        ],
      },
      {
        tier: 'Live Support',
        image: ASSETS.ateliers.zermatt,
        items: [
          'Printed clothbound valley dossier',
          'Daily weather check from Zermatt desk',
          '24-hour direct Swiss concierge line',
        ],
      },
    ],
    relatedDestinationSlugs: [
      'engadin-zermatt-switzerland',
      'dolomites-south-tyrol-italy',
      'asturias-coast-spain',
    ],
    quote: {
      text: 'Standing by the lake in Sils at blue hour with not another soul in sight made us feel like the valley had opened solely for us.',
      author: 'Henrik & Laura Baumann',
      role: 'Private travellers, Basel',
      avatar: ASSETS.travelers.henrik,
    },
    pricing: [
      {
        name: 'Classic',
        summary: '7-night single-region Swiss or Dolomites valley circuit.',
        projectPrice: 'CHF 6.8k',
        projectDuration: 'per guest, 7 nights',
        retainerPrice: 'CHF 1.9k',
        retainerNote: 'per month, Annual House Membership',
      },
      {
        name: 'Atelier',
        summary: '9-to-12-night cross-border Alps & rail curation with private guides.',
        projectPrice: 'CHF 11.5k',
        projectDuration: 'per guest, 10 nights',
        retainerPrice: 'CHF 3.2k',
        retainerNote: 'per month, multi-trip family concierge',
      },
      {
        name: 'Private Horizon',
        summary: 'Fully chartered chalets, helicopter ridge access and bespoke staff.',
        projectPrice: 'CHF 22k+',
        projectDuration: 'per guest, 10 to 14 nights',
        retainerPrice: 'CHF 5.5k',
        retainerNote: 'per month, year-round global travel desk',
      },
    ],
    defaultWeeks: { start: 1, span: 2 },
  },
  {
    number: '02',
    slug: 'coastal-and-archipelago-yachting',
    title: 'Coastal & Island Voyages',
    shortDesc:
      'Skippered sailboats and historic harbours across Norway, northern Spain, Greece, Scotland and Indonesia.',
    heroDesc:
      'Private coastal itineraries following evening harbour light—from Arctic Lofoten fjords and Cantabrian estuaries to Cycladic anchorages and eastern Indonesian reefs.',
    image: ASSETS.experiences.coastal,
    imageAlt: 'Whitewashed Cycladic village glowing above calm Aegean harbour waters at blue hour',
    video: ASSETS.europeFilm,
    videoPoster: ASSETS.europeFilmPoster,
    tags: ['Norway Fjords', 'Cyclades', 'Asturias', 'Indonesia Phinisi'],
    howItRunsIntro:
      'Built around tides, wind patterns and late-afternoon harbour arrivals.',
    steps: [
      {
        title: 'Waters',
        body: 'Choose Arctic granite fjords, Mediterranean coves or tropical Indonesian reef straits.',
      },
      {
        title: 'Vessel',
        body: 'We match boat scale and crew—classic wooden schooner, quiet fjord yacht or coastal manor base.',
      },
      {
        title: 'Harbours',
        body: 'Anchorages selected for quiet twilight moorings and shore dinners once day boats clear.',
      },
      {
        title: 'Sail',
        body: 'Flexible captain routing tuned daily to wind windows and sea conditions.',
      },
    ],
    whyCopy: [
      'A coast looks entirely different from the water at twilight—when lanterns switch on along stone quays and mountain silhouettes darken behind the bay.',
      'We pair seasoned local captains with waterfront boathouses and cliffside stays so you wake beside calm anchorages every morning.',
    ],
    whoItsFor: [
      {
        title: 'Sea-Minded Travellers',
        copy: 'You prefer quiet anchorages, cold-water swims or reef snorkelling over oversized cruise ports.',
      },
      {
        title: 'Coast-and-Mountain Explorers',
        copy: 'Regions like Norway, Asturias and Skye where peaks plunge straight into Atlantic inlets.',
      },
      {
        title: 'Small Private Groups',
        copy: 'Four to eight friends chartering one timber schooner with dedicated chef and marine guide.',
      },
    ],
    whatYouGet: [
      {
        tier: 'Marine & Crew',
        image: ASSETS.destinations.norway,
        items: [
          'Privately skippered sailboat or phinisi yacht',
          'Harbour fees, local pilots & coastal transfers',
          'Fresh-caught onboard & waterfront dining',
        ],
      },
      {
        tier: 'Shore Stays',
        image: ASSETS.destinations.greece,
        items: [
          'Waterfront boathouses & cliffside villas',
          'Coastal hiking guides & sea-kayak access',
          'Historic port cellar & lighthouse visits',
        ],
      },
      {
        tier: 'Weather Routing',
        image: ASSETS.destinations.spain,
        items: [
          'Tide & Meltemi/Atlantic wind contingency planning',
          'Flexible port swap guarantee',
          '24-hour Swiss operations backup',
        ],
      },
    ],
    relatedDestinationSlugs: [
      'lofoten-fjords-norway',
      'cyclades-aegean-greece',
      'bali-flores-indonesia',
    ],
    quote: {
      text: 'Our skipper knew every sheltered cove before the wind turned. Having red boathouses to ourselves at sunset was unforgettable.',
      author: 'Saskia Keller',
      role: 'Architect, Zürich',
      avatar: ASSETS.travelers.saskia,
    },
    pricing: [
      {
        name: 'Classic',
        summary: '7 nights pairing waterfront coastal hotels with private day boats.',
        projectPrice: 'CHF 7.4k',
        projectDuration: 'per guest, 7 nights',
        retainerPrice: 'CHF 1.9k',
        retainerNote: 'per month, Annual House Membership',
      },
      {
        name: 'Atelier',
        summary: '8 to 10 nights combining coastal stays and multi-day yacht charter.',
        projectPrice: 'CHF 13k',
        projectDuration: 'per guest, 9 nights',
        retainerPrice: 'CHF 3.2k',
        retainerNote: 'per month, multi-trip family concierge',
      },
      {
        name: 'Private Horizon',
        summary: 'Full private schooner or expedition vessel across archipelagos.',
        projectPrice: 'CHF 25k+',
        projectDuration: 'per guest, 10 to 14 nights',
        retainerPrice: 'CHF 5.5k',
        retainerNote: 'per month, year-round global travel desk',
      },
    ],
    defaultWeeks: { start: 2, span: 4 },
  },
  {
    number: '03',
    slug: 'asia-himalayan-and-island-expeditions',
    title: 'Asia & Himalayan Journeys',
    shortDesc:
      'Carefully paced expeditions through Indonesia, Nepal, India and Japan led by regional cultural hosts.',
    heroDesc:
      'Long-haul Asian journeys curated with Swiss calm—from Bali’s volcanic terraces and Upper Mustang’s Himalayan monasteries to Rajasthan palaces, Ladakh and Kyoto.',
    image: ASSETS.experiences.asia,
    imageAlt: 'Indonesian rice terraces and carved lantern-lit wooden pavilion beneath volcanic dawn peaks',
    video: ASSETS.asiaFilm,
    videoPoster: ASSETS.asiaFilmPoster,
    tags: ['Indonesia', 'Nepal', 'India', 'Japan'],
    howItRunsIntro:
      'Built around monsoon windows, altitude acclimatization and trusted family-run hosts.',
    steps: [
      {
        title: 'Season',
        body: 'We calibrate departures precisely between Himalayan clear windows, Bali dry trade winds and Kyoto autumn colour.',
      },
      {
        title: 'Acclimatize',
        body: 'Gentle valley progressions in Nepal and Ladakh so altitude never overshadows wonder.',
      },
      {
        title: 'Connect',
        body: 'Private historians, temple musicians, ceramicists and mountaineers across every region.',
      },
      {
        title: 'Breathe',
        body: 'Seamless domestic flights, meet-and-assist airport care and quiet garden sanctuaries between travel days.',
      },
    ],
    whyCopy: [
      'Travelling across India, Nepal, Indonesia or Japan should never feel frantic. Every mile becomes richer when grounded by deep local relationships.',
      'Our Zürich Asia desk pairs cultural scholars with Swiss-standard logistics from airport tarmac to high mountain pass.',
    ],
    whoItsFor: [
      {
        title: 'Curious Long-Haul Travellers',
        copy: 'Seeking genuine depth in Indonesia, Nepal, India or Japan without chaotic coach tours.',
      },
      {
        title: 'Mountain & Culture Seekers',
        copy: 'Pairing high passes in Mustang or Ladakh with quiet heritage residences below.',
      },
      {
        title: 'Sabbaticals & Milestone Trips',
        copy: 'Two-to-three-week multi-stop arcs designed for unhurried wonder.',
      },
    ],
    whatYouGet: [
      {
        tier: 'Asian Sanctuaries',
        image: ASSETS.destinations.indonesia,
        items: [
          'Restored Indian havelis & Japanese cedar ryokan',
          'Bali highland villas & Mustang stone lodges',
          'Private sunrise & after-hours monument entries',
        ],
      },
      {
        tier: 'Himalayan & Cultural Leads',
        image: ASSETS.destinations.nepal,
        items: [
          'Expert Sherpa, Mustang & Ladakhi mountain teams',
          'Scholars in architecture, craft & culinary history',
          'Dedicated private drivers & domestic charter care',
        ],
      },
      {
        tier: 'Smooth Logistics',
        image: ASSETS.destinations.japan,
        items: [
          'Visa, permit & restricted-area clearances',
          'Luggage forwarding across rail & island legs',
          'Live 24/7 Swiss & in-country support',
        ],
      },
    ],
    relatedDestinationSlugs: [
      'bali-flores-indonesia',
      'upper-mustang-nepal',
      'rajasthan-ladakh-india',
    ],
    quote: {
      text: 'Arjun planned every altitude step with Swiss precision—we reached Lo Manthang feeling strong, curious and deeply welcomed.',
      author: 'Amara & Thomas Vogt',
      role: 'Travellers, Zug',
      avatar: ASSETS.travelers.amara,
    },
    pricing: [
      {
        name: 'Classic',
        summary: '10 nights focused deeply on one Asian region (e.g. Bali or Kyoto).',
        projectPrice: 'CHF 9.5k',
        projectDuration: 'per guest, 10 nights',
        retainerPrice: 'CHF 1.9k',
        retainerNote: 'per month, Annual House Membership',
      },
      {
        name: 'Atelier',
        summary: '12 to 14 nights across Nepal, India or Indonesia with private charters.',
        projectPrice: 'CHF 15.5k',
        projectDuration: 'per guest, 12 nights',
        retainerPrice: 'CHF 3.2k',
        retainerNote: 'per month, multi-trip family concierge',
      },
      {
        name: 'Private Horizon',
        summary: 'Multi-country Asia arcs with private helicopters, phinisi yachts and scholars.',
        projectPrice: 'CHF 28k+',
        projectDuration: 'per guest, 14 to 21 nights',
        retainerPrice: 'CHF 5.5k',
        retainerNote: 'per month, year-round global travel desk',
      },
    ],
    defaultWeeks: { start: 3, span: 5 },
  },
  {
    number: '04',
    slug: 'heritage-rail-and-slow-crossings',
    title: 'Heritage Rail & Slow Routes',
    shortDesc:
      'Panoramic Swiss alpine railways, Iberian river trains, Highland sleeper carriages and Andean crossings.',
    heroDesc:
      'Slow ground journeys celebrating the transition between landscapes—watching lowlands climb toward snow passes from first-class observation carriages.',
    image: ASSETS.experiences.rail,
    imageAlt: 'Douro Valley river valley catching amber sunset light alongside terraced vineyards',
    tags: ['Swiss Panoramic Rail', 'Douro Line', 'Highland Sleeper', 'Andean Train'],
    howItRunsIntro:
      'Choreographed carriage-to-inn journeys where luggage moves silently behind the scenes.',
    steps: [
      {
        title: 'Gauge',
        body: 'Select panoramic day trains across the Alps, historic Iberian river tracks or coastal sleeper lines.',
      },
      {
        title: 'Seat',
        body: 'We reserve prime side-of-carriage panoramic seating timed for canyon light.',
      },
      {
        title: 'Connect',
        body: 'Station porters, waiting private cars and luggage forwarding eliminate platform stress.',
      },
      {
        title: 'Linger',
        body: 'Two-to-four-night stays directly outside quiet village stations along the way.',
      },
    ],
    whyCopy: [
      'Airports erase geography. Stepping onto a Swiss mountain train in Zürich and watching glaciers rise past your window restores scale to every mile.',
      'We stitch historic European, Japanese and Andean rail lines into seamless cross-border arcs.',
    ],
    whoItsFor: [
      {
        title: 'Flight-Free European Travellers',
        copy: 'Cross Switzerland, Italy, France, Portugal and Scotland smoothly by daylight train.',
      },
      {
        title: 'Landscape & Design Lovers',
        copy: 'Viaduct engineering, timber dining cars and quiet country platforms at dusk.',
      },
      {
        title: 'Unhurried Storytellers',
        copy: 'Time to read, watch weather turn over mountain valleys and arrive rested.',
      },
    ],
    whatYouGet: [
      {
        tier: 'Rail & Berths',
        image: ASSETS.destinations.portugal,
        items: [
          'First-class Bernina, Glacier & GoldenPass reservations',
          'Shinkansen, Highland & Andean luxury berths',
          'Door-to-door luggage courier service',
        ],
      },
      {
        tier: 'Station Sanctuaries',
        image: ASSETS.destinations.switzerland,
        items: [
          'Historic lakeside & valley inns steps from stations',
          'Private vineyard & dining stops en route',
          'Chauffeured connections to remote trailheads',
        ],
      },
      {
        tier: 'Printed Atlas',
        image: ASSETS.destinations.peru,
        items: [
          'Custom kilometer-by-kilometer route atlas',
          'Real-time platform & seat dossier',
          '24-hour Swiss ticketing concierge',
        ],
      },
    ],
    relatedDestinationSlugs: [
      'engadin-zermatt-switzerland',
      'douro-valley-portugal',
      'kyoto-alps-japan',
    ],
    quote: {
      text: 'Zero airports for nine days across Switzerland and northern Italy—just pine valleys, stone stations and impeccable timing.',
      author: 'Marc & Nina Dubois',
      role: 'Travellers, Geneva',
      avatar: ASSETS.travelers.marc,
    },
    pricing: [
      {
        name: 'Classic',
        summary: '7-night Swiss or Iberian rail circuit in historic inns.',
        projectPrice: 'CHF 6.4k',
        projectDuration: 'per guest, 7 nights',
        retainerPrice: 'CHF 1.9k',
        retainerNote: 'per month, Annual House Membership',
      },
      {
        name: 'Atelier',
        summary: '10-night multi-country European or Japanese rail expedition.',
        projectPrice: 'CHF 10.8k',
        projectDuration: 'per guest, 10 nights',
        retainerPrice: 'CHF 3.2k',
        retainerNote: 'per month, multi-trip family concierge',
      },
      {
        name: 'Private Horizon',
        summary: 'Private vintage carriage charters and flagship cross-continent rail.',
        projectPrice: 'CHF 21k+',
        projectDuration: 'per guest, 10 to 14 nights',
        retainerPrice: 'CHF 5.5k',
        retainerNote: 'per month, year-round global travel desk',
      },
    ],
    defaultWeeks: { start: 4, span: 3 },
  },
  {
    number: '05',
    slug: 'cultural-cities-and-quiet-quarters',
    title: 'Cultural & Architectural Immersion',
    shortDesc:
      'Hilltop villages, historic quarters and craft workshops in France, Spain, Portugal, Japan and India.',
    heroDesc:
      'After-hours museum keys, private architectural walks and dinners hosted by vintners, weavers and ceramicists in Europe and Asia.',
    image: ASSETS.experiences.cultural,
    imageAlt: 'Kyoto historic wooden machiya lane glowing softly with paper lanterns beside autumn maples',
    video: ASSETS.asiaFilm,
    videoPoster: ASSETS.asiaFilmPoster,
    tags: ['Architecture', 'Gastronomy', 'Artisans', 'Private Access'],
    howItRunsIntro:
      'Designed around quiet morning doors and warm neighborhood evening light.',
    steps: [
      {
        title: 'Curate',
        body: 'Tell us what moves you—Romanesque stone, textile craft, contemporary museums or regional vineyards.',
      },
      {
        title: 'Introduce',
        body: 'We arrange unhurried meetings with local restorers, curators, winemakers and chefs.',
      },
      {
        title: 'Locate',
        body: 'Stays tucked inside pedestrian historic quarters or hilltop stone estates.',
      },
      {
        title: 'Linger',
        body: 'Plenty of afternoon room to follow a side street that wasn’t on any list.',
      },
    ],
    whyCopy: [
      'A destination feels thin when seen solely from monuments. It comes alive over kitchen tables, courtyard restoration studios and twilight town squares.',
      'We connect guests with people shaping Europe and Asia’s living heritage without feeling staged.',
    ],
    whoItsFor: [
      {
        title: 'Design & Architecture Enthusiasts',
        copy: 'Drawn to stone masonry, timber joinery, historic palaces and honest craft.',
      },
      {
        title: 'Food & Wine Travellers',
        copy: 'Curating private Douro quintas, Asturian cider houses and Kyoto kaiseki counters.',
      },
      {
        title: 'Museum & History Lovers',
        copy: 'Seeking calm scholar-led visits ahead of general public hours.',
      },
    ],
    whatYouGet: [
      {
        tier: 'Doors & Hosts',
        image: ASSETS.destinations.france,
        items: [
          'Private curator & architectural studio access',
          'Master weaver, potter & winemaker visits',
          'Neighborhood table bookings reserved months ahead',
        ],
      },
      {
        tier: 'Historic Residences',
        image: ASSETS.destinations.japan,
        items: [
          'Restored stone bastides & heritage palazzos',
          'Kyoto wooden machiya & Rajasthani havelis',
          'Quiet courtyard sanctuaries near historic centers',
        ],
      },
      {
        tier: 'Notes',
        image: ASSETS.destinations.india,
        items: [
          'Bespoke reading & listening lists before departure',
          'Private neighborhood walking maps',
          'Direct Zürich curator adjustments anytime',
        ],
      },
    ],
    relatedDestinationSlugs: [
      'luberon-provence-france',
      'kyoto-alps-japan',
      'rajasthan-ladakh-india',
    ],
    quote: {
      text: 'Every village market felt personal—our host introduced us to olive millers and bakers her family had known for decades.',
      author: 'Amara & Thomas Vogt',
      role: 'Travellers, Zug',
      avatar: ASSETS.travelers.amara,
    },
    pricing: [
      {
        name: 'Classic',
        summary: '7 nights exploring one European or Asian heritage region.',
        projectPrice: 'CHF 7.2k',
        projectDuration: 'per guest, 7 nights',
        retainerPrice: 'CHF 1.9k',
        retainerNote: 'per month, Annual House Membership',
      },
      {
        name: 'Atelier',
        summary: '10 nights with scholar-led private entries and cellar residences.',
        projectPrice: 'CHF 12.2k',
        projectDuration: 'per guest, 10 nights',
        retainerPrice: 'CHF 3.2k',
        retainerNote: 'per month, multi-trip family concierge',
      },
      {
        name: 'Private Horizon',
        summary: 'Collector-level curation across European capitals, Japan and India.',
        projectPrice: 'CHF 24k+',
        projectDuration: 'per guest, 10 to 14 nights',
        retainerPrice: 'CHF 5.5k',
        retainerNote: 'per month, year-round global travel desk',
      },
    ],
    defaultWeeks: { start: 5, span: 4 },
  },
  {
    number: '06',
    slug: 'oceania-and-americas-wilderness',
    title: 'Oceania & Americas Wilderness',
    shortDesc:
      'Far-horizon escapes to New Zealand fiords, French Polynesian atolls, Patagonian estancias and Peru’s High Andes.',
    heroDesc:
      'Big-horizon wilderness routes across Oceania and the Americas, anchored by working estancias, reef lagoons and Alpine-grade field logistics.',
    image: ASSETS.experiences.sanctuaries,
    imageAlt: 'Dramatic mountain spires catching coral sunset light over green meadows and alpine sanctuary',
    tags: ['New Zealand', 'French Polynesia', 'Patagonia', 'Peru Andes'],
    howItRunsIntro:
      'Long-haul pacing built around jet-lag recovery, private flights and weather buffers.',
    steps: [
      {
        title: 'Pace',
        body: 'Thoughtful arrival buffer nights so ocean or mountain mornings feel restorative from day one.',
      },
      {
        title: 'Access',
        body: 'Working Patagonian estancias, South Island high-country lodges and outer Pacific motus.',
      },
      {
        title: 'Guide',
        body: 'Glacier mountaineers, archaeologists and marine skippers matched to your curiosity.',
      },
      {
        title: 'Protect',
        body: 'Built-in contingency days so mountain winds or seas never break the trip.',
      },
    ],
    whyCopy: [
      'Crossing half a hemisphere deserves deep quiet at the other end—waking beneath Patagonian granite horns, drifting across Tuamotu passes or walking silent Fiordland trails.',
      'We run the same meticulous Swiss operational discipline for southern hemisphere expeditions as we do in our own Engadin backyard.',
    ],
    whoItsFor: [
      {
        title: 'Horizon-Seekers',
        copy: 'Travellers ready for raw geological scale in Patagonia, Fiordland, Peru or outer Pacific atolls.',
      },
      {
        title: 'Active Families & Sabbaticals',
        copy: 'Multi-week southern hemisphere summers timed between November and April.',
      },
      {
        title: 'Conservation Supporters',
        copy: 'Stays funding native rainforest restoration, estancia rewilding and reef protection.',
      },
    ],
    whatYouGet: [
      {
        tier: 'Southern Sanctuaries',
        image: ASSETS.destinations.newzealand,
        items: [
          'Bordering Patagonian estancias & Fiordland stations',
          'Tuamotu outer-atoll retreats & Sacred Valley casitas',
          'Private light-aircraft & helicopter connections',
        ],
      },
      {
        tier: 'Field Specialists',
        image: ASSETS.destinations.patagonia,
        items: [
          'Andean & Southern Alps glacier guides',
          'Peruvian historians & Polynesian reef skippers',
          'Private sunrise trail & heritage rail entry',
        ],
      },
      {
        tier: 'Expedition Desk',
        image: ASSETS.destinations.peru,
        items: [
          'Custom seasonal packing & gear dossier',
          'Flight routing & VIP tarmac transfers',
          '24-hour Zürich flight & weather watch',
        ],
      },
    ],
    relatedDestinationSlugs: [
      'fiordland-southern-alps-new-zealand',
      'torres-del-paine-patagonia',
      'sacred-valley-peru',
    ],
    quote: {
      text: 'Having Doubtful Sound in dead silence after rain with waterfalls pouring off every cliff felt like the edge of the earth.',
      author: 'Henrik & Laura Baumann',
      role: 'Private travellers, Basel',
      avatar: ASSETS.travelers.henrik,
    },
    pricing: [
      {
        name: 'Classic',
        summary: '9-to-10-night focused wilderness arc in New Zealand, Peru or Polynesia.',
        projectPrice: 'CHF 10.5k',
        projectDuration: 'per guest, 9 nights',
        retainerPrice: 'CHF 1.9k',
        retainerNote: 'per month, Annual House Membership',
      },
      {
        name: 'Atelier',
        summary: '11-to-14-night Patagonia, Fiordland or South Pacific circuit with private charters.',
        projectPrice: 'CHF 17.5k',
        projectDuration: 'per guest, 12 nights',
        retainerPrice: 'CHF 3.2k',
        retainerNote: 'per month, multi-trip family concierge',
      },
      {
        name: 'Private Horizon',
        summary: 'Combined Andes, Pacific atoll and Southern Alps multi-week odyssey.',
        projectPrice: 'CHF 32k+',
        projectDuration: 'per guest, 16 to 21 nights',
        retainerPrice: 'CHF 5.5k',
        retainerNote: 'per month, year-round global travel desk',
      },
    ],
    defaultWeeks: { start: 7, span: 4 },
  },
];

export const EXPERIENCE_FAQS = [
  {
    q: 'Can we book a single European getaway, or only grand multi-week expeditions?',
    a: 'Book a four-night Swiss alpine crossing or a three-week multi-continent arc. Most guests begin with a week in Europe—Switzerland, Norway, northern Spain or Italy—and return to Casa for Asia, Oceania or the Americas.',
  },
  {
    q: 'How do Casa planning fees and trip bookings work?',
    a: 'All itineraries are transparently quoted in Swiss Francs (CHF) with direct hotel and guide agreements. Deposits confirm your lodges and rail seats, with final settlement 60 days prior to departure.',
  },
  {
    q: 'Who handles our trip while we are actually travelling?',
    a: 'The exact Zürich or Zermatt specialist who sketched your route monitors your flights, train connections and mountain weather every day—reachable 24/7 via direct line.',
  },
  {
    q: 'Do you arrange international flights as well as trains and local lodges?',
    a: 'Yes. We coordinate international business and commercial air routing alongside private charters, first-class European rail, scenic boats and airport tarmac meets.',
  },
];
