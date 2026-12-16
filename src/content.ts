/**
 * ============================================================
 *  Your portfolio content lives here, and only here.
 * ============================================================
 *
 * Replace the sample data below with your own. Everything is typed, so
 * your editor will tell you when a field is missing or misspelled, and
 * `npm test` checks for problems such as duplicate project slugs.
 *
 * Images go in /public (for example /public/images/projects/my-app.png)
 * and are referenced here without the "public" prefix.
 */

import type { Content } from '@/lib/types';

const content: Content = {
  site: {
    name: 'Your Name',
    logoText: 'YN',
    role: 'Full-stack developer',
    location: 'Your City, Country',
    email: 'hello@example.com',
    description:
      'Your Name is a full-stack developer who designs and builds fast, accessible web applications. See selected projects, experience and how to get in touch.',
    keywords: ['full-stack developer', 'web developer', 'portfolio', 'React', 'Next.js', 'TypeScript', 'Node.js'],
    // resumeUrl: '/resume.pdf',
    availability: {
      open: true,
      text: 'Available for new projects',
    },
    socials: [
      { label: 'GitHub', href: 'https://github.com/your-username', icon: 'github' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-profile', icon: 'linkedin' },
      { label: 'X', href: 'https://x.com/your-handle', icon: 'x' },
      { label: 'Dribbble', href: 'https://dribbble.com/your-username', icon: 'dribbble' },
    ],
  },

  nav: [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ],

  hero: {
    greeting: 'Hi, I’m Your Name.',
    roles: ['full-stack developer', 'React & Next.js specialist', 'API designer', 'performance nerd'],
    intro:
      'I help startups and growing businesses turn ideas into fast, reliable web products, from the first sketch to production and beyond.',
    primaryCta: { label: 'See my work', href: '#projects' },
    secondaryCta: { label: 'Get in touch', href: '#contact' },
    stats: [
      { value: '6+', label: 'years building for the web' },
      { value: '40+', label: 'projects shipped' },
      { value: '99', label: 'average Lighthouse score' },
    ],
  },

  about: {
    heading: 'A developer who cares about the details',
    paragraphs: [
      'I am a full-stack developer based in Your City. I started out building websites for local businesses and now work on web applications used by thousands of people every day.',
      'My sweet spot is the space between design and engineering: clean, typed codebases, interfaces that feel quick and obvious, and infrastructure that stays boring in the best way.',
      'When I am not coding you will find me writing about what I learn, contributing to open source, or out on a long walk without my phone.',
    ],
    highlights: [
      'Product-minded: I ask “why” before “how”',
      'Accessibility and performance by default',
      'Clear communication and honest estimates',
      'Comfortable owning a feature end to end',
    ],
    avatar: '/images/avatar.svg',
    avatarAlt: 'Illustrated placeholder portrait',
  },

  skills: [
    {
      name: 'Frontend',
      icon: 'palette',
      description: 'Interfaces that are fast, accessible and pleasant to use.',
      skills: [
        { name: 'TypeScript', level: 5 },
        { name: 'React', level: 5 },
        { name: 'Next.js', level: 5 },
        { name: 'Tailwind CSS', level: 5 },
        { name: 'Vue', level: 3 },
        { name: 'Testing Library', level: 4 },
      ],
    },
    {
      name: 'Backend',
      icon: 'server',
      description: 'APIs and services that are simple to reason about.',
      skills: [
        { name: 'Node.js', level: 5 },
        { name: 'PHP & Laravel', level: 4 },
        { name: 'REST & GraphQL', level: 4 },
        { name: 'PostgreSQL', level: 4 },
        { name: 'MySQL', level: 4 },
        { name: 'Redis', level: 3 },
      ],
    },
    {
      name: 'DevOps & Cloud',
      icon: 'rocket',
      description: 'Shipping often, safely and cheaply.',
      skills: [
        { name: 'Docker', level: 4 },
        { name: 'GitHub Actions', level: 4 },
        { name: 'AWS', level: 3 },
        { name: 'Vercel', level: 5 },
        { name: 'Linux & Nginx', level: 4 },
      ],
    },
    {
      name: 'Practices',
      icon: 'layers',
      description: 'The habits that keep projects healthy.',
      skills: [
        { name: 'Accessibility (WCAG)', level: 4 },
        { name: 'Web performance', level: 5 },
        { name: 'Design systems', level: 4 },
        { name: 'Code review & mentoring', level: 4 },
        { name: 'Agile delivery', level: 4 },
      ],
    },
  ],

  experience: [
    {
      company: 'Acme Cloud',
      url: 'https://example.com',
      role: 'Senior Full-stack Developer',
      location: 'Remote',
      start: '2023-04',
      summary: 'Leading the customer dashboard team for a fast-growing SaaS platform.',
      highlights: [
        'Rebuilt the dashboard in Next.js, cutting load time from 4.1s to 1.2s.',
        'Introduced a shared component library used by four product teams.',
        'Mentored three developers through their first production launches.',
      ],
      tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'AWS'],
    },
    {
      company: 'Northwind Studio',
      url: 'https://example.com',
      role: 'Full-stack Developer',
      location: 'Your City',
      start: '2020-09',
      end: '2023-03',
      summary: 'Built web apps and e-commerce stores for agency clients across retail, health and education.',
      highlights: [
        'Delivered 25+ client projects on time, most of them on a fixed budget.',
        'Created a Laravel starter kit that halved project set-up time.',
        'Set up automated testing and deployments for every new project.',
      ],
      tech: ['Laravel', 'Vue', 'MySQL', 'Docker'],
    },
    {
      company: 'Freelance',
      role: 'Web Developer',
      location: 'Your City',
      start: '2018-06',
      end: '2020-08',
      summary: 'Designed and built websites for small businesses and local organisations.',
      highlights: [
        'Shipped 15 websites with an average PageSpeed score above 95.',
        'Handled everything from first call to hosting and maintenance.',
      ],
      tech: ['WordPress', 'JavaScript', 'PHP'],
    },
  ],

  projects: [
    {
      slug: 'pulse-analytics',
      title: 'Pulse Analytics',
      summary: 'A privacy-friendly analytics dashboard with real-time charts and no cookies.',
      cover: '/images/projects/pulse-analytics.svg',
      tags: ['Web App', 'Open Source'],
      tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind CSS'],
      year: 2026,
      featured: true,
      links: { live: 'https://example.com', repo: 'https://github.com/your-username/pulse-analytics' },
      caseStudy: {
        role: 'Solo developer and designer',
        duration: '3 months',
        problem:
          'Small site owners wanted simple traffic numbers without cookie banners or a heavy third-party script slowing their pages down.',
        solution:
          'A 1 KB tracking script, an append-only events table with daily roll-ups, and a dashboard that streams new visits in real time.',
        results: ['Used by 1,200+ sites', 'Tracking script under 1 KB gzipped', '500+ GitHub stars in the first month'],
      },
    },
    {
      slug: 'shopfront',
      title: 'Shopfront',
      summary: 'A headless storefront that loads in under a second on a mid-range phone.',
      cover: '/images/projects/shopfront.svg',
      tags: ['E-commerce', 'Web App'],
      tech: ['Next.js', 'Stripe', 'Tailwind CSS'],
      year: 2025,
      featured: true,
      links: { live: 'https://example.com' },
      caseStudy: {
        role: 'Lead developer, team of three',
        duration: '5 months',
        problem:
          'A growing retailer’s old theme-based store was slow on mobile, where 80% of their customers shop, and conversion was falling.',
        solution:
          'Static product pages rebuilt on change, an edge-cached cart API and an image pipeline that serves the right size to every device.',
        results: ['Mobile conversion up 34%', 'Largest Contentful Paint from 4.8s to 0.9s', 'Hosting costs down 60%'],
      },
    },
    {
      slug: 'clinic-booking',
      title: 'Clinic Booking',
      summary: 'Online appointments, reminders and an admin panel for a group of clinics.',
      cover: '/images/projects/clinic-booking.svg',
      tags: ['Web App', 'Client Work'],
      tech: ['Laravel', 'Vue', 'MySQL'],
      year: 2024,
      links: { live: 'https://example.com' },
      caseStudy: {
        role: 'Full-stack developer',
        duration: '4 months',
        problem: 'Reception staff spent hours on the phone each day and no-shows cost the clinics thousands every month.',
        solution:
          'Self-service booking with live availability, SMS and email reminders, and a calendar view built around how staff already worked.',
        results: ['No-shows down 41%', '70% of bookings now made online', 'Rolled out to 6 locations'],
      },
    },
    {
      slug: 'design-tokens-kit',
      title: 'Design Tokens Kit',
      summary: 'Turn Figma variables into CSS, Tailwind and TypeScript tokens with one command.',
      cover: '/images/projects/design-tokens-kit.svg',
      tags: ['Open Source', 'Tooling'],
      tech: ['TypeScript', 'Node.js', 'Figma API'],
      year: 2024,
      links: { repo: 'https://github.com/your-username/design-tokens-kit' },
    },
    {
      slug: 'travel-journal',
      title: 'Travel Journal',
      summary: 'An offline-first journaling app with maps, photos and sync.',
      cover: '/images/projects/travel-journal.svg',
      tags: ['Mobile', 'Web App'],
      tech: ['React', 'IndexedDB', 'Service Workers'],
      year: 2023,
      links: { live: 'https://example.com', repo: 'https://github.com/your-username/travel-journal' },
    },
    {
      slug: 'nonprofit-site',
      title: 'Community Nonprofit Website',
      summary: 'A fast, accessible website and donation flow for a local charity.',
      cover: '/images/projects/nonprofit-site.svg',
      tags: ['Client Work', 'Website'],
      tech: ['WordPress', 'PHP', 'Stripe'],
      year: 2022,
      links: { live: 'https://example.com' },
    },
  ],

  testimonials: [
    {
      quote:
        'Your Name took a vague idea and turned it into a product our customers love. Clear updates every week and zero surprises at launch.',
      name: 'Alex Morgan',
      title: 'Founder, Sample Startup',
    },
    {
      quote:
        'The fastest site we have ever had, and the first one our team can actually update without calling a developer.',
      name: 'Sam Rivera',
      title: 'Marketing Lead, Example Retail',
    },
    {
      quote:
        'A rare mix of solid engineering and real care for the people using the product. I would hire them again in a heartbeat.',
      name: 'Jordan Lee',
      title: 'CTO, Placeholder Labs',
    },
  ],

  services: [
    {
      title: 'Web applications',
      icon: 'code',
      description: 'Dashboards, portals and SaaS products built to grow with you.',
      points: ['Product discovery and planning', 'Typed, tested codebases', 'Auth, payments and integrations'],
    },
    {
      title: 'Performance tune-ups',
      icon: 'gauge',
      description: 'Make an existing site faster, and keep it that way.',
      points: ['Core Web Vitals audit', 'Image, font and bundle fixes', 'Monitoring and budgets'],
    },
    {
      title: 'E-commerce',
      icon: 'rocket',
      description: 'Storefronts that load fast and convert on every device.',
      points: ['Headless or theme-based', 'Checkout and payment flows', 'Analytics you can trust'],
    },
    {
      title: 'Ongoing care',
      icon: 'shield',
      description: 'Updates, backups, security and small improvements every month.',
      points: ['Dependency and security updates', 'Uptime and error monitoring', 'A developer on call'],
    },
  ],

  contact: {
    heading: 'Let’s build something great together',
    text: 'Have a project in mind, or just want to say hello? Send me an email and I will get back to you within two working days.',
    subject: 'Hello from your portfolio',
  },
};

export default content;
