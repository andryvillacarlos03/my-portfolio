
export const profile = {
  role: 'Web Developer',
  headline: 'Building Digital',
  highlight: 'Experiences.',
  short_intro: 'I build reliable web applications with modern technologies and thoughtful development.',
  about: 'Add a short introduction about your studies and what you are learning now.',
  image_url: '/images/hero.jpg',
}

const tags = (...names) => names.map((name) => ({ id: name, name }))

export const skills = [
  { id: 1, name: 'React', category: 'Frontend' },
  { id: 2, name: 'Tailwind CSS', category: 'Frontend' },
  { id: 3, name: 'Laravel', category: 'Backend' },
  { id: 4, name: 'MySQL', category: 'Database' },
  { id: 5, name: 'PHP', category: 'Backend'}
]

export const projects = [
  { id: 1, title: 'Inventory Management System', slug: 'inventory-management-system', thumbnail_url: '/images/inventory.jpg',
    short_description: 'A complete inventory and sales management system with modern dashboard.',
    skills: tags('Laravel', 'React', 'Tailwind CSS', 'MySQL') },
  { id: 2, title: 'Relief Assistance Management System', slug: 'relief-assistance-management-system', thumbnail_url: '/images/rams.jpg',
    short_description: 'Digital RAMS for transparent and efficient relief operations.',
    skills: tags('Laravel', 'React', 'Tailwind CSS') },
  { id: 3, title: 'Real-Time Web Messaging', slug: 'real-time-web-messaging', thumbnail_url: '/images/messaging.jpg',
    short_description: 'Instant messaging system with real-time updates.',
    skills: tags('Laravel', 'Reverb', 'Inertia React') },
]