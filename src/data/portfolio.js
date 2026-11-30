/**
 * Single source of truth for all portfolio content.
 * Every fact, metric, project, and credential is sourced directly from
 * Sandaru Wagachchi's CV and verified GitHub repositories.
 */
export const PORTFOLIO_DATA = {
  profile: {
    name: 'Sandaru Wagachchi',
    roleTitle: 'Software Engineer | Java · Spring Boot · Next.js · React Native',
    role: 'Full-stack Software Engineer',
    primaryStack: ['Java', 'Spring Boot', 'Next.js', 'TypeScript', 'React Native', 'PostgreSQL', 'AWS'],
    valueStatement:
      'I build production SaaS platforms, secure REST APIs, and cross-platform mobile apps from database design to AWS deployment.',
    location: 'Matara, Sri Lanka',
    availability: 'Open to work: Associate Software Engineer',
    email: 'wagachchisandaru@gmail.com',
    phone: '+94 77 204 0312',
    github: 'https://github.com/sandaruwagachchi',
    linkedin: 'https://www.linkedin.com/in/sandaru-wagachchi/',
    cvPath: '/Sandaru_Wagachchi_CV.pdf',
  },

  navLinks: [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'github', label: 'GitHub' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],

  about: {
    eyebrow: 'About',
    title: 'Full-stack engineering grounded in production delivery',
    paragraphs: [
      'Software engineer with 6 months of industry experience building and shipping production systems at ViralGaraj. I independently delivered two live platforms—a multi-app salon SaaS on AWS and an online auction marketplace—and contributed to two team-built client systems.',
      'I work across the full stack with Java/Spring Boot, Next.js/TypeScript, React Native, and Laravel, handling everything from relational database design and OAuth 2.0/OIDC security to Docker containerisation and CI/CD pipelines. Seeking an Associate Software Engineer role to grow within a strong engineering team.',
    ],
    stats: [
      { numericValue: 6, suffix: ' mo', label: 'Industry experience at ViralGaraj' },
      { numericValue: 4, suffix: '', label: 'Production systems shipped' },
      { numericValue: 2, suffix: '', label: 'Live platforms built solo' },
      { numericValue: 3.6, decimals: 1, suffix: ' GPA', label: 'National Diploma in SE (NIBM)' },
    ],
  },

  skills: {
    eyebrow: 'Technical Skills',
    title: 'Stack & engineering practices',
    subtitle:
      'Grouped by area. Every technology is backed by shipped systems; highlighted ones run in production today.',
    categories: [
      {
        name: 'Backend',
        items: [
          'Java',
          'Spring Boot (Spring Security, Data JPA)',
          'Laravel',
          'PHP',
          'Python',
          'FastAPI',
          'C#',
          'RESTful APIs',
          'JWT',
          'Keycloak (OAuth 2.0 / OIDC)',
          'SQL',
          'PostgreSQL',
          'MySQL / MariaDB',
          'Oracle',
          'Flyway',
          'Supabase',
        ],
        core: ['Java', 'Spring Boot (Spring Security, Data JPA)', 'PostgreSQL', 'Keycloak (OAuth 2.0 / OIDC)', 'Laravel'],
      },
      {
        name: 'Frontend',
        items: [
          'TypeScript',
          'JavaScript',
          'Next.js',
          'React.js',
          'Tailwind CSS',
          'NextAuth.js',
          'HTML5',
          'CSS3',
        ],
        core: ['TypeScript', 'Next.js', 'React.js'],
      },
      {
        name: 'Mobile',
        items: [
          'React Native (Expo, CLI)',
          'Flutter',
          'Dart',
          'Android (Kotlin)',
          'Kotlin',
          'Firebase',
        ],
        core: ['React Native (Expo, CLI)'],
      },
      {
        name: 'Cloud / DevOps',
        items: [
          'AWS',
          'Docker',
          'Docker Compose',
          'GitHub Actions (CI)',
          'MinIO (S3)',
          'cPanel',
          'Netlify',
        ],
        core: ['AWS', 'Docker', 'GitHub Actions (CI)'],
      },
      {
        name: 'Tools & Practices',
        items: [
          'Git',
          'Jira',
          'Confluence',
          'Postman',
          'Android Studio',
          'VS Code',
          'Power BI',
          'Agile / Scrum',
          'RBAC',
          'Multi-tenancy',
          'Unit Testing',
        ],
        core: ['Git', 'Agile / Scrum'],
      },
    ],
  },

  experience: {
    eyebrow: 'Experience',
    title: 'Industry experience',
    items: [
      {
        role: 'Software Engineer Intern',
        company: 'ViralGaraj',
        location: 'Kadawatha, Sri Lanka',
        period: 'Mar 2026 – Sep 2026',
        summary:
          'Full-stack development of SaaS products and client systems in an Agile team using Jira, Confluence, and GitHub pull requests.',
        highlights: [
          'Independently architected and shipped BeautlyAI (multi-app salon SaaS on AWS) and AntiqueLion (live antiques auction marketplace).',
          'Contributed to LearnIQ (multi-tenant corporate training LMS) and Bedeck International (engineering product catalogue).',
          'Implemented authentication and role-based access control (Keycloak OAuth 2.0/OIDC, JWT, TOTP 2FA) across web, mobile, and API layers.',
          'Containerised services with Docker Compose and automated testing & deployments via GitHub Actions CI and cPanel.',
        ],
      },
    ],
  },

  featuredProjects: [
    {
      id: 'beautlyai',
      title: 'BeautlyAI',
      subtitle: 'Salon Booking & Management SaaS',
      role: 'Built solo',
      liveUrl: 'https://beautlyai.viralgaraj.com',
      summary:
        'Multi-application SaaS platform connecting salon owners and customers with AI-assisted booking and management.',
      techStack: [
        'Java 21',
        'Spring Boot',
        'Next.js',
        'React Native (Expo)',
        'Python (FastAPI)',
        'PostgreSQL',
        'Keycloak',
        'Docker',
        'AWS',
      ],
      achievements: [
        'Architected and built the full platform: customer and salon-owner mobile apps, a Next.js admin dashboard, a Spring Boot REST API, and a FastAPI AI service.',
        'Implemented authentication and role-based access across every app with Keycloak (OAuth 2.0 / OIDC).',
        'Containerised the stack with Docker Compose for one-command local setup and deployed it to AWS.',
      ],
    },
    {
      id: 'antiquelion',
      title: 'AntiqueLion',
      subtitle: 'Antiques Classifieds & Auction Marketplace',
      role: 'Built solo',
      liveUrl: 'https://antiquelion.com',
      summary:
        'Live online antiques classifieds and real-time auction marketplace built for collectors and sellers.',
      techStack: [
        'PHP 8',
        'Osclass',
        'MySQL / MariaDB',
        'JavaScript',
        'GitHub Actions',
        'cPanel',
      ],
      achievements: [
        'Developed a custom bidding plugin and responsive theme for a live auction marketplace.',
        'Integrated the PayHere payment gateway, TOTP two-factor admin sign-in, and Web Push notifications.',
        'Introduced unit tests and a GitHub Actions CI pipeline across PHP 8.1–8.3, with Git-based cPanel deployment.',
      ],
    },
    {
      id: 'learniq',
      title: 'LearnIQ',
      subtitle: 'Multi-Tenant Corporate Training LMS',
      role: 'Contributed (team)',
      liveUrl: 'https://spaizetrans.com',
      summary:
        'Production multi-tenant learning management system enabling enterprises to manage isolated company training and shared course catalogues.',
      techStack: [
        'Spring Boot',
        'Spring Security',
        'PostgreSQL',
        'Flyway',
        'JWT',
        'Next.js 14',
        'TypeScript',
        'Tailwind CSS',
        'MinIO',
        'Docker',
      ],
      achievements: [
        'Developed features for a multi-tenant platform with tenant-isolated company data, a shared course catalogue, and Admin / HR / Employee roles.',
        'Contributed to the Next.js frontend and to course video storage on S3-compatible MinIO; system is live for a client.',
      ],
    },
    {
      id: 'bedeck',
      title: 'Bedeck International',
      subtitle: 'Engineering Product Catalogue',
      role: 'Contributed (team)',
      liveUrl: 'https://bedeckinternational.lk',
      summary:
        'Corporate engineering product catalogue with an administrative CMS and automated WEBP media pipeline.',
      techStack: [
        'Laravel 12',
        'PHP',
        'MySQL',
        'Blade',
        'JavaScript',
        'cPanel',
      ],
      achievements: [
        'Built the admin panel for products, categories, enquiries, and site settings, and migrated 92 products across 11 categories.',
        'Implemented an image pipeline that converts uploads to optimised WEBP; released through staging to production.',
      ],
    },
  ],

  otherProjects: [
    {
      title: 'SmartParky',
      date: 'Nov 2025',
      summary:
        'Built Driver and Owner apps showing live parking availability within 100 m, with map navigation, owner KYC, and QR-code payments.',
      tech: ['Flutter', 'Firebase', 'Google Maps API'],
      githubUrl: 'https://github.com/sandaruwagachchi/smartparky_app',
    },
    {
      title: 'Highway Bus Tracking App',
      date: 'Dec 2024',
      summary:
        'Co-developed passenger and driver apps with real-time bus tracking, seat booking, and live route navigation.',
      tech: ['React Native', 'Firebase', 'Google Maps APIs'],
      githubUrl: 'https://github.com/Thenula09/PassengerApp',
    },
    {
      title: 'SW-Music',
      date: '2024',
      summary:
        'Cross-platform mobile music streaming application built with React Native CLI and Supabase.',
      tech: ['React Native', 'Supabase'],
      githubUrl: 'https://github.com/sandaruwagachchi/sw-music.lk',
    },
    {
      title: 'Rayspire Solar',
      date: '2024',
      summary:
        'Native Android mobile application for solar energy solutions built with Kotlin and Firebase.',
      tech: ['Kotlin', 'Firebase'],
      githubUrl: 'https://github.com/sandaruwagachchi/rayspire_solor_mobile_app',
    },
    {
      title: 'iPhone 15 Pro Website',
      date: '2024',
      summary:
        'Interactive 3D product showcase featuring smooth scroll animations and WebGL device rendering.',
      tech: ['React.js', 'Three.js', 'GSAP'],
      githubUrl: 'https://github.com/sandaruwagachchi/apple-clone',
    },
    {
      title: 'SandaVortex',
      date: '2024',
      summary:
        'Interactive gaming web experience with GSAP motion choreography and Tailwind CSS.',
      tech: ['React.js', 'GSAP', 'Tailwind CSS'],
      githubUrl: 'https://github.com/sandaruwagachchi/sandavortex-gaming-website',
    },
  ],

  githubHighlights: [
    {
      name: 'smartparky_app',
      description:
        'Real-time smart parking mobile platform (Driver & Owner apps) with 100 m proximity discovery and QR payments.',
      language: 'Dart / Flutter',
      url: 'https://github.com/sandaruwagachchi/smartparky_app',
    },
    {
      name: 'sw-music.lk',
      description:
        'Mobile audio streaming application built with React Native CLI and Supabase.',
      language: 'JavaScript / React Native',
      url: 'https://github.com/sandaruwagachchi/sw-music.lk',
    },
    {
      name: 'rayspire_solor_mobile_app',
      description:
        'Native Android application written in Kotlin with Firebase integration.',
      language: 'Kotlin',
      url: 'https://github.com/sandaruwagachchi/rayspire_solor_mobile_app',
    },
    {
      name: 'sandavortex-gaming-website',
      description:
        'Modern gaming showcase web app built with React, GSAP animations, and Tailwind CSS.',
      language: 'JavaScript / React',
      url: 'https://github.com/sandaruwagachchi/sandavortex-gaming-website',
    },
  ],

  education: [
    {
      degree: 'Higher National Diploma in Software Engineering',
      institution: 'National Institute of Business Management (NIBM), Sri Lanka',
      period: '2024 – Present',
      highlight: 'In Progress',
    },
    {
      degree: 'National Diploma in Software Engineering',
      institution: 'National Institute of Business Management (NIBM), Sri Lanka',
      period: '2023 – 2024',
      highlight: 'GPA 3.6',
    },
  ],

  certifications: [
    {
      title: 'Front End Web Development',
      issuer: 'University of Moratuwa',
      date: 'Aug 2024',
      verifyUrl: 'https://www.linkedin.com/in/sandaru-wagachchi/details/certifications/',
    },
    {
      title: 'Web Design for Beginners',
      issuer: 'University of Moratuwa',
      date: 'Aug 2024',
      verifyUrl: 'https://www.linkedin.com/in/sandaru-wagachchi/details/certifications/',
    },
    {
      title: 'Python for Beginners',
      issuer: 'University of Moratuwa',
      date: 'Aug 2024',
      verifyUrl: 'https://www.linkedin.com/in/sandaru-wagachchi/details/certifications/',
    },
    {
      title: 'CSS (Basic)',
      issuer: 'HackerRank',
      date: 'Nov 2024',
      verifyUrl: 'https://www.linkedin.com/in/sandaru-wagachchi/details/certifications/',
    },
    {
      title: 'API Fundamentals Student Expert',
      issuer: 'Postman',
      date: 'Jan 2025',
      verifyUrl: 'https://www.linkedin.com/in/sandaru-wagachchi/details/certifications/',
    },
    {
      title: 'Introduction to UI/UX Design',
      issuer: 'Alison',
      date: 'Nov 2025',
      verifyUrl: 'https://www.linkedin.com/in/sandaru-wagachchi/details/certifications/',
    },
  ],
};
