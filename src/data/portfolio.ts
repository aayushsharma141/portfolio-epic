import type { 
  PersonalInfo, 
  WorkExperience, 
  Education, 
  Certification,
  SocialMediaProject,
  WebsiteProject,
  Template,
  SkillCategory,
  Tool 
} from '@/types';

export const personalInfo: PersonalInfo = {
  name: 'Aayush Sharma',
  tagline: 'Exploring every path, building something new',
  roles: ['Office Executive', 'Digital Strategist', 'Web Creator', 'Growth Ally'],
  heroIntroduction: 'I evolve through what I build. From operations to digital creation, every project is a chapter in my journey of learning, resilience, and purposeful growth.',
  biography: `I'm Aayush Sharma — a multidisciplinary professional whose journey has woven through operations, administration, digital coordination, web development, and creative self-evolution.

My path began in market research and data analysis at Loksatta, where I learned the art of understanding people and patterns. From there, I stepped into the world of payroll and accounts at SY Pharma, mastering systems that reduced processing time by 90% — a testament to my belief that discipline and innovation walk together.

Today, as an Office Executive and Web Developer at Cross Angle Interior, I bridge the gap between structured operations and creative digital presence. I build websites that tell stories, coordinate workflows that run like clockwork, and nurture brands that resonate.

I believe in examining my own path — questioning, learning, and growing with every challenge. My philosophy is simple: every skill mastered is a tool for service, every project completed is a lesson learned, and every connection made is a step toward something greater.

When I'm not streamlining operations or crafting digital experiences, you'll find me exploring new creative tools, diving into philosophical readings, or planning the next chapter of my professional evolution.`,
  location: 'Jamshedpur, India',
  email: '147aayushsharma@gmail.com',
  phone: '+91 7410179061',
  availability: 'Available for Growth Partnerships',
  socialLinks: {
    instagram: 'https://instagram.com/prammorealty',
    linkedin: 'https://linkedin.com/in/aayushsharma',
    twitter: 'https://twitter.com/aayushsharma',
    github: 'https://github.com/aayushsharma',
  },
  portraitImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.0.3&q=80&w=800'
};

export const workExperience: WorkExperience[] = [
  {
    id: '1',
    title: 'Office Executive / Admin & Operations Coordinator',
    company: 'Cross Angle Interior',
    location: 'Jamshedpur, India',
    startDate: 'Jan 2025',
    endDate: 'Nov 2025',
    description: 'Managed complete office operations independently, ensuring smooth workflow across attendance, petty cash, office upkeep, and daily functioning.',
    achievements: [
      'Managed complete office operations independently',
      'Handled accounts-related tasks including vendor bill verification and reimbursement tracking',
      'Coordinated with vendors, suppliers, and clients for materials and deliveries',
      'Supported finance department by preparing weekly and monthly expenditure reports',
      'Assisted in digital marketing by coordinating with designers and planning content',
      'Implemented structured documentation for invoices, quotations, and vendor files',
      'Worked closely with the CEO and CFO on operational updates',
      'Designed and developed the company website'
    ]
  },
  {
    id: '2',
    title: 'Payroll Manager & Accountant',
    company: 'SY Pharma Machinery and Engineering',
    location: 'Palghar, Mumbai',
    startDate: 'Jan 2022',
    endDate: 'Jul 2023',
    description: 'Managed end-to-end payroll processing, ensuring accurate and timely salary disbursements.',
    achievements: [
      'Implemented efficient systems that reduced payroll processing time by 90%',
      'Handled accounts payable/receivable and general ledger',
      'Conducted audits to ensure compliance with payroll regulations and tax laws',
      'Managed employee data, deductions, benefits, and timekeeping systems',
      'Automated processes to improve payroll operations',
      'Maintained payroll reports and financial analytics for management'
    ]
  },
  {
    id: '3',
    title: 'Market Research Analyst (Data Practice)',
    company: 'Loksatta Marathi Newspaper',
    location: 'Palghar, Mumbai',
    startDate: '2020',
    endDate: 'Sep 2020',
    description: 'Conducted outbound voice process calls for lead generation and managed email marketing campaigns.',
    achievements: [
      'Conducted outbound voice process calls for lead generation',
      'Managed email marketing campaigns',
      'Researched and analyzed targeted company data based on geography and subscription status',
      'Collected cheque payments and coordinated subscription renewals'
    ]
  }
];

export const education: Education[] = [
  {
    id: '1',
    degree: 'Bachelor of Science – Information Technology',
    institution: 'Mumbai University',
    location: 'Mumbai, India',
    startYear: '2019',
    endYear: '2021',
    description: 'Coursework: Programming Basics, Networking, Database, IT Tools (4 Semesters Completed)'
  },
  {
    id: '2',
    degree: '12th Maharashtra Board HSC',
    institution: 'P.L. Shroff College of Arts & Commerce',
    location: 'Mumbai, India',
    startYear: '2015',
    endYear: '2017',
    description: 'Percentage: 51%'
  },
  {
    id: '3',
    degree: '10th Maharashtra Board SSC',
    institution: 'Chirag Vidyalaya',
    location: 'Mumbai, India',
    startYear: '2013',
    endYear: '2015',
    description: 'Percentage: 62%'
  }
];

export const certifications: Certification[] = [
  {
    id: '1',
    name: 'MS-CIT (Maharashtra State Certificate in IT)',
    issuer: 'MKCL',
    year: '2019'
  }
];

export const socialMediaProjects: SocialMediaProject[] = [
  {
    id: '1',
    brandName: 'Pramm Realty',
    industry: 'Real Estate',
    coverImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'Managing the complete Instagram presence for Pramm Realty, including content creation, engagement strategies, and brand building for a real estate company.',
    results: [
      { metric: 'Content Strategy', value: 'Complete' },
      { metric: 'Brand Presence', value: 'Active' },
      { metric: 'Engagement', value: 'Growing' },
      { metric: 'Reach', value: 'Expanding' }
    ],
    platforms: ['Instagram'],
    testimonial: {
      quote: 'Aayush handles our social media with professionalism and creativity.',
      author: 'Pramm Realty',
      role: 'Client'
    }
  },
  {
    id: '2',
    brandName: 'Cross Angle Interior',
    industry: 'Interior Design',
    coverImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'Digital coordination for Cross Angle Interior, managing project photos, videos, and coordinating with designers for content planning.',
    results: [
      { metric: 'Digital Assets', value: 'Organized' },
      { metric: 'Content Planning', value: 'Structured' },
      { metric: 'Designer Coordination', value: 'Seamless' },
      { metric: 'Project Documentation', value: '100%' }
    ],
    platforms: ['Instagram', 'WhatsApp', 'Website'],
  }
];

export const websiteProjects: WebsiteProject[] = [
  {
    id: '1',
    title: 'Crossangle Interior Website',
    clientName: 'Cross Angle Interior',
    coverImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'A premium interior design studio website featuring a stunning hero section, service showcase, portfolio gallery, client testimonials, and contact functionality. Built with modern web technologies and beautiful animations.',
    features: [
      'Responsive hero section with call-to-action',
      'Services showcase with elegant cards',
      'Portfolio gallery with project highlights',
      '500+ Happy Clients showcase',
      'Contact form integration',
      'Social media integration',
      'Smooth animations and transitions'
    ],
    technologies: ['React', 'Tailwind CSS', 'Framer Motion', 'TypeScript'],
    liveUrl: 'https://id-preview--94d7e310-16f7-4c68-91a1-85a36877ab5e.lovable.app',
    outcome: 'Professional website elevating the brand\'s digital presence'
  }
];

export const templates: Template[] = [
  {
    id: '1',
    title: 'Interior Design Portfolio',
    category: 'web',
    coverImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'A premium website template for interior design studios with portfolio showcase.',
    previewUrl: '#'
  },
  {
    id: '2',
    title: 'Business Documentation Template',
    category: 'presentation',
    coverImage: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'Professional documentation template for invoices, quotations, and reports.',
    previewUrl: '#'
  },
  {
    id: '3',
    title: 'Social Media Content Calendar',
    category: 'social',
    coverImage: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'A comprehensive content planning template for social media management.',
    previewUrl: '#'
  }
];

export const skillCategories: SkillCategory[] = [
  {
    category: 'Administration & Operations',
    skills: [
      { name: 'Office Administration', level: 95 },
      { name: 'Vendor Coordination', level: 90 },
      { name: 'Payroll Management', level: 95 },
      { name: 'Accounts & Billing', level: 90 },
      { name: 'Documentation Systems', level: 95 },
      { name: 'Process Improvement', level: 85 }
    ]
  },
  {
    category: 'Technical Skills',
    skills: [
      { name: 'Web Development', level: 80 },
      { name: 'HTML / CSS / JavaScript', level: 85 },
      { name: 'React & TypeScript', level: 75 },
      { name: 'MS Office Suite', level: 95 },
      { name: 'Database Management', level: 70 },
      { name: 'Digital Tools', level: 90 }
    ]
  },
  {
    category: 'Soft Skills',
    skills: [
      { name: 'Communication', level: 95 },
      { name: 'Team Coordination', level: 90 },
      { name: 'Problem Solving', level: 90 },
      { name: 'Time Management', level: 95 },
      { name: 'Client Relations', level: 90 },
      { name: 'Attention to Detail', level: 95 }
    ]
  }
];

export const tools: Tool[] = [
  { name: 'MS Excel' },
  { name: 'MS Word' },
  { name: 'Tally' },
  { name: 'React' },
  { name: 'VS Code' },
  { name: 'Canva' },
  { name: 'WhatsApp Business' },
  { name: 'Google Workspace' },
  { name: 'Email Marketing' },
  { name: 'Documentation Tools' }
];
