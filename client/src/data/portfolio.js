/**
 * Portfolio display data for React components.
 * Source of truth: existing portfolio (Prabath397.github.io).
 * This data drives the UI rendering — the server-side knowledge base
 * (server/data/*.json) is used separately for AI grounding.
 */

export const profile = {
  name: 'Prabath Udayanga Jayasuriya',
  title: 'Software Engineering Graduate',
  tagline: 'Versatile Technology Learner · Practical Problem Solver',
  location: 'Kandana, Sri Lanka',
  status: 'Open to internships and junior software roles',
  summary:
    'Higher Diploma graduate with Distinction and third-place winner at the Advantis AIDA X AI Hackathon. I build full-stack applications and practical automation tools using Java, Spring Boot, React, MERN, ASP.NET Core, and relational and NoSQL databases.',
  about:
    'I completed the Higher Diploma in Computing and Software Engineering at ICBT Campus, delivered with Cardiff Metropolitan University, with Distinction. This achievement provides a strong foundation for my BSc (Hons) pathway. My focus is on becoming the kind of engineer who can connect knowledge from different modules, understand the problem, structure the solution, and keep improving the implementation after it works.',
  aboutExtra:
    'My administrative and data-entry experience has also shaped how I approach software: accuracy matters, workflows matter, and small reliability improvements can make daily work much easier.',
};

export const strengths = [
  {
    title: 'Product Mindset',
    description: 'I care about clarity, usable interfaces, and software that helps people complete real tasks.',
    icon: 'fas fa-compass-drafting',
  },
  {
    title: 'Strong Foundations',
    description:
      'I am building depth across web, mobile, desktop applications, analytics, UI/UX, databases, SDLC, networking, and core CS concepts.',
    icon: 'fas fa-layer-group',
  },
  {
    title: 'Reliable Collaboration',
    description: 'I bring ownership, communication, and consistency from both academic and workplace experience.',
    icon: 'fas fa-handshake-angle',
  },
];

export const featuredProjects = [
  {
    name: 'AI-Powered Courier Operations Automation',
    category: 'Advantis AIDA X Hackathon · December 2026',
    technologies: ['AI', 'Courier Operations', 'Workflow Automation'],
    description:
      'Collaborated on an AI-powered solution that processes courier pickup requests received through email and initiates dispatch workflows within one minute. The project placed 3rd among 44 teams at the Advantis AIDA X AI Hackathon.',
    github: 'https://github.com/Prabath397/advantis-aida-x-courier-automation',
    featured: true,
  },
  {
    name: 'Cinnamon Export Management System',
    category: 'HD Final Project',
    technologies: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
    description:
      'Collaborated on a B2B cinnamon export platform with buyer, supplier, and admin dashboards, online bidding, QR-based batch verification, sample requests, multi-currency payments, document generation, notifications, and shipment tracking.',
    github: 'https://github.com/Prabath397/Cinnamon-Export-Management-System',
    featured: true,
  },
  {
    name: 'Enterprise Smart Courier System',
    category: 'Logistics Platform',
    technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'React'],
    description:
      'Built a full-stack courier and logistics platform with parcel booking, customer address management, tracking, warehouse operations, driver delivery workflows, reports, and role-based dashboards.',
    github: 'https://github.com/Prabath397/Enterprise-Smart-Courier-System',
  },
  {
    name: 'Nexia AI Chat Assistant',
    category: 'AI Assistant',
    technologies: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Vite', 'Docker'],
    description:
      'Built a full-stack AI chat assistant with MongoDB Atlas, Express.js, React, Node.js, and Vite, including JWT authentication, role-based access, protected routes, chat history, profiles, and an admin dashboard.',
    github: 'https://github.com/Prabath397/Mern-AI-Support-Chatbot',
  },
  {
    name: 'Cozy Comfort SOC System',
    category: 'Supply Chain',
    technologies: ['ASP.NET Core', 'C#', 'SQL Server', 'PHP', 'JavaScript', 'Entity Framework Core'],
    description:
      'Built a service-oriented order and inventory platform with REST APIs, role-based dashboards, stock validation, request escalation, notifications, and production lead-time management.',
    github: 'https://github.com/Prabath397/Cozy-Comfort-SOC-System-ASP.NET-Core',
  },
];

export const keyAchievement = {
  title: '3rd Place - Advantis AIDA X AI Hackathon',
  period: 'December 2026',
  summary:
    'Placed 3rd among 44 teams after progressing from the Top 15 shortlisted teams to the Top 5 grand finalists.',
  details:
    'Collaborated on an AI-powered solution to automate courier pickup request processing and dispatch workflows, and received recognition from the senior leadership of Advantis Group (Hayleys Advantis Limited).',
};

export const achievements = [
  {
    title: 'General Information Technology Examination',
    description: 'Achieved a pass in the GIT Examination.',
    period: '2023',
    icon: 'fas fa-laptop-code',
  },
  {
    title: 'Senior Prefect',
    description: 'Served as a Senior Prefect.',
    period: '2017-2018',
    icon: 'fas fa-user-tie',
  },
  {
    title: 'Mathematics Subject Award',
    description: 'Recognized at the Annual Awards Day for Mathematics.',
    period: '2018 and 2019',
    icon: 'fas fa-award',
  },
];

export const pinnedRepos = [
  {
    name: 'advantis-aida-x-courier-automation',
    description:
      'AI-powered courier pickup and dispatch workflow automation project presented at the Advantis AIDA X Hackathon.',
    language: 'AI / Automation',
    color: '#8b5cf6',
    url: 'https://github.com/Prabath397/advantis-aida-x-courier-automation',
  },
  {
    name: 'Cinnamon-Export-Management-System',
    description: 'B2B cinnamon export platform with buyer, supplier, and admin dashboards, bidding, QR batch checks, sample requests, payments, document generation, notifications, and shipment tracking.',
    language: 'PHP',
    color: '#4f5d95',
    stars: 1,
    url: 'https://github.com/Prabath397/Cinnamon-Export-Management-System',
  },
  {
    name: 'EcoStay-Retreat-Android-App',
    description:
      'Android resort booking app built with Java and SQLite for eco-room bookings, activities, notifications, and admin management.',
    language: 'Java',
    color: '#b07219',
    stars: 1,
    url: 'https://github.com/Prabath397/EcoStay-Retreat-Android-App',
  },
  {
    name: 'Mern-AI-Support-Chatbot',
    description:
      'MERN AI chat assistant with JWT authentication, role-based protected routes, chat history, profiles, secure password hashing, and an admin dashboard.',
    language: 'JavaScript',
    color: '#f1e05a',
    stars: 1,
    url: 'https://github.com/Prabath397/Mern-AI-Support-Chatbot',
  },
  {
    name: 'Enterprise-Smart-Courier-System',
    description:
      'Full-stack courier platform with parcel booking and tracking, warehouse and driver workflows, customer address management, reports, and role-based dashboards.',
    language: 'Java',
    color: '#b07219',
    stars: 1,
    url: 'https://github.com/Prabath397/Enterprise-Smart-Courier-System',
  },
  {
    name: 'Cozy-Comfort-SOC-System-ASP.NET-Core',
    description:
      'Service-oriented order and inventory platform with REST APIs, role-based dashboards, stock validation, request escalation, notifications, and production lead-time management.',
    language: 'C#',
    color: '#178600',
    stars: 1,
    url: 'https://github.com/Prabath397/Cozy-Comfort-SOC-System-ASP.NET-Core',
  },
  {
    name: 'Dockerized-Student-Task-Manager',
    description: 'Student task management web app built with Flask, MySQL, Docker, and Docker Compose.',
    language: 'Python',
    color: '#3572A5',
    stars: 1,
    url: 'https://github.com/Prabath397/Dockerized-Student-Task-Manager',
  },
];

export const experience = [
  {
    title: 'Full Stack Development Intern',
    company: 'Decode Labs (Virtual Internship)',
    period: 'Oct 27 - Nov 27, 2026',
    current: false,
    highlights: [
      'Completed a one-month virtual internship focused on full stack development.',
      'Worked on real-world project tasks and collaborative activities.',
      'Applied structured problem-solving and technical skills across internship projects.',
    ],
  },
  {
    title: 'Administrative Supervisor',
    company: 'Citypak by Advantis Head Office, Colombo 02',
    period: 'Feb 2025 - Present',
    current: true,
    highlights: [
      'Oversee administrative operations with attention to accuracy and workflow consistency.',
      'Coordinate daily office tasks and support smooth internal operations.',
      'Promoted to a permanent role after a successful internship period.',
    ],
  },
  {
    title: 'Data Entry Intern',
    company: 'Citypak by Advantis Head Office, Colombo 02',
    period: 'May 2024 - Jan 2025',
    current: false,
    highlights: [
      'Entered, updated, and maintained company records with high accuracy.',
      'Supported administrative tasks and document processing workflows.',
      'Built practical habits around precision, consistency, and accountability.',
    ],
  },
];

export const education = [
  {
    degree: 'Higher Diploma in Computing and Software Engineering',
    institution: 'ICBT Campus - Cardiff Metropolitan University',
    period: '2024 - 2026',
    notes: 'Completed with Distinction · BSc (Hons) pathway',
    documents: [
      {
        label: 'Higher Diploma Certificate',
        imagePath: '/images/hd-certificate-page-1.png',
      },
      {
        label: 'Higher Diploma Transcript',
        imagePath: '/images/hd-transcript-page-1.png',
      },
    ],
  },
  {
    degree: 'G.C.E. Advanced Level',
    institution: 'De Mazenod College, Kandana',
    period: '2023',
    notes: 'English Medium',
    grades: [
      { subject: 'ICT', grade: 'B' },
      { subject: 'Combined Maths', grade: 'S' },
      { subject: 'Physics', grade: 'S' },
      { subject: 'General English', grade: 'A' },
    ],
  },
  {
    degree: 'Cambridge GCE Ordinary Level',
    institution: 'OKI International School, Kandana',
    period: '2019',
    notes: 'English Medium',
    grades: [
      { subject: 'Mathematics', grade: 'A' },
      { subject: 'Sinhala', grade: 'A' },
      { subject: 'Computer Science', grade: 'B' },
      { subject: 'Physics/Chemistry/Biology', grade: 'B' },
      { subject: 'English Language', grade: 'C' },
    ],
  },
];

export const certifications = [
  {
    title: 'Decode Labs Virtual Internship - Full Stack Development',
    provider: 'Decode Labs Virtual Internship Program',
    description:
      'Completed a one-month virtual internship focused on full stack development, with hands-on project work and collaborative tasks.',
    imagePath: '/images/decode-labs-internship-certificate.png',
    recommendationPath: '/documents/Decode Labs Internship/Letter_of_Recommendation.pdf',
  },
  {
    title: 'Cloud Computing: Understanding Core Concepts',
    provider: 'Certificate of Completion',
    description:
      'Completed learning focused on cloud computing fundamentals, core concepts, and the technology foundations used in modern software and infrastructure.',
    imagePath: '/images/cert-cloud-computing.png',
    documentPath: '/documents/CertificateOfCompletion_Cloud_Computing.pdf',
    linkedinPost:
      'https://www.linkedin.com/posts/prabath-jayasuriya_cloud-computing-understanding-core-concepts-ugcPost-7469000926251511808-M2T0/',
  },
  {
    title: 'Cybersecurity with Cloud Computing',
    provider: 'Certificate of Completion',
    description:
      'Completed learning focused on cybersecurity principles in cloud environments, strengthening awareness of secure cloud-based systems and infrastructure.',
    imagePath: '/images/cert-cybersecurity.png',
    documentPath: '/documents/CertificateOfCompletion_Cybersecurity.pdf',
    linkedinPost:
      'https://www.linkedin.com/posts/prabath-jayasuriya_cybersecurity-with-cloud-computing-ugcPost-7470389789297381377-Amqj/',
  },
];

export const skills = [
  {
    title: 'Programming Languages',
    icon: 'fas fa-code',
    items: ['Java', 'JavaScript', 'C#', 'Python', 'PHP', 'C++', 'SQL', 'R'],
  },
  {
    title: 'Frontend',
    icon: 'fas fa-window-restore',
    items: ['React', 'Vite', 'HTML', 'CSS', 'Bootstrap'],
  },
  {
    title: 'Backend and APIs',
    icon: 'fas fa-server',
    items: ['Spring Boot', 'Node.js', 'Express.js', 'ASP.NET Core', 'REST APIs'],
  },
  {
    title: 'Databases and ORM',
    icon: 'fas fa-database',
    items: ['PostgreSQL', 'MongoDB', 'MySQL', 'SQL Server', 'SQLite', 'JPA/Hibernate', 'Entity Framework Core'],
  },
  {
    title: 'DevOps and Tools',
    icon: 'fas fa-screwdriver-wrench',
    items: ['Git', 'GitHub', 'Docker', 'Docker Compose', 'Postman', 'Swagger/OpenAPI', 'VS Code', 'Visual Studio'],
  },
  {
    title: 'Software Concepts',
    icon: 'fas fa-diagram-project',
    items: ['OOP', 'Data Structures', 'JWT Authentication', 'Role-Based Access Control (RBAC)', 'RESTful API Design', 'SDLC'],
  },
];

export const contact = {
  email: 'prabathjayasuriya2003@gmail.com',
  phone: '+94773013042',
  phoneDisplay: '077 301 3042',
  whatsapp: 'https://wa.me/94773013042',
  linkedin: 'https://www.linkedin.com/in/prabath-jayasuriya',
  github: 'https://github.com/Prabath397',
  portfolio: 'https://Prabath397.github.io',
  cvPath: '/documents/MyNewCV.pdf',
};

export const sectionIds = ['about', 'work', 'achievements', 'experience', 'education', 'certifications', 'skills', 'contact'];

export const heroMetrics = [
  {
    label: 'HD with Distinction',
    description: 'Computing and Software Engineering · Cardiff Metropolitan University',
  },
  { label: 'Wide skill set', description: 'Development, design, data, systems, and delivery' },
  { label: 'Sri Lanka', description: 'Based in Kandana' },
];
