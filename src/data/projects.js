export const fabricationProjects = [
  { slug: 'programmable-transparency', title: 'Programmable Anisotropic Transparency', type: 'Master’s thesis · 2024–2026', description: 'Robotic fabrication, automated optical measurement, and predictive modeling of 3D-printed PCTG panels.', image: '/images/re10.JPG', alt: 'Layered geometry of a transparent 3D-printed polymer panel' },
  { slug: 'timber-floor-systems', title: 'Timber Floor Systems', type: 'Collaborative research · TUM · 2025', description: 'Parametric design tools, robotic assembly simulation, and full-scale fabrication.', image: '/images/re_hero.jpg', alt: 'Full-scale timber floor demonstrator at TUM' },
  { slug: 'robotic-fabrication', title: 'Robotic Fabrication in Practice', type: 'Selected fabrication projects', description: 'Path planning and process calibration for urban furniture, lattice roofs, and a pavilion.', image: '/images/dingshu.png', imageViewBox: '0 999 736 501', alt: 'Front view of a robotically printed bench installed outdoors in Dingshu Town' },
]

export const orientation = {
  slug: 'maintaining-orientation',
  image: '/dimensions.svg',
  get path() { return '/projects/' + this.slug },
  title: 'Maintaining Orientation in Human–AI Co-Creation',
  type: 'Independent research · Ongoing',
  description: 'How can people stay oriented as goals and decisions evolve over a long collaboration with AI?',
  introduction: 'During extended collaboration with AI, people may find each individual exchange understandable and productive, yet gradually lose their sense of direction. As ideas, alternatives, and decisions accumulate, it becomes increasingly difficult to understand where the work stands, how it arrived there, and where to go next.',
  questions: [
    'When and how do people lose their sense of direction during extended creative work with AI?',
    'What should a system make visible to help people stay oriented and maintain common ground with AI?',
    'How do different ways of organizing and interacting with this information help people regain their bearings and correct misunderstandings?',
  ],
  model: 'I track three dimensions of collaboration as a project unfolds. A change in intent can shape the next draft, and reviewing that draft can prompt people to rethink their goals.',
  ongoing: 'I’m developing a prototype that lets people inspect and edit a record of their collaboration with AI. I plan to compare how different layouts help people resume work and spot misunderstandings.',
}

export const projects = [...fabricationProjects, orientation]
