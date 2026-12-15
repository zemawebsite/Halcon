export const COMPANY_INFO = {
  name: 'HALCON',
  fullName: 'Halcon Engineering Associates Limited',
  acronym: 'HEAL',
  tagline: 'Engineers & Builders',
  established: '1974',
  managingDirector: 'Engr. Nnanyelugo Onyemelukwe',
  address: 'Km. 8, Enugu - Abakaliki Road, Independence Layout Phase II, P.M.B. 01552, Enugu 400102, Nigeria',
  shortAddress: 'Enugu - Abakaliki Rd, Independence Layout Phase II, Enugu 400102',
  phone: '+234-42-551418',
  phoneHref: 'tel:+23442551418',
  disciplines: ['Civil', 'Mechanical', 'Electrical', 'Industrial', 'Marine & Construction'],
}

export const IDENTITY_CARDS = [
  {
    id: 'vision',
    title: 'Our Vision',
    icon: 'eye',
    description:
      'To be Nigeria’s premier civil, industrial, and marine engineering partner — delivering resilient infrastructure that elevates communities and stands the test of time.',
  },
  {
    id: 'mission',
    title: 'Our Mission',
    icon: 'compass',
    description:
      'We engineer and construct high-integrity civil, structural, and EPC projects with technical rigor, safety discipline, and enduring value from concept to commissioning.',
  },
  {
    id: 'values',
    title: 'Our Core Values',
    icon: 'award',
    bullets: [
      'Engineering Precision & Safety',
      'Honesty & Accountability',
      'Technical Mastery & Timely Delivery',
    ],
  },
]

export const VALUE_PROPOSITIONS = [
  { id: 'heritage', label: '50+ Years Heritage', icon: 'landmark' },
  { id: 'epc', label: 'Full Turnkey EPC', icon: 'layers' },
  { id: 'precision', label: 'Structural Precision', icon: 'ruler' },
  { id: 'terrain', label: 'Onshore & Marine', icon: 'anchor' },
  { id: 'quality', label: 'Enduring Quality', icon: 'shield' },
]

export const STORY_METRICS = [
  { value: '1974', label: 'Year Incorporated', icon: 'calendar' },
  { value: '17', label: 'Core Competences', icon: 'clipboard' },
  { value: '5', label: 'Engineering Disciplines', icon: 'cpu' },
  { value: '50+', label: 'Years of Heritage', icon: 'award' },
  { value: '3', label: 'Terrains: Land, Swamp & Offshore', icon: 'globe' },
  { value: '100%', label: 'Turnkey EPC Capability', icon: 'hard-hat' },
]

export const FEATURED_CATEGORIES = [
  {
    id: 'civil-roads',
    title: 'Civil, Roads & Bridges',
    subtitle: 'Highways, bridges, hydraulic structures, drainage culverts & irrigation channels.',
    image: './images/cat-civil-roads.jpg',
    filterKey: 'civil',
  },
  {
    id: 'marine-oil',
    title: 'Marine, Foundations & Oil/Gas',
    subtitle: 'Deep piling, jetties, shoreline protection, dredging, swamp drilling pads & flowlines.',
    image: './images/cat-marine-oil.jpg',
    filterKey: 'marine',
  },
  {
    id: 'buildings-epc',
    title: 'Buildings, Steel & EPC',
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

export const FAQ_ITEMS = [
  {
    id: 1,
    question: 'What engineering and construction services does Halcon Engineering Associates Ltd provide?',
    answer:
      'Halcon Engineering Associates Limited (HEAL) delivers comprehensive civil, mechanical, electrical, industrial, and marine engineering solutions. Our 17 core competences span road and bridge construction, deep and shallow foundation piling, jetties, shoreline protection, dredging, high-rise commercial and residential buildings, structural steel fabrication, oil & gas drilling location preparation, flowline installation, environmental engineering, and full EPC contract services.',
    defaultOpen: true,
  },
  {
    id: 2,
    question: 'Where is Halcon Engineering Associates Ltd headquartered?',
    answer:
      'Our head office is located along Km. 8, Enugu - Abakaliki Road, Independence Layout Phase II, Enugu 400102, Nigeria. From our Enugu engineering base, we mobilize specialized teams and heavy equipment across Nigeria for onshore, swamp, and offshore infrastructure projects.',
    defaultOpen: true,
  },
  {
    id: 3,
    question: 'Does Halcon handle complex swamp, marine, and offshore projects?',
    answer:
      'Yes. We specialize in challenging terrains including land, swamp, and offshore environments — executing shoreline protection, dredging works, deep piling and jetty foundations, swamp oil drilling location preparation, structural steel fabrication, and offshore/onshore plant machinery installation and hook-ups.',
    defaultOpen: false,
  },
  {
    id: 4,
    question: 'Can Halcon execute full turnkey EPC contracts from design to commissioning?',
    answer:
      'Absolutely. Our Engineering, Procurement, and Construction (EPC) division manages every phase of delivery — from architectural and structural design, materials procurement, and civil construction to mechanical/electrical installation, waste treatment plant setup, and ongoing facility management.',
    defaultOpen: false,
  },
  {
    id: 5,
    question: 'How do you ensure structural integrity and environmental compliance?',
    answer:
      'Every project is executed under strict civil and structural engineering standards, geotechnical verification, and dedicated environmental engineering protocols — including oil spill bunds, rigid waste pits, hydraulic drainage control, and certified waste treatment and management systems.',
    defaultOpen: false,
  },
  {
    id: 6,
    question: 'How can we request a project proposal or site inspection?',
    answer:
      'You can click "Request a Quote" anywhere on this page to submit your project scope, or call our Enugu office directly on +234-42-551418. Our engineering team will review your requirements and schedule a technical consultation or site assessment.',
    defaultOpen: false,
  },
]
