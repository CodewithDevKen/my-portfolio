export const profile = {
  name: 'Kenji Mendoza',
  role: 'Technical Support Engineer',
  tagline: 'I find out why software breaks, fix it, and explain it clearly.',
  links: [
    { label: 'GitHub', href: 'https://github.com/CodewithDevKen' },
    { label: 'Email', href: 'mailto:codewithkendev@gmail.com' },
    { label: 'Resume', href: '/Mendoza_Kenji_CV.pdf' },
  ],
  resume: { href: '/Mendoza_Kenji_CV.pdf', fileName: 'Kenji-Mendoza-Resume.pdf' },
};

export const sections = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills and education', href: '#skills' },
];

export const jobs = [
  {
    dates: 'Nov 2025 - Present',
    role: 'Technical Support Engineer',
    company: 'zerohash',
    text: 'Resolved or contributed to 1,200+ client tickets since joining zerohash, and meet SLA targets on 95% or more. Built reusable queries, Rundeck jobs and AI-assisted workflows that speed up investigations.',
    tags: ['Zendesk', 'SQL', 'Databricks', 'Postman', 'Rundeck'],
  },
  {
    dates: 'Feb - Nov 2025',
    role: 'Junior Technical Support Engineer',
    company: 'zerohash',
    text: 'Monitored systems, updated clients during incidents, escalated bugs to Engineering and wrote runbooks. Promoted within 9 months.',
    tags: ['Grafana', 'Jira', 'Confluence'],
  },
  {
    dates: 'Jan 2024 - Jan 2025',
    role: 'Junior Software Developer',
    company: 'Avior Marine',
    text: 'Built and maintained the company website, and gave technical support to 25+ staff.',
    tags: ['React', 'SASS', 'IT support'],
  },
  {
    dates: 'Apr 2023 - Mar 2024',
    role: 'Technical Support',
    company: 'Asterisko Artisan',
    text: 'Answered customer inquiries, set up computers and networks, and tracked orders and payments.',
    tags: ['Customer support', 'Hardware', 'Networks'],
  },
];

export const skills = [
  { label: 'Support', value: 'Troubleshooting, root cause analysis, incident updates, documentation' },
  { label: 'Code and data', value: 'Python, Go, TypeScript, React, Next.js' },
  { label: 'Degree', value: 'BS in Computer Engineering, Cum Laude, Pamantasan ng Lungsod ng Maynila' },
  { label: 'Certificate', value: 'Observability with Grafana, Prometheus, Loki, Alloy and Tempo (Udemy)' },
];
