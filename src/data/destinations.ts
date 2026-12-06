import { ASSETS } from './assets';
import type { TeamMember } from './siteData';

export type ContinentRegion = 'Europe' | 'Asia' | 'Oceania' | 'Americas';

export interface DestinationGalleryImage {
  src: string;
  alt: string;
}

export interface DestinationItem {
  slug: string;
  title: string;
  country: string;
  year: string;
  season: string;
  region: ContinentRegion;
  categories: ContinentRegion[];
  deliverables: string;
  metric: string;
  metricLabel: string;
  image: string;
  imageAlt: string;
  video?: string;
  videoPoster?: string;
  featured: boolean;
  heroStack?: boolean;
  summary: string;
  brief: [string, string];
  answer: [string, string];
  quote: {
    text: string;
    author: string;
    role: string;
    avatar?: string;
  };
  results: { figure: string; label: string }[];
  gallery: DestinationGalleryImage[];
  curatedBy: TeamMember['id'][];
}

export const DESTINATIONS: DestinationItem[] = [
  {
    slug: 'engadin-zermatt-switzerland',
    title: 'Engadin & Zermatt',
    country: 'Switzerland',
    year: '9 Nights',
    season: 'Jun – Oct · Dec – Mar',
    region: 'Europe',
    categories: ['Europe'],
    deliverables: 'Glacier rail, alpine chalets',
    metric: '2,400m',
    metricLabel: 'highest scenic pass by private rail',
    image: ASSETS.destinations.switzerland,
    imageAlt: 'Twilight panorama of an Engadin village glowing beside a calm Swiss mountain lake beneath snow-dusted peaks',
    video: ASSETS.europeFilm,
    videoPoster: ASSETS.europeFilmPoster,
    featured: true,
    heroStack: true,
    summary:
      'Our home circuit across Graubünden and Valais: quiet stone Engadin villages, high glacier rail crossings and private timber chalets above car-free Zermatt.',
    brief: [
      'Most visitors race through Switzerland on packed coach timetables, ticking off three mountain viewpoints in forty-eight hours and missing the stillness that settles over the valleys after five o’clock.',
      'We designed an unhurried east-to-west traverse from Sils Maria to Zermatt, linking historic mountain inns by private Bernina and Glacier rail carriages.',
    ],
    answer: [
      'Spend three nights in each valley rather than one. Morning ridges with a Zermatt mountain guide, lakeside stone saunas at noon, and late twilight walks once day-trains depart.',
      'Every transfer flows door-to-track without luggage friction, orchestrated directly from our Zürich and Zermatt houses.',
    ],
    quote: {
      text: 'Standing by the lake in Sils at blue hour with not another soul in sight made us feel like the valley had opened solely for us.',
      author: 'Henrik & Laura Baumann',
      role: 'Private travellers, Basel',
      avatar: ASSETS.travelers.henrik,
    },
    results: [
      { figure: '9 Nights', label: 'Unhurried two-valley pacing' },
      { figure: '2,400m', label: 'High mountain ridge walks' },
      { figure: 'Zero', label: 'Highway transfers required' },
    ],
    gallery: [
      {
        src: ASSETS.galleries.switzerland[0],
        alt: 'Blue-hour reflection of granite peaks across an Engadin alpine lake',
      },
      {
        src: ASSETS.galleries.switzerland[1],
        alt: 'Lantern-lit historic Swiss Engadin stone houses at twilight',
      },
      {
        src: ASSETS.galleries.switzerland[2],
        alt: 'Rose alpenglow catching snow-dusted alpine peaks over calm water',
      },
    ],
    curatedBy: ['claire', 'lukas', 'matteo'],
  },
  {
    slug: 'lofoten-fjords-norway',
    title: 'Sunnmøre & Lofoten',
    country: 'Norway',
    year: '8 Nights',
    season: 'May – Sep · Feb – Mar',
    region: 'Europe',
    categories: ['Europe'],
    deliverables: 'Fjord yacht, rorbuer cabins',
    metric: '68°N',
    metricLabel: 'Arctic coastal harbours at dusk',
    image: ASSETS.destinations.norway,
    imageAlt: 'Ochre and crimson Nordic boathouses reflected in deep fjord waters below jagged Arctic mountain peaks at twilight',
    video: ASSETS.europeFilm,
    videoPoster: ASSETS.europeFilmPoster,
    featured: true,
    heroStack: true,
    summary:
      'Arctic coastal harbours where granite peaks rise straight out of glass-calm fjords. Private skippered sailboats, timber waterfront cabins and silent midnight light.',
    brief: [
      'Northern Norway rewards travellers who move with tides and weather windows rather than fixed tour buses. Many harbour villages sit hours from commercial airports.',
      'We built a sea-and-ridge route pairing Sunnmøre coastal towns with the outer Lofoten islands.',
    ],
    answer: [
      'Move primarily by quiet hybrid fjord vessel and local ferry, stepping directly onto wooden piers in ochre fishing hamlets.',
      'Evenings center around sea-to-table kitchens overlooking still anchorages where pastel rose sky meets cobalt granite.',
    ],
    quote: {
      text: 'Our skipper knew every sheltered cove before the wind turned. Having red boathouses to ourselves at sunset was unforgettable.',
      author: 'Saskia Keller',
      role: 'Architect, Zürich',
      avatar: ASSETS.travelers.saskia,
    },
    results: [
      { figure: '8 Nights', label: 'Across Sunnmøre & Lofoten' },
      { figure: '68°N', label: 'Arctic archipelago latitude' },
      { figure: '4', label: 'Private waterfront boathouses' },
    ],
    gallery: [
      {
        src: ASSETS.galleries.norway[0],
        alt: 'Arctic fjord harbour illuminated softly beneath towering coastal peaks',
      },
      {
        src: ASSETS.galleries.norway[1],
        alt: 'Moored wooden boats and red rorbuer cabins reflecting golden dusk light',
      },
      {
        src: ASSETS.galleries.norway[2],
        alt: 'Jagged snow-dusted Lofoten granite mountains rising above calm fjord water',
      },
    ],
    curatedBy: ['sofia', 'lukas', 'claire'],
  },
  {
    slug: 'asturias-coast-spain',
    title: 'Costa Verde & Picos',
    country: 'Spain',
    year: '7 Nights',
    season: 'Apr – Oct',
    region: 'Europe',
    categories: ['Europe'],
    deliverables: 'Coastal manor, mountain passes',
    metric: '420km',
    metricLabel: 'cliffside fishing harbours & peaks',
    image: ASSETS.destinations.spain,
    imageAlt: 'Terracotta northern Spanish coastal harbour glowing at sunset below jagged Cantabrian mountain silhouettes',
    video: ASSETS.europeFilm,
    videoPoster: ASSETS.europeFilmPoster,
    featured: true,
    heroStack: true,
    summary:
      'Wild northern Spain where Atlantic fishing harbours meet limestone peaks in under forty minutes. Cider estates, stone casonas and dramatic Cantabrian sunsets.',
    brief: [
      'Most European coastal itineraries crowd into Andalusia or Barcelona, overlooking northern Spain’s lush emerald cliffs, maritime towns and towering Picos de Europa.',
      'Travelers rarely know how to bridge coastal fishing ports with the high limestone gorges inland.',
    ],
    answer: [
      'Base in two restored seventeenth-century coastal manors before climbing into high mountain pastures for cheese-cellar lunches and eagle-ridge walks.',
      'Dusk hours belong to waterfront promenades overlooking turquoise inlets while sunset fires the mountains behind.',
    ],
    quote: {
      text: 'Every harbour felt lived-in and proud. Driving down from misty limestone gorges to grilled turbot by the marina was pure joy.',
      author: 'Marc & Nina Dubois',
      role: 'Travellers, Geneva',
      avatar: ASSETS.travelers.marc,
    },
    results: [
      { figure: '7 Nights', label: 'Coast-to-Picos mountain loop' },
      { figure: '420km', label: 'Curated scenic coastal roads' },
      { figure: '3', label: 'Historic Asturian stone stays' },
    ],
    gallery: [
      {
        src: ASSETS.galleries.spain[0],
        alt: 'Northern Spanish harbour illuminated along a turquoise estuary at dusk',
      },
      {
        src: ASSETS.galleries.spain[1],
        alt: 'Warm golden streetlights along a terracotta coastal marina at sunset',
      },
      {
        src: ASSETS.galleries.spain[2],
        alt: 'Atlantic sea cliffs and jagged Picos de Europa ridge under coral sunset clouds',
      },
    ],
    curatedBy: ['elena', 'claire', 'matteo'],
  },
  {
    slug: 'dolomites-south-tyrol-italy',
    title: 'Dolomites & Alto Adige',
    country: 'Italy',
    year: '7 Nights',
    season: 'Jun – Oct · Jan – Mar',
    region: 'Europe',
    categories: ['Europe'],
    deliverables: 'Private rifugi, alpine guides',
    metric: '3,000m',
    metricLabel: 'pale limestone spires at alpenglow',
    image: ASSETS.destinations.italy,
    imageAlt: 'Coral-pink alpenglow illuminating the jagged Dolomites peaks above Val di Funes church and emerald meadows',
    featured: true,
    summary:
      'Where Ladin alpine culture meets Italian table warmth. High-altitude architectural chalets, private ridge traverses and timber churches glowing beneath rose limestone walls.',
    brief: [
      'South Tyrol sits just south of our Swiss borders yet holds an entirely distinct character: Tyrolean timber craft paired with Venetian wine culture.',
      'Busy summer passes can overwhelm popular viewpoints unless timed around early-morning and late-evening mountain light.',
    ],
    answer: [
      'Pair hidden family-run forest hotels in Val di Funes with private mountain guides who unlock quiet back-valley trails before dawn.',
      'Afternoons linger over cellar tastings and cedar saunas facing the Odle spires as coral alpenglow settles across the peaks.',
    ],
    quote: {
      text: 'Waking before sunrise in Val di Funes with our mountain guide while mist drifted across the meadows felt deeply restorative.',
      author: 'Amara & Thomas Vogt',
      role: 'Travellers, Zug',
      avatar: ASSETS.travelers.amara,
    },
    results: [
      { figure: '7 Nights', label: 'Val di Funes & Alta Badia' },
      { figure: '3,000m', label: 'Private limestone ridge traverses' },
      { figure: '5', label: 'Winemaker & rifugio tables' },
    ],
    gallery: [
      {
        src: ASSETS.galleries.italy[0],
        alt: 'Dolomites Odle limestone towers glowing softly at sunset above emerald pasture',
      },
      {
        src: ASSETS.galleries.italy[1],
        alt: 'Traditional alpine meadows leading to a warmly lit timber-shingled valley chapel',
      },
      {
        src: ASSETS.galleries.italy[2],
        alt: 'Jagged coral-lit limestone cathedral ridges rising above pine forests',
      },
    ],
    curatedBy: ['lukas', 'elena', 'matteo'],
  },
  {
    slug: 'bali-flores-indonesia',
    title: 'Ubud & Flores Sea',
    country: 'Indonesia',
    year: '11 Nights',
    season: 'Apr – Oct',
    region: 'Asia',
    categories: ['Asia'],
    deliverables: 'Highland sanctuary, phinisi schooner',
    metric: '11 Nights',
    metricLabel: 'terraced highlands to coral islands',
    image: ASSETS.destinations.indonesia,
    imageAlt: 'Emerald Bali rice terraces, misty volcanic peaks, and a lantern-lit carved wooden pavilion reflecting golden dawn light',
    video: ASSETS.asiaFilm,
    videoPoster: ASSETS.asiaFilmPoster,
    featured: false,
    heroStack: true,
    summary:
      'Quiet highland river pavilions above emerald Bali rice terraces paired with a private wooden phinisi voyage through Flores and the Komodo archipelago.',
    brief: [
      'Too many Indonesian trips stall in traffic-heavy beach corridors, missing both the contemplative mist of central Bali’s northern hills and the wild beauty of eastern islands.',
      'We connect deep cultural immersion inland with pure open-water sailing east of Lombok.',
    ],
    answer: [
      'Begin in northern terraced valleys with architectural teak pavilions, Balinese temple musicians and dawn volcanic ridge walks.',
      'Fly east to step aboard a handcrafted timber schooner sailing turquoise straits, uninhabited sandbars and quiet reef bays.',
    ],
    quote: {
      text: 'Going from misty rice-terrace mornings in Bali to sleeping beneath southern stars on a wooden phinisi boat was seamless.',
      author: 'Henrik & Laura Baumann',
      role: 'Private travellers, Basel',
      avatar: ASSETS.travelers.henrik,
    },
    results: [
      { figure: '11 Nights', label: 'Highland estate + sailing loop' },
      { figure: '4', label: 'Private volcanic & reef anchorages' },
      { figure: '100%', label: 'Private crewed phinisi charter' },
    ],
    gallery: [
      {
        src: ASSETS.galleries.indonesia[0],
        alt: 'Golden dawn mist rising across Balinese mountain peaks and stepped paddies',
      },
      {
        src: ASSETS.galleries.indonesia[1],
        alt: 'Lush curved emerald rice terraces bathed in early tropical sunrise',
      },
      {
        src: ASSETS.galleries.indonesia[2],
        alt: 'Lantern-lit carved Balinese timber pavilion beside still lagoon water',
      },
    ],
    curatedBy: ['arjun', 'maya', 'claire'],
  },
  {
    slug: 'douro-valley-portugal',
    title: 'Douro Valley & Alentejo',
    country: 'Portugal',
    year: '8 Nights',
    season: 'Apr – Nov',
    region: 'Europe',
    categories: ['Europe'],
    deliverables: 'Heritage quintas, private river boat',
    metric: '1756',
    metricLabel: 'historic terraced vineyard estates',
    image: ASSETS.destinations.portugal,
    imageAlt: 'Terraced Douro Valley vineyards descending toward a glassy golden river beside a lit whitewashed Portuguese quinta',
    featured: false,
    summary:
      'Centuries-old schist vineyard terraces rising above the winding Douro river, paired with whitewashed Alentejo estates, olive groves and quiet Atlantic dunes.',
    brief: [
      'Portugal blends deep maritime history with slow agricultural rhythm, yet travellers often stay only in Lisbon and miss the interior valleys.',
      'We connect riverfront wine quintas with southern cork forests on a gentle north-to-south rail and private-car journey.',
    ],
    answer: [
      'Stay in family-owned eighteenth-century whitewashed quintas overlooking river bends illuminated softly at twilight.',
      'Days flow from vintage wooden rabelo boat crossings to private cellar harvests and quiet coastal dinners.',
    ],
    quote: {
      text: 'Sitting on the terrace above the Douro as twilight turned the river gold felt entirely timeless.',
      author: 'Elena & Marc Dubois',
      role: 'Travellers, Geneva',
      avatar: ASSETS.travelers.marc,
    },
    results: [
      { figure: '8 Nights', label: 'Douro terraces to Comporta coast' },
      { figure: '3', label: 'Historic estate quintas' },
      { figure: 'Private', label: 'Wooden river boat crossings' },
    ],
    gallery: [
      {
        src: ASSETS.galleries.portugal[0],
        alt: 'Terraced Douro valley overlooking mist-layered Iberian mountains',
      },
      {
        src: ASSETS.galleries.portugal[1],
        alt: 'Golden dusk light mirroring across the winding Douro River',
      },
      {
        src: ASSETS.galleries.portugal[2],
        alt: 'Warmly lit whitewashed Portuguese quinta estate surrounded by vines',
      },
    ],
    curatedBy: ['elena', 'claire'],
  },
  {
    slug: 'cyclades-aegean-greece',
    title: 'Cyclades & Milos',
    country: 'Greece',
    year: '9 Nights',
    season: 'May – Oct',
    region: 'Europe',
    categories: ['Europe'],
    deliverables: 'Island villas, Aegean sailing',
    metric: '6',
    metricLabel: 'quieter Cycladic coves by yacht',
    image: ASSETS.destinations.greece,
    imageAlt: 'Whitewashed Cycladic village cascading down volcanic cliffs to a lantern-lit Aegean harbour at blue hour',
    featured: false,
    summary:
      'Beyond crowded cruise ports: Astypalea, Milos and Folegandros linked by private sailing yacht, sculptural whitewashed cliffside suites and blue-hour tavernas.',
    brief: [
      'The Greek islands remain luminous when experienced away from megaship itineraries—where narrow marble alleys still belong to island bakers and harbour fishermen.',
      'Connecting smaller Cycladic islands smoothly requires weather-tuned marine logistics.',
    ],
    answer: [
      'Pair volcanic Milos sea caves with quieter cliffside chora villages under rose twilight and deep cobalt water.',
      'A dedicated Aegean captain watches Meltemi winds daily so every island crossing feels effortless.',
    ],
    quote: {
      text: 'Every harbour we sailed into at dusk felt discovered rather than visited. Zero crowds, pure sea salt and lantern light.',
      author: 'Saskia Keller',
      role: 'Architect, Zürich',
      avatar: ASSETS.travelers.saskia,
    },
    results: [
      { figure: '9 Nights', label: 'Three lesser-visited Cyclades' },
      { figure: '6', label: 'Hidden volcanic sea coves' },
      { figure: '100%', label: 'Private captain & cliff suites' },
    ],
    gallery: [
      {
        src: ASSETS.galleries.greece[0],
        alt: 'Aegean cliffside village illuminated at twilight above moored sailboats',
      },
      {
        src: ASSETS.galleries.greece[1],
        alt: 'Lantern reflections rippling across a sheltered Cycladic harbour',
      },
      {
        src: ASSETS.galleries.greece[2],
        alt: 'Blue-domed whitewashed chapels overlooking the open Aegean horizon',
      },
    ],
    curatedBy: ['elena', 'claire'],
  },
  {
    slug: 'luberon-provence-france',
    title: 'Luberon & Haute-Provence',
    country: 'France',
    year: '7 Nights',
    season: 'May – Oct',
    region: 'Europe',
    categories: ['Europe'],
    deliverables: 'Stone bastides, market chefs',
    metric: '18',
    metricLabel: 'hilltop limestone villages & markets',
    image: ASSETS.destinations.france,
    imageAlt: 'Honey-colored limestone Provençal hilltop village bathed in golden sunset above lavender fields and cypress ridges',
    featured: false,
    summary:
      'Dry-stone Provençal villages perched on limestone crests, morning truffle and produce markets, quiet vineyard roads and amber evenings across the Luberon.',
    brief: [
      'Provence rewards travellers who leave main highways for narrow cedar lanes connecting hilltop bastides before dusk.',
      'Timing visits around market mornings and private vineyard harvests transforms the region completely.',
    ],
    answer: [
      'Stay in a restored seventeenth-century limestone bastide framed by olive trees and lavender plains.',
      'Enjoy electric vintage rides along ridge roads, private orchard lunches and evening stargazing in Haute-Provence.',
    ],
    quote: {
      text: 'Every village market felt personal—our host introduced us to olive millers and bakers her family had known for decades.',
      author: 'Amara & Thomas Vogt',
      role: 'Travellers, Zug',
      avatar: ASSETS.travelers.amara,
    },
    results: [
      { figure: '7 Nights', label: 'Luberon to Verdon foothills' },
      { figure: '18', label: 'Quiet hilltop villages explored' },
      { figure: 'Private', label: 'Limestone estate sanctuary' },
    ],
    gallery: [
      {
        src: ASSETS.galleries.france[0],
        alt: 'Golden hour sweeping across Provence hills and lavender fields',
      },
      {
        src: ASSETS.galleries.france[1],
        alt: 'Purple lavender terraces and cypress trees glowing at dusk',
      },
      {
        src: ASSETS.galleries.france[2],
        alt: 'Historic limestone hilltop abbey and village catching warm amber sunlight',
      },
    ],
    curatedBy: ['elena', 'claire'],
  },
  {
    slug: 'skye-hebrides-scotland',
    title: 'Isle of Skye & Hebrides',
    country: 'Scotland',
    year: '8 Nights',
    season: 'May – Sep',
    region: 'Europe',
    categories: ['Europe'],
    deliverables: 'Highland crofts, sea-loch boats',
    metric: '5',
    metricLabel: 'remote Highland estate & island stays',
    image: ASSETS.destinations.scotland,
    imageAlt: 'Dramatic dark Quiraing basalt cliffs and sea loch reflecting lavender dusk clouds beside a glowing Scottish stone lodge',
    featured: false,
    summary:
      'North Atlantic light over jagged Quiraing basalt ridges, peat fires inside whitewashed Highland loch lodges and sea-eagle crossings to the Outer Hebrides.',
    brief: [
      'Scotland’s west coast shifts hour by hour between Atlantic squalls and luminous violet twilight over mirror-still sea lochs.',
      'Reaching remote croft lodges and Harris beaches smoothly demands thoughtful ferry and private-skipper choreography.',
    ],
    answer: [
      'Spend nights inside architectural whitewashed stone lodges right on the water’s edge, guided by local botanists and sea skippers.',
      'Pair dramatic Skye ridge walks with quiet shellfish boats and single-malt cooperage visits across the Minch.',
    ],
    quote: {
      text: 'Watching lavender clouds mirror on the loch outside our stone cottage after a long ridge hike was magic.',
      author: 'Henrik & Laura Baumann',
      role: 'Private travellers, Basel',
      avatar: ASSETS.travelers.henrik,
    },
    results: [
      { figure: '8 Nights', label: 'Skye & Outer Hebrides crossing' },
      { figure: '5', label: 'Waterfront stone lodges' },
      { figure: 'Private', label: 'Hebridean wildlife boat' },
    ],
    gallery: [
      {
        src: ASSETS.galleries.scotland[0],
        alt: 'Twin whitewashed Highland crofts glowing on a rocky Hebridean peninsula at dusk',
      },
      {
        src: ASSETS.galleries.scotland[1],
        alt: 'Mirror reflection of lavender clouds across a quiet Scottish sea loch',
      },
      {
        src: ASSETS.galleries.scotland[2],
        alt: 'Misty Quiraing basalt ridges rising dramatically over the Atlantic coast',
      },
    ],
    curatedBy: ['sofia', 'lukas'],
  },
  {
    slug: 'upper-mustang-nepal',
    title: 'Upper Mustang & Annapurna',
    country: 'Nepal',
    year: '12 Nights',
    season: 'Mar – May · Sep – Nov',
    region: 'Asia',
    categories: ['Asia'],
    deliverables: 'Himalayan lodges, cultural guides',
    metric: '3,840m',
    metricLabel: 'walled desert kingdom behind the Himalayas',
    image: ASSETS.destinations.nepal,
    imageAlt: 'Sunrise glow hitting high Himalayan snow ridges above mist-filled mountain valleys in Nepal',
    featured: false,
    summary:
      'Beyond the rain shadow of Annapurna into Upper Mustang’s ochre canyon monasteries, high snow passes, helicopter ridge hops and intimate Himalayan lodges.',
    brief: [
      'Nepal offers far more than crowded base-camp treks: behind the Annapurna massif lies the ancient Mustang plateau, rich in Tibetan cliff monasteries and quiet stone villages.',
      'High-altitude comfort requires deliberate acclimatization pacing and trusted Sherpa and Mustang hosts.',
    ],
    answer: [
      'Ascend gradually from Pokhara’s lakeside forests to Kagbeni and walled Lo Manthang in warm stone heritage lodges.',
      'Private monastery visits, dawn Annapurna panoramic flights and unhurried ridgeline days shaped around altitude safety.',
    ],
    quote: {
      text: 'Arjun planned every altitude step with Swiss precision—we reached Lo Manthang feeling strong, curious and deeply welcomed.',
      author: 'Amara & Thomas Vogt',
      role: 'Travellers, Zug',
      avatar: ASSETS.travelers.amara,
    },
    results: [
      { figure: '12 Nights', label: 'Kathmandu, Pokhara & Mustang' },
      { figure: '3,840m', label: 'Acclimatized pass elevation' },
      { figure: '100%', label: 'Licensed local Himalayan guides' },
    ],
    gallery: [
      {
        src: ASSETS.galleries.nepal[0],
        alt: 'Himalayan ridge illuminated by alpenglow above pine-forested valley mist',
      },
      {
        src: ASSETS.galleries.nepal[1],
        alt: 'Snow-dusted sheer limestone cliff rising above autumn Himalayan slopes',
      },
      {
        src: ASSETS.galleries.nepal[2],
        alt: 'Golden sun breaking through dark Himalayan storm clouds over winding river valley',
      },
    ],
    curatedBy: ['arjun', 'lukas'],
  },
  {
    slug: 'rajasthan-ladakh-india',
    title: 'Udaipur & Ladakh',
    country: 'India',
    year: '12 Nights',
    season: 'Oct – Mar · Jun – Sep',
    region: 'Asia',
    categories: ['Asia'],
    deliverables: 'Heritage palaces, desert camps',
    metric: '3,500m',
    metricLabel: 'from Lake Pichola palaces to trans-Himalayan valleys',
    image: ASSETS.destinations.india,
    imageAlt: 'Pink sandstone lattice facade of Hawa Mahal palace in Jaipur mirrored in quiet rainwater',
    featured: false,
    summary:
      'A dialogue between northern India’s sandstone lakeside palaces in Udaipur and the vast, star-filled silence of Ladakh’s Indus Valley monasteries and tented retreats.',
    brief: [
      'India’s scale can feel overwhelming when compressed into rushed golden-triangle buses.',
      'Focusing on two distinct worlds—water-bound Rajput heritage and high trans-Himalayan stillness—reveals India at its most contemplative.',
    ],
    answer: [
      'Stay in restored lakeside havelis and stepwell estates with private textile historians and boatmen at dawn.',
      'Head north in summer months to Ladakh’s sunlit white monasteries, apricot orchards and wool-lined desert camps.',
    ],
    quote: {
      text: 'Every courtyard, spice table and monastery morning felt serene rather than hurried. India through Casa’s eyes changed how we travel.',
      author: 'Saskia Keller',
      role: 'Architect, Zürich',
      avatar: ASSETS.travelers.saskia,
    },
    results: [
      { figure: '12 Nights', label: 'Udaipur, Jodhpur & Leh' },
      { figure: '3,500m', label: 'Indus Valley high passes' },
      { figure: '5', label: 'Heritage palaces & field camps' },
    ],
    gallery: [
      {
        src: ASSETS.galleries.india[0],
        alt: 'Sandstone Rajput palace arches glowing in late afternoon Rajasthan sunlight',
      },
      {
        src: ASSETS.galleries.india[1],
        alt: 'Lone silhouette contemplating the sunrise Taj Mahal reflected along quiet marble pools',
      },
      {
        src: ASSETS.galleries.india[2],
        alt: 'Amber twilight reflecting across palace courtyards and tranquil Indian heritage lakes',
      },
    ],
    curatedBy: ['arjun', 'claire'],
  },
  {
    slug: 'kyoto-alps-japan',
    title: 'Kyoto & Japanese Alps',
    country: 'Japan',
    year: '10 Nights',
    season: 'Mar – May · Oct – Dec',
    region: 'Asia',
    categories: ['Asia'],
    deliverables: 'Cedar ryokan, private tea houses',
    metric: '6',
    metricLabel: 'private cedar ryokan & garden temples',
    image: ASSETS.destinations.japan,
    imageAlt: 'Historic Kyoto cedar machiya townhouses and stone pagoda glowing with warm lanterns beside crimson autumn maples at twilight',
    video: ASSETS.asiaFilm,
    videoPoster: ASSETS.asiaFilmPoster,
    featured: false,
    summary:
      'Lantern-lit Kyoto machiya lanes, private pre-opening temple gardens, cypress-bath ryokan in the Kiso Valley and Shinkansen mountain crossings.',
    brief: [
      'Japan’s finest craft traditions—pottery kilns, kaiseki kitchens and moss gardens—stay closed to walk-ins and require patient personal introductions.',
      'Combining Kyoto’s cultural depth with quiet alpine post towns restores balance to the journey.',
    ],
    answer: [
      'Pair architectural Kyoto townhouses with forested hot-spring ryokan along historic Nakasendo trails.',
      'Private garden historians, ceramic studio visits and dusk lantern walks away from daytime crowds.',
    ],
    quote: {
      text: 'Entering a quiet moss garden at dawn before anyone else arrived was a memory we will carry forever.',
      author: 'Marc & Nina Dubois',
      role: 'Travellers, Geneva',
      avatar: ASSETS.travelers.marc,
    },
    results: [
      { figure: '10 Nights', label: 'Kyoto, Kiso Valley & Kanazawa' },
      { figure: '6', label: 'Cedar ryokan & craft ateliers' },
      { figure: '100%', label: 'Reserved rail & private entries' },
    ],
    gallery: [
      {
        src: ASSETS.galleries.japan[0],
        alt: 'Twilight canal reflecting Kyoto lanterns and crimson maple foliage',
      },
      {
        src: ASSETS.galleries.japan[1],
        alt: 'Stone pagoda framed by autumn maples along a quiet Kyoto waterway',
      },
      {
        src: ASSETS.galleries.japan[2],
        alt: 'Traditional dark cedar machiya townhouses glowing softly along stone flags',
      },
    ],
    curatedBy: ['maya', 'matteo'],
  },
  {
    slug: 'fiordland-southern-alps-new-zealand',
    title: 'Fiordland & Southern Alps',
    country: 'New Zealand',
    year: '11 Nights',
    season: 'Nov – Apr',
    region: 'Oceania',
    categories: ['Oceania'],
    deliverables: 'Alpine heli-lodges, fiord vessel',
    metric: '1,692m',
    metricLabel: 'granite sounds & Southern Alps',
    image: ASSETS.destinations.newzealand,
    imageAlt: 'Highland peaks catching pastel alpenglow above dark evergreen valleys in New Zealand’s Southern Alps',
    featured: false,
    summary:
      'Sheer South Island fiords, glacial lakes and high-country sheep stations stretching from Lake Wanaka through Te Anau to Milford and Doubtful Sounds.',
    brief: [
      'New Zealand’s South Island rewards wide horizons and unhurried road and helicopter links between glacier ridges and rainforest fiords.',
      'Weather fronts over the Tasman Sea make flexible Swiss-style itinerary planning essential.',
    ],
    answer: [
      'Anchor stays in remote Southern Alps high-country lodges with built-in weather buffer days.',
      'Overnight private expedition boat cruises through quiet fiords long after day excursions depart.',
    ],
    quote: {
      text: 'Having Doubtful Sound in dead silence after rain with waterfalls pouring off every cliff felt like the edge of the earth.',
      author: 'Henrik & Laura Baumann',
      role: 'Private travellers, Basel',
      avatar: ASSETS.travelers.henrik,
    },
    results: [
      { figure: '11 Nights', label: 'Southern Alps & Fiordland circuit' },
      { figure: '1,692m', label: 'Mitre Peak sea-to-summit scale' },
      { figure: 'Private', label: 'Overnight fiord expedition yacht' },
    ],
    gallery: [
      {
        src: ASSETS.galleries.newzealand[0],
        alt: 'Evening alpenglow brushing snow-capped peaks across the Southern Alps of New Zealand',
      },
      {
        src: ASSETS.galleries.newzealand[1],
        alt: 'Sweeping aerial panorama over braided glacial rivers and golden-lit alpine ridges',
      },
      {
        src: ASSETS.galleries.newzealand[2],
        alt: 'Cloud light mirroring across still emerald fiord waters in New Zealand’s South Island',
      },
    ],
    curatedBy: ['maya', 'lukas'],
  },
  {
    slug: 'moorea-tuamotu-polynesia',
    title: 'Moorea & Tuamotu Atolls',
    country: 'French Polynesia',
    year: '9 Nights',
    season: 'May – Oct',
    region: 'Oceania',
    categories: ['Oceania'],
    deliverables: 'Atoll bungalows, reef skippers',
    metric: '7',
    metricLabel: 'coral lagoon overwater nights',
    image: ASSETS.destinations.polynesia,
    imageAlt: 'Thatched overwater bungalows above crystal turquoise coral lagoons ringed by coconut palms',
    featured: false,
    summary:
      'Jagged volcanic emerald peaks rising out of Moorea lagoons paired with far-flung Tuamotu coral atolls where drift-snorkelling and silence rule.',
    brief: [
      'Long flights across the Pacific merit more than a single resort stay—the real magic lies in contrasting volcanic Society Islands with flat coral atolls.',
      'Inter-island charter timings decide how calm the journey feels.',
    ],
    answer: [
      'Pair mountain-backed Moorea bays with Taha’a vanilla gardens and Rangiroa’s vast outer-atoll passes.',
      'Private marine biologists guide quiet drift swims, reef picnics and star-lit motu evenings.',
    ],
    quote: {
      text: 'Moving out to the Tuamotu atolls after Moorea gave us two completely different Pacific worlds in one effortless arc.',
      author: 'Saskia Keller',
      role: 'Architect, Zürich',
      avatar: ASSETS.travelers.saskia,
    },
    results: [
      { figure: '9 Nights', label: 'Society Islands & Tuamotu atolls' },
      { figure: '7', label: 'Lagoonfront & motu nights' },
      { figure: 'Private', label: 'Marine biologist & reef skiff' },
    ],
    gallery: [
      {
        src: ASSETS.galleries.polynesia[0],
        alt: 'Wooden lagoon boardwalk and thatched motu suites curving beside white coral sand',
      },
      {
        src: ASSETS.galleries.polynesia[1],
        alt: 'Overwater Tahiti bungalows framed by volcanic mountain peaks under clear blue Pacific skies',
      },
      {
        src: ASSETS.galleries.polynesia[2],
        alt: 'Still twilight reflecting warm lantern light over clear South Pacific lagoon waters',
      },
    ],
    curatedBy: ['maya', 'elena'],
  },
  {
    slug: 'torres-del-paine-patagonia',
    title: 'Torres del Paine & Austral',
    country: 'Patagonia (Chile & Argentina)',
    year: '10 Nights',
    season: 'Nov – Mar',
    region: 'Americas',
    categories: ['Americas'],
    deliverables: 'Working estancias, glacier guides',
    metric: '2,884m',
    metricLabel: 'granite horns above turquoise lakes',
    image: ASSETS.destinations.patagonia,
    imageAlt: 'Sheer granite spires of Torres del Paine bathed in low Patagonian light',
    featured: false,
    summary:
      'Working Patagonian estancias, wind-scoured granite spires, Southern Ice Field glaciers and quiet private trailheads far from main park buses.',
    brief: [
      'Patagonia’s wind and distances can turn poorly planned trips into endless highway drives.',
      'Staying inside private bordering estancias gives direct sunrise access to empty granite trails.',
    ],
    answer: [
      'Divide ten days between eastern lakefront estancias and western grey-glacier trails with seasoned Andean mountaineers.',
      'Evenings end around open lenga-wood hearths watching pink alpenglow hit Paine Grande.',
    ],
    quote: {
      text: 'Having private estancia access meant we reached the ridges two hours ahead of every coach—pure Andean wind and light.',
      author: 'Marc & Nina Dubois',
      role: 'Travellers, Geneva',
      avatar: ASSETS.travelers.marc,
    },
    results: [
      { figure: '10 Nights', label: 'Torres del Paine & Fitz Roy' },
      { figure: '2,884m', label: 'Granite spires & ice fields' },
      { figure: 'Private', label: 'Bordering estancia trail access' },
    ],
    gallery: [
      {
        src: ASSETS.galleries.patagonia[0],
        alt: 'Granite horns and snowy couloirs rising sharply above Patagonian steppe grassland',
      },
      {
        src: ASSETS.galleries.patagonia[1],
        alt: 'Mountaineer on rocky crag overlooking massive glaciated peaks and glacial river below',
      },
      {
        src: ASSETS.galleries.patagonia[2],
        alt: 'Snow-streaked southern Andean peaks towering above cold glacial lakes',
      },
    ],
    curatedBy: ['diego', 'lukas'],
  },
  {
    slug: 'sacred-valley-peru',
    title: 'Sacred Valley & High Andes',
    country: 'Peru',
    year: '9 Nights',
    season: 'Apr – Oct',
    region: 'Americas',
    categories: ['Americas'],
    deliverables: 'Andean casitas, heritage rail',
    metric: '3,400m',
    metricLabel: 'Inca stone terraces & cloud forest',
    image: ASSETS.destinations.peru,
    imageAlt: 'High-altitude Andean mountaineer standing above golden sunlit ridges in Peru',
    featured: false,
    summary:
      'Unhurried acclimatization down through the Urubamba Sacred Valley, weaving communities, archaeological stone terraces and first-morning trains to Machu Picchu.',
    brief: [
      'Flying straight into Cusco’s high altitude often leaves guests exhausted on day one.',
      'Dropping immediately to the lower Sacred Valley lets travellers breathe easily while exploring living Andean textiles and cuisine.',
    ],
    answer: [
      'Spend four gentle valley nights among terraced river estates before taking an early heritage train into the cloud forest.',
      'Private archaeologists, master weavers and unhurried afternoon courtyards in Cusco close the loop.',
    ],
    quote: {
      text: 'Starting low in the Sacred Valley meant we woke clear-headed every morning and walked Machu Picchu in soft dawn mist.',
      author: 'Amara & Thomas Vogt',
      role: 'Travellers, Zug',
      avatar: ASSETS.travelers.amara,
    },
    results: [
      { figure: '9 Nights', label: 'Sacred Valley, cloud forest & Cusco' },
      { figure: '3,400m', label: 'Gentle Andean acclimatization' },
      { figure: 'Dawn', label: 'First-entry cloud forest rail' },
    ],
    gallery: [
      {
        src: ASSETS.galleries.peru[0],
        alt: 'High Andean ridgeline bathed in morning gold across southern Peru',
      },
      {
        src: ASSETS.galleries.peru[1],
        alt: 'Dramatic mountain peaks emerging above rolling cloud sea at sunrise',
      },
      {
        src: ASSETS.galleries.peru[2],
        alt: 'Lush green Andean mountain valley unfolding beneath high drifting mist',
      },
    ],
    curatedBy: ['diego', 'matteo'],
  },
];

export const HERO_STACK_DESTINATIONS = DESTINATIONS.filter((d) => d.heroStack);
export const FEATURED_DESTINATIONS = DESTINATIONS.filter((d) => d.featured);
export const HOME_ROUTES_GRID = [
  DESTINATIONS[0], // Switzerland (Europe)
  DESTINATIONS[1], // Norway (Europe)
  DESTINATIONS[2], // Spain (Europe)
  DESTINATIONS[5], // Portugal (Europe)
  DESTINATIONS[4], // Indonesia (Asia)
  DESTINATIONS[9], // Nepal (Asia)
  DESTINATIONS[12], // New Zealand (Oceania)
  DESTINATIONS[14], // Patagonia (Americas)
];
