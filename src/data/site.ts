// All content for the site lives here. Edit this file to update the site.

export const site = {
  name: 'Dhruv Melekar',
  initials: 'DM',
  location: 'Mumbai, India',
  region: 'Mumbai, Maharashtra, India',
  timezone: 'Asia/Kolkata',
  email: 'dhruvmelekar69@gmail.com',
  whatsapp: {
    number: '+91 90824 10318',
    href: 'https://wa.me/919082410318',
  },
  availability: 'Open to internships and freelance work',
  roles: ['IT Student', 'Aspiring Software Developer', 'Graphic Designer', 'Footballer', 'Entrepreneur'],
  intro:
    'I am an Information Technology student in Mumbai. I build web products, design visuals, and run a football club for young players.',
  about: [
    'I am a passionate Information Technology student with a strong interest in software development, web development, graphic design and entrepreneurship. I enjoy creating digital solutions that combine technical knowledge with creativity.',
    'Outside the screen, football takes most of my time. As Co-Founder of Dhruv Yogesh Football Club (DYFC), I help young players aged 8 to 15 learn the game. The club taught me how to lead, organise and keep going when a project gets hard.',
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/dhruvmelekar10', handle: 'dhruvmelekar10' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dhruv-melekar-002087426', handle: 'dhruv-melekar' },
    { label: 'Instagram', href: 'https://www.instagram.com/_dxruvvv.ly_/', handle: '@_dxruvvv.ly_' },
    { label: 'DYFC', href: 'https://www.instagram.com/dyfc_football/', handle: '@dyfc_football' },
  ],
  facts: [
    { label: 'Based in', value: 'Mumbai, India' },
    { label: 'Studying', value: 'B.Sc. Information Technology' },
    { label: 'College', value: 'VSIT, Mumbai' },
    { label: 'Academic year', value: 'First Year' },
  ],
  interests: [
    'Football',
    'Software Development',
    'Web Development',
    'Graphic Designing',
    'Entrepreneurship',
    'Technology',
  ],
  education: {
    college: 'Vidyalankar School of Information Technology',
    url: 'https://vsit.edu.in/',
    short: 'VSIT',
    degree: 'B.Sc. Information Technology',
    year: 'First Year',
    status: 'Ongoing',
  },
  marquee: ['Software Development', 'Graphic Design', 'Football', 'Entrepreneurship', 'Web Development', 'Technology'],
}

export interface Skill {
  name: string
  category: string
  note: string
  icon: 'markup' | 'style' | 'script' | 'java' | 'python' | 'php' | 'database' | 'git' | 'github' | 'design' | 'poster' | 'logo'
}

export const technicalSkills: Skill[] = [
  { name: 'HTML', category: 'Markup', note: 'Clean, semantic structure for accessible pages.', icon: 'markup' },
  { name: 'CSS', category: 'Styling', note: 'Responsive layouts, type and motion.', icon: 'style' },
  { name: 'JavaScript', category: 'Language', note: 'Interaction and logic in the browser.', icon: 'script' },
  { name: 'Java', category: 'Language', note: 'Object-oriented programs and core concepts.', icon: 'java' },
  { name: 'Python', category: 'Language', note: 'Scripts, small tools and problem solving.', icon: 'python' },
  { name: 'PHP', category: 'Backend', note: 'Server-side logic for dynamic web pages.', icon: 'php' },
  { name: 'MySQL', category: 'Database', note: 'Structured data, queries and records.', icon: 'database' },
  { name: 'Git', category: 'Tools', note: 'Version control and safe change tracking.', icon: 'git' },
  { name: 'GitHub', category: 'Tools', note: 'Repositories, collaboration and hosting.', icon: 'github' },
]

export const creativeSkills: Skill[] = [
  { name: 'Graphic Designing', category: 'Creative', note: 'Layout, colour and type for digital and print.', icon: 'design' },
  { name: 'Poster Designing', category: 'Creative', note: 'Bold visual stories for events and campaigns.', icon: 'poster' },
  { name: 'Logo Designing', category: 'Creative', note: 'Simple marks that hold a brand together.', icon: 'logo' },
]

export interface Project {
  title: string
  category: string
  summary: string
  tags: string[]
  href?: string
  linkLabel?: string
  tint: string
}

export const projects: Project[] = [
  {
    title: 'Smart Lost & Found Management System',
    category: 'Web Application',
    summary: 'A platform to report lost items, search found items and connect them back to their owners.',
    tags: ['Web app', 'Database', 'Academic'],
    tint: 'linear-gradient(140deg, #1d2a10 0%, #101410 55%, #0b0d09 100%)',
  },
  {
    title: 'Technology Portal',
    category: 'Web Platform',
    summary: 'One place for technology articles, resources and updates, built for easy reading.',
    tags: ['Web', 'Interface'],
    tint: 'linear-gradient(140deg, #171c33 0%, #101218 60%, #0b0c10 100%)',
  },
  {
    title: 'Football Training Club (DYFC)',
    category: 'Club & Brand',
    summary: 'A name, an identity and a social presence for a football training club for players aged 8 to 15.',
    tags: ['Branding', 'Social media', 'Football'],
    tint: 'linear-gradient(140deg, #2a1e10 0%, #171310 60%, #0d0c0a 100%)',
    href: 'https://www.instagram.com/dyfc_football/',
    linkLabel: 'Club on Instagram',
  },
  {
    title: 'College Event Poster Designing',
    category: 'Graphic Design',
    summary: 'An event poster series that uses bold type, strong colour and clear information.',
    tags: ['Poster', 'Typography', 'Print'],
    tint: 'linear-gradient(140deg, #24172f 0%, #15111a 60%, #0c0a0e 100%)',
  },
]
