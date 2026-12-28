export const fabricationProjects = [
  { slug: 'programmable-transparency', title: 'Programmable Anisotropic Transparency', type: 'Master’s thesis · 2024–2026', description: 'Robotic fabrication, automated optical measurement, and predictive modeling of 3D-printed PCTG panels.', image: '/images/previews/re10-480.webp', alt: 'Layered geometry of a transparent 3D-printed polymer panel' },
  { slug: 'timber-floor-systems', title: 'Timber Floor Systems', type: 'Collaborative research · TUM · 2025', description: 'Parametric design tools, robotic assembly simulation, and full-scale fabrication.', image: '/images/previews/re_hero-480.webp', alt: 'Full-scale timber floor demonstrator at TUM' },
  { slug: 'robotic-fabrication', title: 'Robotic Fabrication in Practice', type: 'Selected fabrication projects', description: 'Path planning and process calibration for urban furniture, lattice roofs, and a pavilion.', image: '/images/previews/dingshu-960.webp', imageViewBox: '0 999 736 501', alt: 'Front view of a robotically printed bench installed outdoors in Dingshu Town' },
]

export const orientation = {
  slug: 'maintaining-orientation',
  image: '/dimensions.svg',
  get path() { return '/projects/' + this.slug },
  title: 'Maintaining Orientation in Human–AI Co-Creation',
  type: 'Independent research · Ongoing',
  description: 'How can people stay oriented as goals and decisions evolve over a long collaboration with AI?',
  introduction: 'Creative work is an iterative and reflective process in which people develop and revise their intentions through exploration and reflection on emerging outcomes. When working with AI, this process unfolds through successive interactions. People may find each individual exchange understandable and productive, yet gradually lose their sense of direction. As ideas, alternatives, and decisions accumulate, it can become difficult to understand where the work stands, how it arrived there, and what to do next.',
  motivation: 'Even when AI systems retain extensive contextual information about an ongoing collaboration, people may still struggle to make sense of how their own work has evolved. What aspects of that evolving collaboration should be accessible to people, and how should they be able to interact with them?',
  questions: [
    'When and how do people lose their sense of direction during extended human–AI co-creation?',
    'What aspects of an evolving collaboration do people need to see and understand to stay oriented and maintain common ground with AI?',
    'How do different representations and interaction mechanisms affect people\'s ability to maintain and recover orientation, identify misunderstandings, and resolve them?',
  ],
  model: 'To investigate these questions, I developed a preliminary conceptual model that describes collaboration across three dimensions: Intent, Understanding & Commitment, and Task State. These dimensions evolve through successive interactions and influence the artifacts being created. In turn, reflecting on those artifacts can reshape intentions, understanding, and subsequent actions.',
  modelPurpose: 'The model provides a basis for exploring which aspects of collaboration should be made visible to people, how they should be organized, and how people might interact with them.',
  exploration: 'Building on this model, I am exploring how people might navigate and interact with the evolving state of their collaboration with AI.',
  ongoing: 'I’m developing a prototype that lets people inspect and edit a record of their collaboration with AI. I plan to compare how different layouts help people resume work and spot misunderstandings.',
}

export const projects = [...fabricationProjects, orientation]
