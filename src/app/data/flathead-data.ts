export type NavSectionId = 'towns' | 'lakes' | 'regions' | 'rivers' | 'resources';

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  coordinates: string;
  elevation: string;
  distance: string;
  season: string;
  regionTag: NavSectionId;
}

export interface SubItem {
  name: string;
  meta: string;
  detail: string;
  tag?: string;
  highlight?: string;
}

export interface ResourceGroup {
  heading: string;
  items: {
    title: string;
    detail: string;
    badge?: string;
  }[];
}

export interface NavSection {
  id: NavSectionId;
  label: string;
  kicker: string;
  headline: string;
  summary: string;
  sidebarTitle: string;
  sidebarNote: string;
  sidebarFacts: { label: string; value: string }[];
  items?: SubItem[];
  resourceGroups?: ResourceGroup[];
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'grinnell-lake',
    image: 'images/grinnell-lake.jpg',
    alt: 'Sunrise over turquoise Grinnell Lake in Glacier National Park with jagged snow-dusted peaks and a foreground hiking trail',
    eyebrow: 'Glacier National Park · Many Glacier Valley',
    title: 'Grinnell Lake & Upper Glacier Basin',
    subtitle:
      'Glacial flour turns this cirque basin vivid turquoise beneath the towering walls of Mount Gould and the Salamander Glacier. Start before dawn to catch first light across the valley.',
    coordinates: '48.758° N, 113.726° W',
    elevation: '4,951 ft',
    distance: '6.8 mi round trip',
    season: 'Late Jun – Oct',
    regionTag: 'lakes',
  },
  {
    id: 'flathead-lake',
    image: 'images/flathead-lake.jpg',
    alt: 'Golden hour ridge trail lined with ponderosa pines overlooking expansive blue Flathead Lake and the snow-patched Mission Mountains',
    eyebrow: 'Flathead Valley · Mission Range Overlook',
    title: 'Flathead Lake & the Mission Wall',
    subtitle:
      'Twenty-eight miles of glacier-carved shoreline framed by pine-covered islands and the abrupt 6,000-foot rise of the Mission Mountains—northwest Montana’s signature evening ridge hike.',
    coordinates: '47.878° N, 114.122° W',
    elevation: '2,893 ft lake · 5,140 ft ridge',
    distance: '4.6 mi round trip',
    season: 'May – Nov',
    regionTag: 'regions',
  },
  {
    id: 'middle-fork-river',
    image: 'images/middle-fork-river.jpg',
    alt: 'Crystal-clear emerald Middle Fork of the Flathead River winding through dense larch and spruce forest toward limestone peaks',
    eyebrow: 'Wild & Scenic Corridor · Bob Marshall Border',
    title: 'Middle Fork of the Flathead River',
    subtitle:
      'Cold snowmelt pours past smooth cobble bars and golden western larch between Glacier National Park and the Great Bear Wilderness, anchoring some of Montana’s quietest riverside trails.',
    coordinates: '48.352° N, 113.861° W',
    elevation: '3,380 ft',
    distance: '9.4 mi out & back',
    season: 'Jun – Oct',
    regionTag: 'rivers',
  },
];

export const NAV_SECTIONS: NavSection[] = [
  {
    id: 'towns',
    label: 'The Towns',
    kicker: 'Basecamps & Trailhead Gateways',
    headline: 'Six valley towns built for early starts.',
    summary:
      'Resupply, grab coffee before sunrise, and roll straight to trailheads from alpine ski towns to quiet lakeside communities around the Flathead.',
    sidebarTitle: 'Basecamp Notes',
    sidebarNote:
      'Peak summer fills trailhead lots along Going-to-the-Sun Road by 7:00 AM. Staying in Columbia Falls, Whitefish, or West Glacier saves 30–60 minutes on alpine starts.',
    sidebarFacts: [
      { label: 'Nearest Airport', value: 'FCA · Kalispell (15 min)' },
      { label: 'Rail Access', value: 'Amtrak Empire Builder' },
      { label: 'Peak Season', value: 'July – September' },
      { label: 'Time Zone', value: 'Mountain (MDT / MST)' },
    ],
    items: [
      {
        name: 'Whitefish',
        meta: '3,028 ft · 35 min to Glacier',
        detail: 'Lively mountain town beneath Big Mountain with direct access to the Whitefish Trail network and Danny On Ridge.',
        tag: 'North Valley',
        highlight: 'Trailhead: Whitefish Lake & Lion Mountain',
      },
      {
        name: 'Kalispell',
        meta: '2,956 ft · 42 min to Glacier',
        detail: 'The Flathead Valley hub with full gear outfitters, Lone Pine State Park overlooks, and Herron Park singletrack.',
        tag: 'Central Hub',
        highlight: 'Trailhead: Lone Pine & Foy’s Lake',
      },
      {
        name: 'Columbia Falls',
        meta: '3,077 ft · 22 min to Glacier',
        detail: 'Known as the Gateway to Glacier. Quick jump to Teakettle Mountain, the North Fork road, and Blankenship Bridge.',
        tag: 'East Gateway',
        highlight: 'Trailhead: Teakettle & Glacier Rim',
      },
      {
        name: 'Bigfork',
        meta: '2,946 ft · NE Shore',
        detail: 'Arts village tucked where the Swan River meets Flathead Lake—prime jumping-off point for Jewel Basin and Swan Valley.',
        tag: 'Lakeside',
        highlight: 'Trailhead: Swan River Nature Trail',
      },
      {
        name: 'Polson',
        meta: '2,927 ft · South Shore',
        detail: 'Sweeping southern views of Flathead Lake framed by the steep Mission Mountains, close to Wild Horse Island boat launches.',
        tag: 'South Shore',
        highlight: 'Trailhead: Kerr Dam & Mission Foothills',
      },
      {
        name: 'West Glacier',
        meta: '3,150 ft · Park Entrance',
        detail: 'Steps from the Middle Fork River and Apgar Village. Best staging point for Lake McDonald and Going-to-the-Sun access.',
        tag: 'Park Border',
        highlight: 'Trailhead: Apgar Lookout & McDonald',
      },
    ],
  },
  {
    id: 'lakes',
    label: 'Lakes',
    kicker: 'Glacial Basins & Valley Waters',
    headline: 'High-alpine tarns and vast freshwater shores.',
    summary:
      'Carved by Pleistocene glaciers, Flathead Country holds everything from 28-mile valley lakes to turquoise cirques tucked under active ice fields.',
    sidebarTitle: 'Cold-Water Advisory',
    sidebarNote:
      'High-elevation lakes remain near 40–48°F even in August. Pack a dry mid-layer after plunging, and check algae or invasive-species inspection rules before launching watercraft.',
    sidebarFacts: [
      { label: 'Flathead Depth', value: '370.7 ft max' },
      { label: 'Alpine Ice-Out', value: 'Late June – Mid July' },
      { label: 'Most Iconic', value: 'Grinnell & Avalanche' },
      { label: 'Permit Note', value: 'Aquatic invasive check' },
    ],
    items: [
      {
        name: 'Flathead Lake',
        meta: '28 mi long · 2,893 ft',
        detail: 'Largest natural freshwater lake west of the Mississippi. Paddle or boat to Wild Horse Island to hike among bighorn sheep.',
        tag: 'Valley Lake',
        highlight: 'Activity: Island Hiking & Kayaking',
      },
      {
        name: 'Grinnell Lake',
        meta: '6.8 mi RT · Easy–Moderate',
        detail: 'Electric turquoise basin fed by Grinnell Glacier rock flour, ringed by sheer argillite cliffs and moose habitat.',
        tag: 'Glacier NP',
        highlight: 'Elevation Gain: ~180 ft (or boat assist)',
      },
      {
        name: 'Avalanche Lake',
        meta: '5.9 mi RT · Easy',
        detail: 'Winds through towering western red cedars and hemlocks to a shoreline flanked by five snowmelt waterfalls.',
        tag: 'Glacier NP',
        highlight: 'Elevation Gain: 757 ft',
      },
      {
        name: 'Hidden Lake Overlook',
        meta: '2.7 mi RT · Moderate',
        detail: 'Alpine boardwalk climbing from Logan Pass across wildflower meadows frequently shared with mountain goats and bighorns.',
        tag: 'Alpine Pass',
        highlight: 'Elevation Gain: 540 ft',
      },
      {
        name: 'Lake McDonald',
        meta: '10 mi long · 3,153 ft',
        detail: 'Glacier’s largest lake, celebrated for rainbow-colored glacial pebbles and sunrise reflections of Mount Stanton.',
        tag: 'West Glacier',
        highlight: 'Best Time: Dawn / Blue Hour',
      },
      {
        name: 'Holland Lake',
        meta: '3.2 mi RT to Falls · Moderate',
        detail: 'Swan Valley gem framed by old-growth firs, leading up a lively cascade toward the Bob Marshall Wilderness boundary.',
        tag: 'Swan Valley',
        highlight: 'Elevation Gain: 590 ft',
      },
    ],
  },
  {
    id: 'regions',
    label: 'Regions',
    kicker: 'Ranges, Parks & Wilderness Areas',
    headline: 'Six distinct mountain worlds in one watershed.',
    summary:
      'Step outside the main park corridor and you’ll find hiker-only alpine basins, million-acre wilderness tracts, and quiet larch ridgelines.',
    sidebarTitle: 'Access & Permits',
    sidebarNote:
      'Many National Forest trailheads require no fee, while Glacier National Park enforces timed vehicle reservations in peak summer. West-side Mission trails need a CSKT Tribal permit.',
    sidebarFacts: [
      { label: 'Glacier Trails', value: '734+ miles' },
      { label: 'Jewel Basin', value: '15,349 acres (no bikes)' },
      { label: 'The Bob Complex', value: '1.5M+ wilderness acres' },
      { label: 'Tribal Lands', value: 'CSKT permit required' },
    ],
    items: [
      {
        name: 'Glacier National Park',
        meta: '1M+ acres · Continental Divide',
        detail: 'Crown of the Continent centerpiece featuring the Highline Trail, Grinnell Glacier, Iceberg Lake, and historic chalets.',
        tag: 'National Park',
        highlight: 'Top Route: Highline Trail (11.8 mi)',
      },
      {
        name: 'Jewel Basin Hiking Area',
        meta: '35 mi trail · 27 alpine lakes',
        detail: 'Dedicated solely to foot travel in the Swan Range. Mount Aeneas offers sweeping 360° panoramas over Flathead Lake.',
        tag: 'Hiker-Only',
        highlight: 'Top Route: Mount Aeneas Loop (6.2 mi)',
      },
      {
        name: 'Bob Marshall Wilderness',
        meta: '1,009,356 acres · Remote',
        detail: 'One of America’s great untamed landscapes, home to the 1,000-foot limestone Chinese Wall and multi-day pack trips.',
        tag: 'Wilderness',
        highlight: 'Top Route: Holland to Big Prairie',
      },
      {
        name: 'Whitefish Range',
        meta: 'Nasukoin Peak · 8,086 ft',
        detail: 'Forested ridges turning luminous gold with western larch every October, offering quiet escapes minutes from town.',
        tag: 'National Forest',
        highlight: 'Top Route: Danny On Trail (3.8 mi up)',
      },
      {
        name: 'Mission Mountains',
        meta: 'McDonald Peak · 9,820 ft',
        detail: 'Jagged vertical wall rising straight from the valley floor with hanging glaciers and grizzly-closure zones.',
        tag: 'Tribal & USFS',
        highlight: 'Top Route: Cold Lakes / Glacier Lake',
      },
      {
        name: 'Swan Range & Valley',
        meta: 'Glacier–Bob Connector',
        detail: 'Dense cedar rain-shadow valleys rising abruptly to sharp subalpine ridges like Stanton Lake and Mount Sentinel.',
        tag: 'Quiet Corridor',
        highlight: 'Top Route: Stanton Lake (4.2 mi RT)',
      },
    ],
  },
  {
    id: 'rivers',
    label: 'Streams and Rivers',
    kicker: 'Three Forks & Glacier-Fed Creeks',
    headline: 'Wild snowmelt carving through cedar and limestone.',
    summary:
      'The Flathead’s three forks are protected under the Wild and Scenic Rivers Act, linking crystal riffles, moss-lined gorges, and valley footbridges.',
    sidebarTitle: 'Runoff & Crossing Safety',
    sidebarNote:
      'Snowmelt peaks from mid-May through late June, pushing water swift, murky, and near freezing. Always unbuckle pack hip belts before any wet ford and use trekking poles upstream.',
    sidebarFacts: [
      { label: 'Protected Status', value: '219 mi Wild & Scenic' },
      { label: 'Peak Runoff', value: 'Late May – June' },
      { label: 'Clear Flow', value: 'July – October' },
      { label: 'Native Trout', value: 'Westslope Cutthroat' },
    ],
    items: [
      {
        name: 'Middle Fork Flathead',
        meta: '92 mi · Wild & Scenic border',
        detail: 'Forms Glacier’s southern boundary along US-2. Class II–III whitewater, turquoise gravel bars, and Essex-area access trails.',
        tag: 'Wild & Scenic',
        highlight: 'Access: Blankenship Bridge & Paola Creek',
      },
      {
        name: 'North Fork Flathead',
        meta: '58 mi · Remote west edge',
        detail: 'Cold, gravel-bed river bordering Canada and Polebridge. Quiet cottonwood benches ideal for wildlife viewing and solitude.',
        tag: 'Wild & Scenic',
        highlight: 'Access: Polebridge & Big Creek',
      },
      {
        name: 'South Fork Flathead',
        meta: '98 mi · Bob Marshall spine',
        detail: 'Originates deep inside the wilderness and pours into Hungry Horse Reservoir with emerald pools and remote footbridges.',
        tag: 'Backcountry',
        highlight: 'Access: Meadow Creek Gorge Trail',
      },
      {
        name: 'McDonald Creek',
        meta: 'West Glacier Gorge',
        detail: 'Slides over smooth red and green argillite bedrock below Logan Pass with scenic viewpoints at Sacred Dancing Cascade.',
        tag: 'Creek Corridor',
        highlight: 'Trail: Johns Lake & Lower McDonald Loop',
      },
      {
        name: 'Avalanche Creek',
        meta: '2.0 mi Gorge Loop',
        detail: 'Churns through sculpted potholes and ancient cedars—one of the most accessible wet-rock canyons in the northern Rockies.',
        tag: 'Family Friendly',
        highlight: 'Trail: Trail of the Cedars Boardwalk',
      },
      {
        name: 'Swan River',
        meta: '57 mi · Meandering Valley',
        detail: 'Gentle emerald current slipping into Bigfork Bay. Pairs effortlessly with riverside birding and evening strolls.',
        tag: 'Gentle Trail',
        highlight: 'Trail: Swan River Nature Trail (2 mi)',
      },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    kicker: 'Plan Smart · Hike Prepared',
    headline: 'Conditions, bear safety, permits, and field essentials.',
    summary:
      'Northwest Montana rewards hikers who check snowpack, carry bear spray on their hip, and know the exact permit required before reaching the trailhead.',
    sidebarTitle: 'Emergency & Dispatch',
    sidebarNote:
      'Cell service vanishes minutes past Columbia Falls and West Glacier. Download offline topo maps and carry a satellite messenger for backcountry ridges.',
    sidebarFacts: [
      { label: 'Emergency', value: '911 (Voice or Text)' },
      { label: 'Glacier Dispatch', value: '(406) 888-7800' },
      { label: 'Bear Spray Rule', value: 'On hip, not in pack' },
      { label: 'Offline Maps', value: 'Always cache ahead' },
    ],
    resourceGroups: [
      {
        heading: 'Wildlife & Trail Safety',
        items: [
          {
            title: 'Grizzly & Black Bear Protocol',
            detail: 'Hike in groups of 3+, make steady noise around blind bends, keep 100 yards from bears, and keep bear spray unlocked on your belt.',
            badge: 'Essential',
          },
          {
            title: 'Afternoon Lightning Window',
            detail: 'Plan exposed ridges and passes like Highline or Mount Aeneas to descend below treeline before 1:00 PM on convective summer days.',
          },
          {
            title: 'Hydration & Smoke Checks',
            detail: 'Carry a reliable filter for giardia even in clear streams, and verify AirNow wildfire smoke levels during August and September.',
          },
        ],
      },
      {
        heading: 'Passes, Shuttles & Permits',
        items: [
          {
            title: 'Glacier Vehicle Reservations',
            detail: 'Required during peak daytime hours on select corridors; entry passes (or America the Beautiful) remain separate.',
            badge: 'Seasonal',
          },
          {
            title: 'CSKT Tribal Conservation Permit',
            detail: 'Required for all non-tribal recreation on Flathead Indian Reservation lands, including west-side Mission Range trails.',
          },
          {
            title: 'Backcountry Camping Permits',
            detail: 'Advance lotteries open each spring for Glacier backcountry sites; walk-up quotas release daily at Apgar and St. Mary.',
          },
        ],
      },
      {
        heading: 'Conditions & Forecasts',
        items: [
          {
            title: 'NPS Trail & Road Status',
            detail: 'Check daily bear-frequenting closures, snow-bridge advisories, and Logan Pass opening dates before committing to big mileage.',
          },
          {
            title: 'Flathead Avalanche Center',
            detail: 'Indispensable winter and spring snowpack advisories covering the Whitefish, Swan, and Flathead mountain ranges.',
          },
          {
            title: 'Leave No Trace in Alpine Zones',
            detail: 'Stay on hardened tread—alpine cushion plants take decades to recover from a single shortcut across switchbacks.',
          },
        ],
      },
    ],
  },
];
