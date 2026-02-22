export interface Project {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  techStack: string[];
  github?: string;
  live?: string;
  featured: boolean;
  engineeringWins: string[];
}

export const projects: Project[] = [
  {
    id: 'karmanye-vadhikaraste',
    title: 'The Right to Act',
    description: 'A study in pure execution where the focus remains entirely on the process of building, independent of external validation.',
    fullDescription: 'Focusing on "Karmanye Vadhikaraste" (You have a right to perform your prescribed duty). This project demonstrates the architectural discipline required to build systems that function as an end in themselves.',
    techStack: ['Intent', 'Precision', 'Logic', 'Structure'],
    featured: true,
    engineeringWins: [
      'Engineered for structural integrity rather than aesthetic praise.',
      'Implemented deep-level logic gates that prioritize reliability over vanity.',
      'Optimized the core execution path to ensure duty is performed with excellence.'
    ]
  },
  {
    id: 'ma-phaleshu',
    title: 'Relinquishing Results',
    description: 'An exploration into "Ma Phaleshu Kada Chana" — building high-performance systems while detached from the outcome.',
    fullDescription: 'By detaching from the "fruit" of the action, we unlock a higher level of performance. This system tracks real-time data without the bias of expected outcomes.',
    techStack: ['Objectivity', 'Observation', 'Data', 'Flow'],
    featured: true,
    engineeringWins: [
      'Eliminated result-based biases in decision-making algorithms.',
      'Developed a system that values the quality of the "now" over the "next".',
      'Architected a stateless environment where every action is its own reward.'
    ]
  },
  {
    id: 'ma-karma-phala',
    title: 'Centered Motive',
    description: 'Designing logic that is not driven by the hunger for results, but by the necessity of the task itself.',
    fullDescription: 'Addressing "Ma Karma Phala Hetur Bhur" (Let not the fruits of action be your motive). This architecture focuses on intrinsic value and robust performance.',
    techStack: ['Self-Correction', 'Stability', 'Resilience', 'Depth'],
    featured: true,
    engineeringWins: [
      'Built a self-healing infrastructure that focuses on the health of the process.',
      'Optimized resource allocation based on systemic need rather than external demand.',
      'Integrated a motive-free execution layer for pure algorithmic efficiency.'
    ]
  },
  {
    id: 'sanga-tyaga',
    title: 'Detached Excellence',
    description: 'A technical manifestation of "Ma Te Sango \'Stvakarmani" — performing with vigor while remaining unattached to inaction.',
    fullDescription: 'A project dedicated to the balance between intense activity and complete detachment. It serves as a blueprint for high-output engineering environments.',
    techStack: ['Vigor', 'Balance', 'Control', 'Focus'],
    featured: true,
    engineeringWins: [
      'Balanced throughput and latency with detached precision.',
      'Implemented a "non-clinging" memory management system.',
      'Engineered a workflow that avoids the trap of perfectionist paralysis.'
    ]
  },
  {
    id: 'dharma-deploy',
    title: 'The Duty of Creation',
    description: 'Finalizing the cycle of action through the lens of Duty (Dharma) and selfless engineering contributions.',
    fullDescription: 'Every line of code is a duty performed. This project serves as a registry of actions taken with the intent to improve the collective system.',
    techStack: ['Contribution', 'Service', 'Impact', 'Unity'],
    featured: true,
    engineeringWins: [
      'Aggregated open-source contributions as a form of technical seva.',
      'Built a community-driven analytics tool for environmental health.',
      'Implemented a transparent alert system based on universal principles.'
    ]
  }
];
