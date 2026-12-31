export interface App {
  slug: string;
  name: string;
  description: string;
}

export interface Group {
  title: string;
  apps: App[];
}

export const groups: Group[] = [
  {
    title: 'For the household',
    apps: [
      { slug: 'inventory', name: 'Household Inventory', description: 'What you have at home, how much is left, and where it is.' },
      { slug: 'maintenance', name: 'Home Maintenance', description: 'When things were last serviced, and what is due next.' },
      { slug: 'chores', name: 'Shared Chores', description: 'Repeating chores that take turns among the people you live with.' },
      { slug: 'documents', name: 'Household Documents', description: 'Receipts, warranties and manuals, so you can find them again.' },
      { slug: 'borrowed', name: 'Borrowed & Lent', description: 'What you lent or borrowed, who has it, and when it is due back.' },
      { slug: 'money', name: 'Money', description: 'Income and expenses in euros, with the balance for the month.' },
      { slug: 'converter', name: 'Unit Converter', description: 'Length, mass, temperature, volume and speed.' },
    ],
  },
  {
    title: 'For you and yours',
    apps: [
      { slug: 'books', name: 'Books', description: 'The books you have read, with your notes and reviews.' },
      { slug: 'habits', name: 'Habits', description: 'Check off a habit against a weekly target. No streaks to lose.' },
      { slug: 'gifts', name: 'Gift Tracker', description: 'Gifts you received, gave, and plan to give.' },
      { slug: 'events', name: 'Event Workboard', description: 'Who is invited, who brings what, and who cleans up.' },
      { slug: 'meetings', name: 'Meeting Planner', description: 'Try a sample meeting: vote on dates and see who drives whom.' },
      { slug: 'contractions', name: 'Contraction Timer', description: 'One large button, and the average length and interval.' },
    ],
  },
  {
    title: 'For faith and the arts',
    apps: [
      { slug: 'church-documents', name: 'Church Documents', description: 'Find council documents and encyclicals, and keep your place.' },
      { slug: 'gregorian-chant', name: 'Gregorian Chant', description: 'Chants with their Latin text and square-note scores.' },
      { slug: 'music-practice', name: 'Music Practice', description: 'Time your practice, note what you worked on, record a take.' },
      { slug: 'sketchbook', name: 'Sketchbook', description: 'Draw freehand in different colors and brush widths.' },
    ],
  },
];
