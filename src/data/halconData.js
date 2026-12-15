export const COMPANY_INFO = {
  name: 'HALCON',
  fullName: 'Halcon Engineering Associates Limited',
  acronym: 'HEAL',
  tagline: 'Engineers & Builders',
  specialization: 'Major Construction Works and Engineering',
  established: '1974',
  commenced: '1975',
  registrationBadge: 'Federal Ministry of Works — Category D',
  chairman: 'Engr. Joel O. Onyemelukwe, FNSE',
  chairmanTitle: 'Chairman / CEO',
  managingDirector: 'Engr. Nnanyelugo Onyemelukwe',
  managingDirectorFocus: 'Managing Director',
  address: 'Km 8, Enugu-Abakaliki Expressway, Enugu, Enugu State, Nigeria',
  shortAddress: 'Km 8, Enugu-Abakaliki Expressway, Enugu, Enugu State',
  satelliteOffice: 'Abuja Satellite Office, Federal Capital Territory (FCT), Nigeria',
  phone: '08033097772',
  phoneHref: 'tel:+2348033097772',
  email: 'halconengineeringassociatesltd@gmail.com',
  secondaryEmail: 'rojelnigeria@gmail.com',
  disciplines: ['Civil', 'Mechanical', 'Electrical', 'Industrial', 'Marine & Construction'],
}

export const PRESTIGIOUS_CLIENTS = [
  'Federal Ministries of Works & Housing',
  'The Presidency (Presidential Task Forces)',
  'Central Bank of Nigeria (CBN)',
  'Shell Petroleum Development Corporation (SPDC)',
  'University of Nigeria',
  'Nigeria Industrial Development Bank',
  'Nigerian Army',
  'Coca-Cola Bottling Company of Nigeria',
]

export const IDENTITY_CARDS = [
  {
    id: 'vision',
    title: 'Our Vision',
    icon: 'eye',
    description:
      'To utilize advances in modern engineering technology to deliver high-specification civil, building, and mega infrastructure projects in every part of Nigeria.',
  },
  {
    id: 'mission',
    title: 'Our Mission',
    icon: 'compass',
    description:
      'To execute major construction works and engineering projects with technical excellence, fiscal discipline, and timely delivery of quality work that earns lasting client commendation.',
  },
  {
    id: 'values',
    title: 'Our Core Values',
    icon: 'award',
    bullets: [
      'Engineering Excellence & Category D Standards',
      'Fiscal Discipline & Integrity',
      'Timely Delivery of Quality Work',
    ],
  },
]

export const VALUE_PROPOSITIONS = [
  { id: 'heritage', label: 'CAC Registered 1974', icon: 'landmark' },
  { id: 'epc', label: 'Category D Works', icon: 'layers' },
  { id: 'precision', label: 'Major Civil Works', icon: 'ruler' },
  { id: 'terrain', label: 'Onshore & Marine', icon: 'anchor' },
  { id: 'quality', label: 'Commended Delivery', icon: 'shield' },
]

export const STORY_METRICS = [
  { value: '1974', label: 'CAC Incorporated', icon: 'calendar' },
  { value: '1975', label: 'Operations Commenced', icon: 'award' },
  { value: 'Cat. D', label: 'Fed. Ministry of Works', icon: 'clipboard' },
  { value: '17', label: 'Core Competences', icon: 'cpu' },
  { value: '2 Hubs', label: 'Enugu HQ & Abuja FCT', icon: 'globe' },
  { value: '100%', label: 'Major Construction & EPC', icon: 'hard-hat' },
]

export const FEATURED_CATEGORIES = [
  {
    id: 'civil-roads',
    title: 'Civil, Roads & Bridges',
    tag: 'Category D Infrastructure',
    location: 'Enugu, Abuja & Nationwide',
    frameColor: '#13489C',
    subtitle: 'Road highways, bridges, hydraulic structures, drainage culverts & irrigation channels.',
    image: './images/cat-civil-roads.jpg',
    filterKey: 'civil',
  },
  {
    id: 'marine-oil',
    title: 'Marine, Foundations & Oil/Gas',
    tag: 'Marine & Energy',
    location: 'Onshore, Swamp & Offshore',
    frameColor: '#0B2A5E',
    subtitle: 'Deep piling, jetties, shoreline protection, dredging, swamp drilling pads & flowlines.',
    image: './images/cat-marine-oil.jpg',
    filterKey: 'marine',
  },
  {
    id: 'buildings-epc',
    title: 'Buildings, Steel & EPC',
    tag: 'Major Construction',
    location: 'Nationwide Nigeria',
    frameColor: '#334155',
    subtitle: 'High-rise offices, factories, structural steel fabrication, waste plants & turnkey EPC.',
    image: './images/cat-buildings-epc.jpg',
    filterKey: 'epc',
  },
]

export const CORE_COMPETENCES = [
  { number: 1, title: 'Civil works, design and Construction', category: 'civil' },
  { number: 2, title: 'Road Construction', category: 'civil' },
  { number: 3, title: 'Bridge Construction', category: 'civil' },
  { number: 4, title: 'Foundation works (Deep and Shallow) Piles and jetty', category: 'marine' },
  { number: 5, title: 'Facility/Factory, High-rise office and Residential Buildings', category: 'epc' },
  { number: 6, title: 'Dam and special concrete Retaining Structures and oil spill Bonds', category: 'civil' },
  { number: 7, title: 'Shoreline Protection and Dredging works', category: 'marine' },
  { number: 8, title: 'Regular Hydraulic Structures, Drainage Structures, Culverts', category: 'civil' },
  { number: 9, title: 'Irrigation Channels', category: 'civil' },
  { number: 10, title: 'Land and swamp oil Drilling Location Preparation', category: 'marine' },
  {
    number: 11,
    title: 'Construction of Rigid hard Standing Drilling Pads, Rigid and Flexible Civil works, pavements, Waste Pits, Overhead storage/Reservoir',
    category: 'marine',
  },
  { number: 12, title: 'Design, Installation and maintenance of waste treatment plants', category: 'epc' },
  { number: 13, title: 'Structural steel construction and fabrication works (onshore, swamp areas, offshore)', category: 'epc' },
  { number: 14, title: 'Project and facility management services', category: 'epc' },
  { number: 15, title: 'Environmental Engineering and waste management', category: 'epc' },
  {
    number: 16,
    title: 'Offshore/onshore plant and machinery installation, laying of flow lines, pipe fabrication and laying and hook ups',
    category: 'marine',
  },
  { number: 17, title: 'EPC contract services', category: 'epc' },
]

export const PAST_PROJECTS_ARCHIVE = [
  {
    id: 'proj-1',
    title: 'Enugu Arterial Arch Bridge & Highway Works',
    category: 'Civil & Bridges',
    location: 'Enugu State',
    image: './images/hero-bridge.jpg',
    description:
      'Reinforced concrete and structural steel bridge span with multi-lane highway approaches, storm drainage, and Category D load-tested foundations.',
  },
  {
    id: 'proj-2',
    title: 'Coastal Shoreline Protection & Deep Jetty Piling',
    category: 'Marine & Foundations',
    location: 'Niger Delta',
    image: './images/cat-marine-oil.jpg',
    description:
      'Heavy-duty deep foundation piling, shoreline erosion defense, and structural steel marine jetty assembly for multinational energy logistics.',
  },
  {
    id: 'proj-3',
    title: 'Institutional High-Rise & Structural Steel Complex',
    category: 'Buildings & Steel',
    location: 'Enugu & Abuja FCT',
    image: './images/cat-buildings-epc.jpg',
    description:
      'Turnkey multi-story institutional office complex and fabricated structural steel facility built to federal engineering specifications.',
  },
  {
    id: 'proj-4',
    title: 'Industrial EPC Overhead Reservoirs & Flowlines',
    category: 'Oil, Gas & EPC',
    location: 'Onshore / Swamp Terrain',
    image: './images/showcase-epc.jpg',
    description:
      'Rigid hard-standing drilling pad, elevated concrete storage reservoirs, steel pipeline hook-ups, and environmental containment bunds.',
  },
]

export const OFFICES_LIST = [
  {
    id: 'enugu-hq',
    name: 'Enugu Head Office',
    isHeadOffice: true,
    address: 'Km 8, Enugu-Abakaliki Expressway, Enugu, Enugu State, Nigeria',
    phone: '08033097772',
    hours: 'Mon – Fri: 8:00 AM – 5:00 PM (WAT)',
    theme: 'dark',
  },
  {
    id: 'abuja-satellite',
    name: 'Abuja Satellite Office',
    isHeadOffice: false,
    address: 'Federal Capital Territory (FCT), Abuja, Nigeria',
    phone: '08033097772',
    hours: 'Mon – Fri: 8:00 AM – 5:00 PM (WAT)',
    theme: 'light',
  },
]

export const FAQ_ITEMS = [
  {
    id: 1,
    question: 'What is HALCON Engineering Associates Limited’s area of specialization?',
    answer:
      'HALCON specializes in Major Construction Works and Engineering — an indigenous firm of Nigerian Engineers registered with the Corporate Affairs Commission since 1974 (commenced operations in 1975). Our 17 core competences cover road highways, bridges, buildings, deep and shallow foundation piling, jetties, shoreline protection, dredging, structural steel fabrication, oil & gas drilling location preparation, environmental engineering, and turnkey EPC contracts.',
    defaultOpen: true,
  },
  {
    id: 2,
    question: 'What government and institutional registration categories does HALCON hold?',
    answer:
      'HALCON is registered with the registration boards of the Government of the Federal Republic of Nigeria in the highest category for civil engineering and building contract works — specifically Category D with the Federal Ministry of Works, as well as with State Governments, Federal Parastatals, and multinational oil prospecting companies in their highest categories.',
    defaultOpen: true,
  },
  {
    id: 3,
    question: 'Where are HALCON’s offices located?',
    answer:
      'Our Head Office is at Km 8, Enugu-Abakaliki Expressway, Enugu, Enugu State, Nigeria, and we maintain a Satellite Office in Abuja, Federal Capital Territory (FCT). Our equipment and personnel resources are positioned to execute major civil engineering and mega projects in any part of Nigeria.',
    defaultOpen: false,
  },
  {
    id: 4,
    question: 'Which major institutions have commended HALCON’s executed works?',
    answer:
      'Since commencing operations in 1975, HALCON has executed road, building, and engineering projects with commendations for satisfactory service from the Federal Ministries of Works and Housing, The Presidency (Presidential Task Forces), Central Bank of Nigeria, Shell Petroleum Development Corporation, University of Nigeria, Nigeria Industrial Development Bank, the Nigerian Army, and Coca-Cola Bottling Company of Nigeria.',
    defaultOpen: false,
  },
  {
    id: 5,
    question: 'Does HALCON handle complex swamp, marine, and offshore projects?',
    answer:
      'Yes. We execute shoreline protection, dredging works, deep piling and jetty foundations, land and swamp oil drilling location preparation, rigid hard-standing drilling pads, structural steel fabrication, and onshore/offshore plant machinery installation and flowline hook-ups.',
    defaultOpen: false,
  },
  {
    id: 6,
    question: 'How can we contact HALCON or request a project proposal?',
    answer:
      'Click "Request a Quote" anywhere on this website, call us directly on 08033097772, or email halconengineeringassociatesltd@gmail.com / rojelnigeria@gmail.com. Our engineering team will review your project brief promptly.',
    defaultOpen: false,
  },
]

export const DEFAULT_SITE_CONTENT = {
  company: { ...COMPANY_INFO },
  prestigiousClients: PRESTIGIOUS_CLIENTS,
  hero: {
    eyebrow: 'CAC Reg. 1974 • Category D Fed. Ministry of Works • Major Construction Works',
    headline: 'Major Construction Works',
    headlineAccent: '& Engineering Excellence',
    subtitle:
      'HALCON Engineering Associates Limited is an indigenous firm of Nigerian Engineers delivering road highways, bridges, high-rise buildings, marine works, and turnkey EPC mega projects across Nigeria since 1974.',
    highlights: [
      'Federal Ministry of Works — Category D',
      'Enugu Head Office & Abuja Satellite Office',
      'Commended by CBN, Shell (SPDC) & Federal Ministries',
    ],
  },
  identityCards: IDENTITY_CARDS,
  valuePropositions: VALUE_PROPOSITIONS,
  story: {
    eyebrow: "Chairman's Message & Heritage",
    heading: 'Indigenous Engineering Excellence & Fiscal Discipline Since 1974',
    paragraphs: [
      'Registered in Nigeria with the Corporate Affairs Commission as a private limited liability company in 1974 and commencing operations in 1975, HALCON Engineering Associates Limited is an indigenous firm of Nigerian Engineers with expertise covering every aspect of civil engineering — with particular emphasis on road highways, buildings, and major construction works.',
      'Headquartered at Km 8, Enugu-Abakaliki Expressway, Enugu with a Satellite Office in Abuja (FCT), HALCON is registered with the Government of the Federal Republic of Nigeria in the highest category for civil engineering and building contract works — Category D with the Federal Ministry of Works — as well as with State Governments, Federal Parastatals, and multinational oil prospecting companies in the highest categories.',
      'HALCON has successfully executed road, building, and engineering projects for the Federal Ministries of Works and Housing, The Presidency (through Presidential Task Forces), Central Bank of Nigeria, Shell Petroleum Development Corporation, University of Nigeria, Nigeria Industrial Development Bank, the Nigerian Army, and Coca-Cola Bottling Company of Nigeria — earning commendations for satisfactory service from all.',
      'Backed by fiscal discipline, strong banking relationships, and modern engineering technologies, HALCON is positioned to execute high-specification and mega construction projects in any part of Nigeria.',
    ],
  },
  metrics: STORY_METRICS,
  showcaseSection: {
    eyebrow: 'Our Core Disciplines',
    heading: 'Major Construction Works & Engineering Capabilities',
    subtitle:
      'Equipped in plant, machinery, and engineering personnel to undertake any level of civil, building, marine, and EPC work in Nigeria.',
  },
  featuredCategories: FEATURED_CATEGORIES,
  competences: CORE_COMPETENCES,
  pastProjects: PAST_PROJECTS_ARCHIVE,
  showRegionalOffices: true,
  offices: OFFICES_LIST,
  faqs: FAQ_ITEMS,
  showcaseBanner: {
    badge: 'Category D • Major Construction & EPC',
    heading: 'Built for High-Specification & Mega Projects.',
    subtitle:
      'From federal highways, bridges, and institutional buildings to rigid drilling pads, overhead reservoirs, and structural steel fabrication, HALCON delivers quality work on schedule.',
    ctaLabel: 'Schedule a Site Consultation',
  },
}
