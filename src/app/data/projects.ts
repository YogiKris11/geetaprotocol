export interface WisdomNode {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  techStack: string[];
  featured: boolean;
  engineeringWins: string[];
}

export const wisdomNodes: WisdomNode[] = [
  {
    id: 'right-to-act',
    title: 'Karmanye Vadhikaraste',
    description: 'The fundamental right to action. Understanding that our power lies entirely in the effort we exert, not the control we crave.',
    fullDescription: 'Your right is to action alone. This stage explores the absolute necessity of performing one\'s duty with total presence, recognizing that the act of creation is the only domain we truly own.',
    techStack: ['Intent', 'Presence', 'Action'],
    featured: true,
    engineeringWins: [
      'Focusing on the purity of the process.',
      'Eliminating external validation as a requirement.',
      'Establishing a foundation of pure execution.'
    ]
  },
  {
    id: 'ma-phaleshu',
    title: 'Ma Phaleshu Kada Chana',
    description: 'Relinquishing the fruits. The liberation found when the anxiety of outcome is replaced by the discipline of doing.',
    fullDescription: 'Never to the fruits of action. By detaching from the "fruit," we unlock a higher level of performance. This node examines the architectural freedom of a system that functions without bias toward expected results.',
    techStack: ['Objectivity', 'Observation', 'Freedom'],
    featured: true,
    engineeringWins: [
      'Removing the bias of expectation.',
      'Valuing the quality of the present moment.',
      'Architecting a state of pure objective flow.'
    ]
  },
  {
    id: 'ma-karma-phala',
    title: 'Ma Karma Phala Hetur Bhur',
    description: 'The Motive of Action. Designing an internal logic where the necessity of the task itself is the primary driver.',
    fullDescription: 'Let not the fruits of action be your motive. This layer focuses on intrinsic value. When the motive is pure, the action becomes resilient, stable, and deeply rooted in systemic health.',
    techStack: ['Motive', 'Stability', 'Depth'],
    featured: true,
    engineeringWins: [
      'Self-healing through duty-driven logic.',
      'Resource allocation based on systemic necessity.',
      'Integration of motive-free execution layers.'
    ]
  },
  {
    id: 'sanga-tyaga',
    title: 'Ma Te Sango \'Stvakarmani',
    description: 'Against Inaction. The vigorous rejection of paralysis, ensuring that detachment never leads to the trap of apathy.',
    fullDescription: 'Never let there be attachment to inaction. A dedicated exploration of the balance between intense activity and complete detachment. It serves as a blueprint for high-output environments that remain calm at their core.',
    techStack: ['Vigor', 'Balance', 'Equanimity'],
    featured: true,
    engineeringWins: [
      'Balancing high throughput with internal calm.',
      'Implementing "non-clinging" memory management.',
      'Avoiding the paralysis of perfectionism.'
    ]
  }
];
