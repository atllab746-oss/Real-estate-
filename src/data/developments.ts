export type ProjectStage = 'Pre-Sale' | 'In Construction' | 'Completed';

export interface MilestoneItem {
  phase: string;
  date: string;
  detail: string;
  completed: boolean;
}

export interface DevelopmentProject {
  id: string;
  name: string;
  location: string;
  stage: ProjectStage;
  assetClass: string;
  completion: string;
  gdv: string;
  totalUnits: number;
  grossAreaSqFt: string;
  sustainability: string;
  architect: string;
  image: string;
  summary: string;
  highlights: string[];
  milestones: MilestoneItem[];
  featured?: boolean;
}

export interface ResidenceUnit {
  id: string;
  unitNumber: string;
  floor: number;
  bedrooms: 1 | 2 | 3;
  bedroomLabel: '1 Bed' | '2 Bed' | 'Penthouse';
  bathrooms: number;
  exposure: string;
  interiorSqFt: number;
  terraceSqFt: number;
  price: number;
  estimatedMonthlyRent: number;
  hoaMonthly: number;
  status: 'Available' | 'Reserved';
  ceilingHeight: string;
  layoutRooms: {
    name: string;
    dimensions: string;
    x: number;
    y: number;
    w: number;
    h: number;
    isBalcony?: boolean;
  }[];
}

export interface CapabilityStep {
  index: string;
  title: string;
  metric: string;
  description: string;
  deliverables: string[];
}

export const PORTFOLIO_METRICS = [
  {
    value: '$1.42B',
    label: 'Gross Development Value Delivered',
    context: 'Across 11 waterfront and urban infill sites since 2016',
  },
  {
    value: '2.84M sq ft',
    label: 'Entitled & Constructed Area',
    context: 'Residential, ground-floor retail, and civic plazas',
  },
  {
    value: '97.4%',
    label: 'Stabilized Portfolio Occupancy',
    context: 'Audited across delivered residential and retail assets',
  },
  {
    value: 'LEED Gold',
    label: 'Baseline Envelope Standard',
    context: 'Triple-glazed curtain walls and mass-timber hybrids',
  },
];

export const DEVELOPMENT_PROJECTS: DevelopmentProject[] = [
  {
    id: 'meridian-waterfront',
    name: 'The Meridian Waterfront',
    location: 'Seattle, WA',
    stage: 'Pre-Sale',
    assetClass: 'Waterfront Tower & Marina Podium',
    completion: 'Q4 2027',
    gdv: '$460M',
    totalUnits: 148,
    grossAreaSqFt: '312,000 sq ft',
    sustainability: 'LEED Gold · District Heat Recovery',
    architect: 'Olson & Mercer Architecture',
    image: '/src/assets/images/hero_flagship_tower_1796628117716.jpg',
    featured: true,
    summary:
      'A 28-story board-formed concrete and warm cedar waterfront tower anchored by a public harbor promenade, private deep-water slips, and cross-laminated timber penthouse pavilions.',
    highlights: [
      '148 private residences with 10 ft to 12 ft clear ceiling heights',
      '18,400 sq ft landscaped podium park and reflecting courtyard',
      'Direct boardwalk connection to waterfront ferry terminal',
    ],
    milestones: [
      {
        phase: 'Master Use Permit & Shoreline Entitlement',
        date: 'Completed · Q2 2025',
        detail: 'Full shoreline variance and design review board approval secured.',
        completed: true,
      },
      {
        phase: 'Deep Foundation & Marina Bulkhead',
        date: 'Completed · Q1 2026',
        detail: '110-foot drilled shafts and seismic seawall reinforcement finalized.',
        completed: true,
      },
      {
        phase: 'Vertical Superstructure & Curtain Wall',
        date: 'In Progress · Q4 2026',
        detail: 'Core rising through Level 16; unitized glazing fabrication underway.',
        completed: false,
      },
      {
        phase: 'Commissioning & Private Handover',
        date: 'Targeted · Q4 2027',
        detail: 'Phased occupancy beginning with lower podium residences.',
        completed: false,
      },
    ],
  },
  {
    id: 'kestrel-square',
    name: 'Kestrel Square',
    location: 'Vancouver, BC',
    stage: 'In Construction',
    assetClass: 'Mid-Rise Mixed-Use District',
    completion: 'Q2 2027',
    gdv: '$295M',
    totalUnits: 112,
    grossAreaSqFt: '198,000 sq ft',
    sustainability: 'Zero Carbon Building Standard · Passive Glazing',
    architect: 'Harborline Studio',
    image: '/src/assets/images/dev_meridian_waterfront_1796628118157.jpg',
    summary:
      'An 11-story limestone and bronze-framed courtyard block integrating 112 family-oriented condominiums above a curated pedestrian mews with independent bakeries and design galleries.',
    highlights: [
      'Cantilevered travertine balconies with integrated planter irrigation',
      '24,000 sq ft ground-floor neighborhood retail and dining colonnade',
      '100% EV-ready underground stalls with shared cargo bike hub',
    ],
    milestones: [
      {
        phase: 'Rezoning & Heritage Facade Retention',
        date: 'Completed · Q4 2024',
        detail: 'Approved density transfer supporting expanded public courtyard.',
        completed: true,
      },
      {
        phase: 'Structural Frame & Limestone Cladding',
        date: 'Completed · Q3 2026',
        detail: 'Topped out at Level 11; bronze window frames installed to Level 8.',
        completed: true,
      },
      {
        phase: 'Interior Millwork & Courtyard Landscaping',
        date: 'Targeted · Q1 2027',
        detail: 'White oak cabinetry and pedestrian mews paving installation.',
        completed: false,
      },
      {
        phase: 'Retail Opening & Residential Closing',
        date: 'Targeted · Q2 2027',
        detail: 'Simultaneous tenant fit-out and resident move-in schedule.',
        completed: false,
      },
    ],
  },
  {
    id: 'ironworks-lofts',
    name: 'Ironworks Lofts',
    location: 'Portland, OR',
    stage: 'Completed',
    assetClass: 'Adaptive Urban Loft & Retail',
    completion: 'Delivered 2025',
    gdv: '$142M',
    totalUnits: 68,
    grossAreaSqFt: '118,500 sq ft',
    sustainability: 'LEED Platinum · 84% Embodied Carbon Reduction',
    architect: 'Cascade Civic Architects',
    image: '/src/assets/images/dev_cedar_commons_1796628117914.jpg',
    summary:
      'Charcoal brick and blackened steel infill lofts built along an established transit boulevard, pairing double-height maker retail spaces with acoustic-isolated upper residences.',
    highlights: [
      '100% sold prior to Certificate of Occupancy; retail 100% leased',
      '14 ft double-height ground-floor colonnade for local merchants',
      'Acoustic triple-pane steel-look glazing rated to STC 44',
    ],
    milestones: [
      {
        phase: 'Environmental Remediation & Soil Prep',
        date: 'Completed · Q1 2023',
        detail: 'Brownfield industrial lot remediated to residential standards.',
        completed: true,
      },
      {
        phase: 'Masonry & Steel Frame Completion',
        date: 'Completed · Q2 2024',
        detail: 'Hand-laid ironspot charcoal brick facade finished on schedule.',
        completed: true,
      },
      {
        phase: 'Full Stabilization & Asset Handover',
        date: 'Completed · Q3 2025',
        detail: 'Delivered 3 weeks ahead of baseline schedule under budget.',
        completed: true,
      },
    ],
  },
  {
    id: 'solstice-point',
    name: 'Solstice Point',
    location: 'Bainbridge Island, WA',
    stage: 'Pre-Sale',
    assetClass: 'Terraced Coastal Residences',
    completion: 'Q1 2028',
    gdv: '$210M',
    totalUnits: 34,
    grossAreaSqFt: '104,000 sq ft',
    sustainability: 'Net-Zero Operational Energy · Geothermal Loop',
    architect: 'Nordic Coast Collective',
    image: '/src/assets/images/dev_solstice_residences_1796628118303.jpg',
    summary:
      'Thirty-four low-slung limestone and dark bronze terraced villas stepped along a forested Puget Sound bluff, preserving 62% of native evergreen canopy and private shoreline trails.',
    highlights: [
      'Stepped green roofs planted with native coastal fescue and salal',
      'Private elevator foyers and 600+ sq ft wrap-around sunset decks',
      'Closed-loop vertical geothermal heating and cooling',
    ],
    milestones: [
      {
        phase: 'Bluff Geotechnical & Canopy Survey',
        date: 'Completed · Q4 2025',
        detail: 'Tree preservation plan protecting 140 mature Douglas firs.',
        completed: true,
      },
      {
        phase: 'Site Grading & Geothermal Borefield',
        date: 'In Progress · Q4 2026',
        detail: 'Terraced retaining walls and bedrock anchors currently active.',
        completed: false,
      },
      {
        phase: 'Limestone Masonry & Timber Roofs',
        date: 'Targeted · Q3 2027',
        detail: 'Prefabricated CLT roof cassettes craned into position.',
        completed: false,
      },
      {
        phase: 'Resident Handover',
        date: 'Targeted · Q1 2028',
        detail: 'Private pier restoration and villa closings.',
        completed: false,
      },
    ],
  },
];

export const CAPABILITY_STEPS: CapabilityStep[] = [
  {
    index: '01.',
    title: 'Site Acquisition & Entitlements',
    metric: '14-Month Avg. Permit Velocity',
    description:
      'We target underutilized waterfront and transit-adjacent parcels, resolving complex shoreline, environmental, and zoning variances before committing vertical capital.',
    deliverables: [
      'Off-market land assembly & geotechnical due diligence',
      'Community-aligned density & shoreline rezoning',
      'Transit-oriented mixed-use entitlement packaging',
    ],
  },
  {
    index: '02.',
    title: 'Architectural & Mass-Timber Engineering',
    metric: 'LEED Gold Minimum Standard',
    description:
      'Every building pairs enduring stone, concrete, and cross-laminated timber with high-performance building envelopes engineered for 100-year coastal resilience.',
    deliverables: [
      'Hybrid concrete core + CLT floorplate structural systems',
      'Triple-glazed acoustic curtain walls (STC 42+)',
      'Heat-recovery ventilation and geothermal readiness',
    ],
  },
  {
    index: '03.',
    title: 'Vertical Construction & Cost Control',
    metric: '98.6% On-Budget GMP Delivery',
    description:
      'In-house project directors oversee guaranteed maximum price contracts, early trade buyouts, and bi-weekly schedule audits to eliminate field change-order drift.',
    deliverables: [
      'Direct procurement of European glazing and stone slabs',
      'Real-time BIM clash detection prior to slab pours',
      'Independent third-party envelope and commissioning audits',
    ],
  },
  {
    index: '04.',
    title: 'Asset Stabilization & Stewardship',
    metric: '97.4% Portfolio Occupancy',
    description:
      'Our stewardship extends beyond handover—curating ground-floor retail covenants, operating resident amenities, and protecting long-term strata reserve health.',
    deliverables: [
      'Curated ground-floor culinary and neighborhood retail leasing',
      '25-year preventive building envelope maintenance schedules',
      'Dedicated private resale & institutional asset advisory',
    ],
  },
];

export const MERIDIAN_RESIDENCES: ResidenceUnit[] = [
  {
    id: 'unit-08a',
    unitNumber: '08A',
    floor: 8,
    bedrooms: 1,
    bedroomLabel: '1 Bed',
    bathrooms: 1.5,
    exposure: 'West / Harbor',
    interiorSqFt: 845,
    terraceSqFt: 140,
    price: 985000,
    estimatedMonthlyRent: 4650,
    hoaMonthly: 640,
    status: 'Available',
    ceilingHeight: '10 ft 0 in',
    layoutRooms: [
      { name: 'Living & Dining', dimensions: "21'6\" × 13'4\"", x: 18, y: 18, w: 175, h: 120 },
      { name: 'Galley Kitchen', dimensions: "12'0\" × 9'2\"", x: 193, y: 18, w: 95, h: 80 },
      { name: 'Primary Suite', dimensions: "14'8\" × 12'0\"", x: 18, y: 138, w: 135, h: 108 },
      { name: 'Bath & Powder', dimensions: "10'4\" × 8'6\"", x: 153, y: 138, w: 80, h: 108 },
      { name: 'Harbor Terrace', dimensions: "24'0\" × 6'0\"", x: 18, y: 246, w: 215, h: 36, isBalcony: true },
    ],
  },
  {
    id: 'unit-12b',
    unitNumber: '12B',
    floor: 12,
    bedrooms: 2,
    bedroomLabel: '2 Bed',
    bathrooms: 2,
    exposure: 'Southwest / Bay',
    interiorSqFt: 1340,
    terraceSqFt: 215,
    price: 1620000,
    estimatedMonthlyRent: 7200,
    hoaMonthly: 960,
    status: 'Available',
    ceilingHeight: '10 ft 4 in',
    layoutRooms: [
      { name: 'Corner Great Room', dimensions: "24'4\" × 16'8\"", x: 18, y: 18, w: 180, h: 130 },
      { name: 'Island Kitchen', dimensions: "14'6\" × 10'0\"", x: 198, y: 18, w: 104, h: 90 },
      { name: 'Primary Suite', dimensions: "15'2\" × 13'4\"", x: 18, y: 148, w: 135, h: 100 },
      { name: 'Second Bedroom', dimensions: "12'8\" × 11'2\"", x: 153, y: 148, w: 105, h: 100 },
      { name: 'Utility & Entry', dimensions: "11'0\" × 8'4\"", x: 198, y: 108, w: 104, h: 40 },
      { name: 'Wrap Terrace', dimensions: "28'0\" × 7'6\"", x: 18, y: 248, w: 240, h: 34, isBalcony: true },
    ],
  },
  {
    id: 'unit-15c',
    unitNumber: '15C',
    floor: 15,
    bedrooms: 2,
    bedroomLabel: '2 Bed',
    bathrooms: 2.5,
    exposure: 'Northwest / Marina',
    interiorSqFt: 1510,
    terraceSqFt: 240,
    price: 1890000,
    estimatedMonthlyRent: 8100,
    hoaMonthly: 1080,
    status: 'Reserved',
    ceilingHeight: '10 ft 4 in',
    layoutRooms: [
      { name: 'Marina Salon', dimensions: "25'0\" × 17'2\"", x: 18, y: 18, w: 186, h: 130 },
      { name: 'Chef Kitchen', dimensions: "15'4\" × 10'6\"", x: 204, y: 18, w: 98, h: 130 },
      { name: 'Primary Wing', dimensions: "16'0\" × 13'8\"", x: 18, y: 148, w: 142, h: 100 },
      { name: 'Guest Suite & Study', dimensions: "13'4\" × 12'0\"", x: 160, y: 148, w: 142, h: 100 },
      { name: 'Sunset Loggia', dimensions: "30'0\" × 8'0\"", x: 18, y: 248, w: 284, h: 34, isBalcony: true },
    ],
  },
  {
    id: 'unit-19a',
    unitNumber: '19A',
    floor: 19,
    bedrooms: 2,
    bedroomLabel: '2 Bed',
    bathrooms: 2.5,
    exposure: 'South / Skyline & Water',
    interiorSqFt: 1680,
    terraceSqFt: 285,
    price: 2150000,
    estimatedMonthlyRent: 9100,
    hoaMonthly: 1190,
    status: 'Available',
    ceilingHeight: '10 ft 8 in',
    layoutRooms: [
      { name: 'Great Room', dimensions: "26'6\" × 17'8\"", x: 18, y: 18, w: 192, h: 130 },
      { name: 'Travertine Kitchen', dimensions: "16'0\" × 11'0\"", x: 210, y: 18, w: 92, h: 130 },
      { name: 'Primary Suite', dimensions: "16'8\" × 14'0\"", x: 18, y: 148, w: 148, h: 100 },
      { name: 'Bedroom Two + Den', dimensions: "14'2\" × 12'6\"", x: 166, y: 148, w: 136, h: 100 },
      { name: 'Cantilevered Deck', dimensions: "32'0\" × 8'8\"", x: 18, y: 248, w: 284, h: 34, isBalcony: true },
    ],
  },
  {
    id: 'unit-ph02',
    unitNumber: 'PH02',
    floor: 27,
    bedrooms: 3,
    bedroomLabel: 'Penthouse',
    bathrooms: 3.5,
    exposure: '360° Panoramic Harbor',
    interiorSqFt: 2740,
    terraceSqFt: 620,
    price: 4350000,
    estimatedMonthlyRent: 16800,
    hoaMonthly: 1950,
    status: 'Available',
    ceilingHeight: '12 ft 0 in (Mass Timber)',
    layoutRooms: [
      { name: 'Double-Aspect Pavilion', dimensions: "34'0\" × 20'4\"", x: 18, y: 18, w: 196, h: 132 },
      { name: 'Show & Prep Kitchens', dimensions: "18'6\" × 14'0\"", x: 214, y: 18, w: 88, h: 132 },
      { name: 'Primary Sanctuary', dimensions: "19'4\" × 15'6\"", x: 18, y: 150, w: 136, h: 98 },
      { name: 'Bedrooms Two & Three', dimensions: "24'0\" × 13'0\"", x: 154, y: 150, w: 148, h: 98 },
      { name: 'Private Sky Terrace', dimensions: "44'0\" × 14'0\"", x: 18, y: 248, w: 284, h: 34, isBalcony: true },
    ],
  },
];
