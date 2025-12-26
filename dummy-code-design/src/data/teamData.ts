export interface TeamMember {
  id: string;
  name: string;
  role: string;
  shortBio: string;
  image: string;
  fullBio: string;
  experience: string;
  expertise: string[];
  education: string;
  projects: {
    name: string;
    description: string;
    technologies: string[];
  }[];
  contact: {
    email: string;
    linkedin?: string;
    github?: string;
  };
}

export const teamMembers: TeamMember[] = [
  {
    id: 'alex-rivera',
    name: 'Alex Rivera',
    role: 'Solution Architect',
    shortBio: '12+ years designing scalable systems for startups and enterprises. Specialized in cloud architecture and microservices.',
    image: 'https://images.unsplash.com/photo-1737575655055-e3967cbefd03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkZXZlbG9wZXIlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjY2ODc4OTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    fullBio: 'Alex is a seasoned Solution Architect with over 12 years of experience in designing and implementing complex software systems. Having worked with both Fortune 500 companies and fast-growing startups, Alex brings a unique perspective that balances enterprise-grade reliability with startup agility. Their passion lies in translating business requirements into elegant technical solutions that scale.',
    experience: '12+ years',
    expertise: [
      'System Architecture & Design',
      'Cloud Infrastructure (AWS, Azure, GCP)',
      'Microservices & API Design',
      'Database Design & Optimization',
      'DevOps & CI/CD',
      'Security Best Practices',
      'Technical Leadership',
      'Stakeholder Communication'
    ],
    education: 'M.S. Computer Science, Stanford University',
    projects: [
      {
        name: 'HealthTech Platform',
        description: 'Architected a HIPAA-compliant telehealth platform serving 50,000+ patients, reducing consultation time by 60%',
        technologies: ['React', 'Node.js', 'PostgreSQL', 'AWS', 'WebRTC']
      },
      {
        name: 'E-commerce Marketplace',
        description: 'Designed scalable microservices architecture handling 1M+ daily transactions with 99.99% uptime',
        technologies: ['Next.js', 'Python', 'MongoDB', 'Redis', 'Docker', 'Kubernetes']
      },
      {
        name: 'FinTech Payment Gateway',
        description: 'Built secure payment processing system with PCI DSS compliance, processing $10M+ monthly',
        technologies: ['TypeScript', 'Go', 'PostgreSQL', 'Stripe API', 'AWS Lambda']
      }
    ],
    contact: {
      email: 'alex.rivera@1stopsoftwaresolution.com',
      linkedin: 'https://linkedin.com/in/alexrivera',
      github: 'https://github.com/alexrivera'
    }
  },
  {
    id: 'sarah-chen',
    name: 'Sarah Chen',
    role: 'Senior Full-Stack Developer',
    shortBio: '8+ years building modern web applications. Expert in React, Node.js, and cloud-native development.',
    image: 'https://images.unsplash.com/photo-1660810731526-0720827cbd38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGVuZ2luZWVyJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2NjcxNTA0OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    fullBio: 'Sarah is a passionate full-stack developer who loves crafting beautiful, performant user experiences. With 8 years of experience, she has mastered the art of building end-to-end solutions that users love. Sarah is known for her attention to detail, clean code practices, and ability to quickly adapt to new technologies. She thrives in fast-paced environments and enjoys mentoring junior developers.',
    experience: '8+ years',
    expertise: [
      'React & Next.js',
      'TypeScript & JavaScript',
      'Node.js & Express',
      'RESTful & GraphQL APIs',
      'PostgreSQL & MongoDB',
      'Responsive UI/UX',
      'Testing (Jest, Cypress)',
      'Performance Optimization'
    ],
    education: 'B.S. Software Engineering, UC Berkeley',
    projects: [
      {
        name: 'SaaS Analytics Dashboard',
        description: 'Developed real-time analytics platform with interactive visualizations, serving 10,000+ businesses',
        technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Chart.js']
      },
      {
        name: 'Social Media Management Tool',
        description: 'Built cross-platform scheduling and analytics tool with 50,000+ monthly active users',
        technologies: ['Next.js', 'Express', 'MongoDB', 'AWS S3', 'Social Media APIs']
      },
      {
        name: 'Internal HR Portal',
        description: 'Created comprehensive employee management system reducing HR processing time by 70%',
        technologies: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'Azure']
      }
    ],
    contact: {
      email: 'sarah.chen@1stopsoftwaresolution.com',
      linkedin: 'https://linkedin.com/in/sarahchen',
      github: 'https://github.com/sarahchen'
    }
  },
  {
    id: 'marcus-johnson',
    name: 'Marcus Johnson',
    role: 'Full-Stack Developer',
    shortBio: '6+ years specializing in backend systems and API development. Strong focus on code quality and testing.',
    image: 'https://images.unsplash.com/photo-1581093805071-a04e696db334?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwcHJvZmVzc2lvbmFsJTIwYnVzaW5lc3N8ZW58MXx8fHwxNzY2NzI2NTQ4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    fullBio: 'Marcus is a detail-oriented full-stack developer with a strong backend focus. Over his 6-year career, he has become an expert in building robust, scalable APIs and designing efficient database schemas. Marcus is passionate about code quality, automated testing, and developer experience. He believes that well-architected backend systems are the foundation of great products.',
    experience: '6+ years',
    expertise: [
      'Python & Django/FastAPI',
      'Node.js & NestJS',
      'Go for High-Performance Systems',
      'Database Design & Optimization',
      'API Development (REST, GraphQL)',
      'Unit & Integration Testing',
      'Docker & Kubernetes',
      'Message Queues (RabbitMQ, Kafka)'
    ],
    education: 'B.S. Computer Science, MIT',
    projects: [
      {
        name: 'Real-time Collaboration Platform',
        description: 'Built WebSocket-based collaboration system supporting 100,000+ concurrent users',
        technologies: ['Node.js', 'Socket.io', 'Redis', 'PostgreSQL', 'Docker']
      },
      {
        name: 'E-commerce Order Management',
        description: 'Developed microservices-based order processing system handling 50,000+ orders daily',
        technologies: ['Python', 'FastAPI', 'PostgreSQL', 'RabbitMQ', 'Kubernetes']
      },
      {
        name: 'API Gateway Platform',
        description: 'Created centralized API gateway with rate limiting, caching, and analytics',
        technologies: ['Go', 'Redis', 'MongoDB', 'Docker', 'AWS']
      }
    ],
    contact: {
      email: 'marcus.johnson@1stopsoftwaresolution.com',
      linkedin: 'https://linkedin.com/in/marcusjohnson',
      github: 'https://github.com/marcusjohnson'
    }
  }
];
