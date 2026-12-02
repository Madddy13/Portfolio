import profilePhoto from '../media/431-260243120038-PGCP-AC-Feb2026Batch.jpeg';
import resumePdf from '../media/resume selfmade 1.pdf';

// ============================================================================
// EDIT THIS FILE TO UPDATE YOUR PORTFOLIO CONTENT
// Every text, link, project, skill, and education item comes from here.
// ============================================================================

export const portfolioData = {
  // 1. PERSONAL INFO & HERO
  personal: {
    brandShort: 'M>',
    name: 'Madhav Saxena',
    role: 'Software Developer',
    availability: 'OPEN TO SOFTWARE DEVELOPMENT OPPORTUNITIES',
    tagline: 'Java · Spring Boot · Microservices · React.js · MySQL',
    location: 'Pune, India',
    summary:
      'I build backend and full-stack applications — designing Spring Boot REST APIs and microservices, modelling MySQL databases, and shipping clean React interfaces on top of them.',
    // Optional: put a photo in public/profile.jpg and set photoUrl: '/profile.jpg'
    photoUrl: profilePhoto,
  },

  // 2. CONTACT & SOCIAL LINKS (Update LinkedIn, GitHub, and Resume links)
  contact: {
    email: 'saxenamadhav2004@gmail.com',
    phone: '6307527450',
    linkedin: 'https://www.linkedin.com/in/madhavsaxena1304/',
    github: 'https://github.com/Madddy13',
    // Optional: put your PDF in public/Madhav_Saxena_Resume.pdf and set '/Madhav_Saxena_Resume.pdf'
    resumeUrl: resumePdf,
  },

  // 3. PROJECTS
  projects: [
    {
      id: 'freelance-platform',
      badge: 'FULL-STACK · MICROSERVICES',
      title: 'Freelancing Collaboration Platform',
      subtitle: 'Project Marketplace & Team Workspace',
      description:
        'A full-stack platform where clients post projects and freelancers apply, collaborate, share files, manage tasks, and track progress behind role-based JWT authentication.',
      highlights: [
        'Implemented JWT authentication and role-based access control for Admin, Client, and Freelancer users.',
        'Developed REST APIs using Spring Boot for user, project, application, and collaboration management.',
        'Built team collaboration, task management, file sharing, and progress tracking features.',
        'Structured services using Microservices, API Gateway, and Eureka Service Discovery for service management.',
      ],
      techStack: ['Java', 'Spring Boot', 'React.js', 'MySQL', 'JWT', 'Microservices', 'API Gateway', 'Eureka'],
      // Preview card details shown on the left side of the project card
      preview: {
        header: 'Platform Architecture',
        nodes: [
          { label: 'React.js Client', tag: 'Frontend' },
          { label: 'API Gateway + JWT', tag: 'Auth & Routing' },
          { label: 'Eureka Discovery', tag: 'Service Registry' },
          { label: 'Spring Boot Services + MySQL', tag: 'REST APIs & Data' },
        ],
      },
      repoUrl: '',
      liveUrl: '',
    },
    {
      id: 'incident-portal',
      badge: 'ENTERPRISE WEB APP',
      title: 'Incident Management Portal',
      subtitle: 'Role-Based Issue Tracking & Resolution System',
      description:
        'A web-based portal to report, assign, prioritize, track, and resolve operational incidents with structured status reporting across user roles.',
      highlights: [
        'Developed a web-based application to report, assign, track, and resolve incidents.',
        'Implemented role-based access and priority management for handling incidents.',
        'Added incident status tracking and reporting to monitor resolution progress.',
      ],
      techStack: ['Java', 'J2EE', 'MySQL'],
      preview: {
        header: 'Incident Workflow',
        nodes: [
          { label: 'Report & Triage', tag: 'Priority Levels' },
          { label: 'Role-Based Assignment', tag: 'Access Control' },
          { label: 'Status Tracking', tag: 'Open → In Progress → Resolved' },
          { label: 'MySQL Persistence', tag: 'Reporting' },
        ],
      },
      repoUrl: '',
      liveUrl: '',
    },
  ],

  // 4. TECHNICAL SKILLS
  skills: [
    {
      category: 'Programming Languages',
      items: ['Java', 'C++', 'C'],
    },
    {
      category: 'Core Java',
      items: ['OOP', 'Collections', 'Exception Handling', 'Multithreading', 'Java 8+'],
    },
    {
      category: 'Backend',
      items: ['Spring Boot', 'REST APIs', 'Spring MVC', 'JWT', 'J2EE'],
    },
    {
      category: 'Architecture',
      items: ['Microservices', 'API Gateway', 'Eureka Service Discovery'],
    },
    {
      category: 'Databases',
      items: ['MySQL', 'Oracle', 'SQL', 'PL/SQL'],
    },
    {
      category: 'Frontend & Tools',
      items: ['React.js', 'JavaScript', 'HTML', 'CSS', 'Git', 'GitHub', 'Postman', 'Maven'],
    },
  ],

  // 5. TIMELINE (Position of Responsibility & Education)
  timeline: [
    {
      number: '01',
      year: '2026',
      title: 'PGCP-AC (Advanced Computing)',
      organization: 'CDAC',
      badge: '73%',
      subtitle: 'Post Graduate Certificate Program in Advanced Computing',
      points: [
        'Specialized in Core Java, J2EE, Spring Boot, Microservices, React.js, and relational databases (MySQL / Oracle).',
        'Built end-to-end full-stack applications with REST APIs, JWT security, and service discovery.',
      ],
      tags: ['Java', 'Spring Boot', 'Microservices', 'React.js', 'MySQL'],
    },
    {
      number: '02',
      year: '2025',
      title: 'B.Tech. — Ajay Kumar Garg Engineering College',
      organization: 'Ajay Kumar Garg Engineering College, Ghaziabad',
      badge: '7.12 CGPA',
      subtitle: 'Bachelor of Technology',
      points: [
        'Organized technical workshops and activities related to drone technology.',
        'Participated in drone-building projects and inter-college competitions.',
        'Worked on drone manufacturing and practical hardware development.',
      ],
      tags: ['Engineering'],
    },
  ],

  // Earlier schooling shown compactly below the main timeline
  schooling: [
    {
      degree: 'Secondary (10th)',
      school: 'Archana Memorial Inter College',
      score: '80%',
      year: '2019',
    },
    {
      degree: 'Senior Secondary (12th)',
      school: 'Smt. Ram Dulari Inter College',
      score: '83%',
      year: '2021',
    },
  ],

  // 6. ACHIEVEMENTS
  achievements: [
    {
      year: '2023',
      title: "SIH (Smart India Hackathon) '23 — Runner-up",
      description: 'Recognized as Runner-up in Smart India Hackathon 2023.',
    },
    {
      year: '2023',
      title: "Drone Archery Competition '23 — Winner",
      description: 'Secured 1st place in the 2023 Drone Archery Competition.',
    },
  ],
};
