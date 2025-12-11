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
  tagline: 'Digital Marketing Expert & Web Developer',
  roles: ['Social Media Manager', 'Web Developer', 'Content Creator', 'Brand Strategist'],
  heroIntroduction: 'Transforming brands through strategic digital marketing and cutting-edge web solutions. I help businesses grow their online presence and connect with their audience.',
  biography: `I'm Aayush Sharma, a passionate digital marketing professional and web developer with a keen eye for design and a deep understanding of what makes brands succeed online. With years of experience managing social media for diverse businesses and building stunning websites, I bring a unique blend of creativity and technical expertise to every project.

My approach combines data-driven strategies with creative storytelling to deliver results that matter. Whether it's growing your social media following, building a conversion-focused website, or creating engaging content, I'm committed to helping your brand stand out in the digital landscape.

I believe in continuous learning and staying ahead of industry trends to provide innovative solutions for my clients. My goal is to not just meet expectations, but exceed them.`,
  location: 'India',
  email: 'aayushsharma@email.com',
  phone: '+91 98765 43210',
  availability: 'Available for freelance projects',
  socialLinks: {
    instagram: 'https://instagram.com/aayushsharma',
    linkedin: 'https://linkedin.com/in/aayushsharma',
    twitter: 'https://twitter.com/aayushsharma',
    github: 'https://github.com/aayushsharma',
    youtube: 'https://youtube.com/@aayushsharma'
  },
  portraitImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.0.3&q=80&w=800'
};

export const workExperience: WorkExperience[] = [
  {
    id: '1',
    title: 'Senior Social Media Manager',
    company: 'Digital Growth Agency',
    location: 'Remote',
    startDate: '2022',
    endDate: 'Present',
    description: 'Leading social media strategies for multiple high-profile clients across various industries.',
    achievements: [
      'Increased client engagement rates by 150% on average',
      'Managed social media budgets exceeding ₹50 lakhs annually',
      'Built and led a team of 5 content creators',
      'Developed viral campaigns reaching 10M+ impressions'
    ]
  },
  {
    id: '2',
    title: 'Freelance Web Developer',
    company: 'Self-Employed',
    location: 'India',
    startDate: '2020',
    endDate: 'Present',
    description: 'Creating custom websites and web applications for businesses of all sizes.',
    achievements: [
      'Delivered 50+ successful web projects',
      'Maintained 100% client satisfaction rate',
      'Specialized in React, Next.js, and modern web technologies',
      'Built e-commerce platforms generating ₹1Cr+ in sales'
    ]
  },
  {
    id: '3',
    title: 'Digital Marketing Specialist',
    company: 'TechStart Solutions',
    location: 'Bangalore, India',
    startDate: '2019',
    endDate: '2022',
    description: 'Managed comprehensive digital marketing campaigns for B2B and B2C clients.',
    achievements: [
      'Grew company social media following from 5K to 100K',
      'Implemented SEO strategies improving organic traffic by 200%',
      'Created content strategy framework adopted company-wide',
      'Managed Google Ads with 300% ROI'
    ]
  },
  {
    id: '4',
    title: 'Marketing Intern',
    company: 'Creative Media House',
    location: 'Delhi, India',
    startDate: '2018',
    endDate: '2019',
    description: 'Assisted in content creation and social media management for startup clients.',
    achievements: [
      'Created 200+ social media posts',
      'Assisted in launching 10 brand campaigns',
      'Learned industry-standard tools and workflows'
    ]
  }
];

export const education: Education[] = [
  {
    id: '1',
    degree: 'Bachelor of Business Administration (BBA)',
    institution: 'Delhi University',
    location: 'Delhi, India',
    startYear: '2015',
    endYear: '2018',
    description: 'Specialized in Marketing and Business Strategy'
  },
  {
    id: '2',
    degree: 'Digital Marketing Certification',
    institution: 'Google Digital Garage',
    location: 'Online',
    startYear: '2019',
    endYear: '2019',
    description: 'Fundamentals of Digital Marketing'
  },
  {
    id: '3',
    degree: 'Full Stack Web Development',
    institution: 'Coursera / Meta',
    location: 'Online',
    startYear: '2020',
    endYear: '2020',
    description: 'Professional Certificate in Front-End Development'
  }
];

export const certifications: Certification[] = [
  {
    id: '1',
    name: 'Google Analytics Certified',
    issuer: 'Google',
    year: '2023'
  },
  {
    id: '2',
    name: 'Meta Blueprint Certified',
    issuer: 'Meta',
    year: '2023'
  },
  {
    id: '3',
    name: 'HubSpot Content Marketing',
    issuer: 'HubSpot Academy',
    year: '2022'
  },
  {
    id: '4',
    name: 'AWS Cloud Practitioner',
    issuer: 'Amazon Web Services',
    year: '2022'
  }
];

export const socialMediaProjects: SocialMediaProject[] = [
  {
    id: '1',
    brandName: 'FitLife Wellness',
    industry: 'Health & Fitness',
    coverImage: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'Complete social media transformation for a fitness brand, including content strategy, influencer partnerships, and community building.',
    results: [
      { metric: 'Followers Growth', value: '+250%' },
      { metric: 'Engagement Rate', value: '8.5%' },
      { metric: 'Monthly Reach', value: '2M+' },
      { metric: 'Lead Generation', value: '500+/month' }
    ],
    platforms: ['Instagram', 'Facebook', 'YouTube'],
    testimonial: {
      quote: 'Aayush transformed our social presence completely. Our brand awareness has never been stronger!',
      author: 'Rahul Mehta',
      role: 'Founder, FitLife Wellness'
    }
  },
  {
    id: '2',
    brandName: 'Urban Eats Restaurant',
    industry: 'Food & Beverage',
    coverImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'Built a mouth-watering social media presence that drove foot traffic and online orders.',
    results: [
      { metric: 'Instagram Followers', value: '50K+' },
      { metric: 'Online Orders', value: '+180%' },
      { metric: 'User-Generated Content', value: '1000+ posts' },
      { metric: 'Average Post Reach', value: '100K' }
    ],
    platforms: ['Instagram', 'Facebook', 'Zomato'],
    testimonial: {
      quote: 'Our tables are always full thanks to the amazing social media work!',
      author: 'Priya Singh',
      role: 'Owner, Urban Eats'
    }
  },
  {
    id: '3',
    brandName: 'TechGadgets Store',
    industry: 'E-commerce',
    coverImage: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'Strategic social commerce implementation driving direct sales through social platforms.',
    results: [
      { metric: 'Social Sales', value: '₹50L+' },
      { metric: 'ROAS', value: '5.2x' },
      { metric: 'Click-Through Rate', value: '4.8%' },
      { metric: 'Customer Acquisition Cost', value: '-40%' }
    ],
    platforms: ['Instagram', 'Facebook', 'Twitter'],
    testimonial: {
      quote: 'The ROI on social has exceeded all our expectations.',
      author: 'Amit Kumar',
      role: 'CEO, TechGadgets'
    }
  }
];

export const websiteProjects: WebsiteProject[] = [
  {
    id: '1',
    title: 'E-Commerce Fashion Store',
    clientName: 'StyleHub India',
    coverImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'A full-featured e-commerce platform with inventory management, payment integration, and customer analytics.',
    features: ['Product catalog', 'Shopping cart', 'Payment gateway', 'Order tracking', 'Admin dashboard'],
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'AWS'],
    liveUrl: '#',
    outcome: 'Generated ₹1 Crore+ in first year sales'
  },
  {
    id: '2',
    title: 'Restaurant Booking System',
    clientName: 'Spice Garden Restaurant',
    coverImage: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'Online reservation system with table management, menu display, and customer reviews.',
    features: ['Online booking', 'Table management', 'Digital menu', 'Review system', 'Email notifications'],
    technologies: ['Next.js', 'PostgreSQL', 'Tailwind CSS', 'Vercel'],
    liveUrl: '#',
    outcome: 'Reduced phone bookings by 60%, improved efficiency'
  },
  {
    id: '3',
    title: 'Real Estate Listing Platform',
    clientName: 'HomeFind Properties',
    coverImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'Property listing website with advanced search, virtual tours, and agent management.',
    features: ['Property search', 'Virtual tours', 'Agent profiles', 'Lead capture', 'Analytics dashboard'],
    technologies: ['React', 'Firebase', 'Google Maps API', 'Cloudinary'],
    liveUrl: '#',
    outcome: '500+ properties listed, 200+ leads per month'
  },
  {
    id: '4',
    title: 'Fitness Studio Website',
    clientName: 'PowerFit Gym',
    coverImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'Modern gym website with class scheduling, membership management, and trainer profiles.',
    features: ['Class booking', 'Membership plans', 'Trainer profiles', 'Progress tracking', 'Payment integration'],
    technologies: ['Vue.js', 'Supabase', 'Tailwind CSS', 'Razorpay'],
    liveUrl: '#',
    outcome: 'Increased memberships by 40% in 3 months'
  }
];

export const templates: Template[] = [
  {
    id: '1',
    title: 'Social Media Content Calendar',
    category: 'social',
    coverImage: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'A comprehensive 30-day content calendar template for Instagram and Facebook.',
    previewUrl: '#'
  },
  {
    id: '2',
    title: 'Business Pitch Deck',
    category: 'presentation',
    coverImage: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'Professional pitch deck template for startups and businesses seeking investment.',
    previewUrl: '#'
  },
  {
    id: '3',
    title: 'Instagram Story Templates',
    category: 'canva',
    coverImage: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'Set of 20 engaging Instagram story templates for brands.',
    previewUrl: '#'
  },
  {
    id: '4',
    title: 'Landing Page Template',
    category: 'web',
    coverImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'High-converting landing page template for lead generation.',
    previewUrl: '#'
  },
  {
    id: '5',
    title: 'Brand Guidelines Template',
    category: 'canva',
    coverImage: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'Complete brand identity guidelines template.',
    previewUrl: '#'
  },
  {
    id: '6',
    title: 'Email Newsletter Template',
    category: 'web',
    coverImage: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
    description: 'Responsive email newsletter template for marketing campaigns.',
    previewUrl: '#'
  }
];

export const skillCategories: SkillCategory[] = [
  {
    category: 'Technical Skills',
    skills: [
      { name: 'React / Next.js', level: 90 },
      { name: 'HTML / CSS / JavaScript', level: 95 },
      { name: 'Node.js', level: 80 },
      { name: 'TypeScript', level: 85 },
      { name: 'Tailwind CSS', level: 95 },
      { name: 'Database (SQL/NoSQL)', level: 75 }
    ]
  },
  {
    category: 'Creative Skills',
    skills: [
      { name: 'UI/UX Design', level: 85 },
      { name: 'Graphic Design', level: 80 },
      { name: 'Video Editing', level: 75 },
      { name: 'Content Writing', level: 90 },
      { name: 'Photography', level: 70 },
      { name: 'Branding', level: 85 }
    ]
  },
  {
    category: 'Soft Skills',
    skills: [
      { name: 'Communication', level: 95 },
      { name: 'Project Management', level: 90 },
      { name: 'Team Leadership', level: 85 },
      { name: 'Problem Solving', level: 90 },
      { name: 'Time Management', level: 85 },
      { name: 'Client Relations', level: 95 }
    ]
  }
];

export const tools: Tool[] = [
  { name: 'Figma' },
  { name: 'Adobe Creative Suite' },
  { name: 'Canva' },
  { name: 'VS Code' },
  { name: 'Git / GitHub' },
  { name: 'Google Analytics' },
  { name: 'Meta Business Suite' },
  { name: 'Hootsuite' },
  { name: 'Notion' },
  { name: 'Slack' },
  { name: 'Trello' },
  { name: 'Mailchimp' }
];
