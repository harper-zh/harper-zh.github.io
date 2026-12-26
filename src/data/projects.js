export const fabricationProjects = [
  { slug: 'programmable-transparency', title: 'Programmable Anisotropic Transparency', type: 'Master’s thesis · 2024–2026', description: 'Robotic fabrication, automated optical measurement, and predictive modeling of 3D-printed PCTG panels.', image: '/images/re10.JPG', alt: 'Layered geometry of a transparent 3D-printed polymer panel' },
  { slug: 'timber-floor-systems', title: 'Timber Floor Systems', type: 'Collaborative research · TUM · 2025', description: 'Parametric design tools, robotic assembly simulation, and full-scale fabrication.', image: '/images/re_hero.jpg', alt: 'Full-scale timber floor demonstrator at TUM' },
  { slug: 'robotic-fabrication', title: 'Robotic Fabrication in Practice', type: 'Selected fabrication projects', description: 'Path planning and process calibration for urban furniture, lattice roofs, and a pavilion.', image: '/images/dingshu.png', imageViewBox: '0 999 736 501', alt: 'Front view of a robotically printed bench installed outdoors in Dingshu Town' },
]

export const orientation = {
  slug: 'maintaining-orientation',
  get path() { return '/projects/' + this.slug },
  title: 'Maintaining Orientation in Human–AI Co-Creation',
  type: 'Independent research · In progress',
  description: 'An early prototype for tracking what people request, what AI proposes, and which decisions still guide the work.',
  introduction: 'I can follow every turn of a conversation with AI and still lose track of what we decided. I’m building a prototype to explore how people can revisit decisions, check how AI interpreted their intentions, and pick up where they left off.',
  context: 'In an early test, I used AI to plan a guitar tutoring app. I wanted the app to teach me progressively, listen to my playing, and assign exercises. Later, I said I’d like live voice feedback if it was feasible.',
  records: [
    { label: 'Early prototype', rows: [["Recorded feature scope", "Live voice feedback."], ["Missing from the scope", "Progressive instruction, listening to my playing, and assigning exercises."]] },
    { label: 'Manual review', rows: [["Requested", "Teach me progressively, listen to my playing, and assign exercises."], ["Preferred if feasible", "Give me live voice feedback."], ["Still open", "Can live voice feedback be implemented?"]] },
  ],
  caption: 'Paraphrased from an early prototype test. The manual review shows my interpretation of the exchange.',
}

export const projects = [...fabricationProjects, orientation]
