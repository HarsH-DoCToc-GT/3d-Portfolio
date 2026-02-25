import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  freelance,
  shopify,
  sheryians,
  macbookpro,
  falverra,
  tripguide,
  threejs,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "experience",
  },

  {
    id: "skills",
    title: "skills",
  },

  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "React Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "MERN Stack",
    icon: creator,
  },
];

const technologies = [
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "Core",
    company_name: "Languages",
    icon: web,
    iconBg: "#383E56",
    date: " ",
    points: [
      "Python, JavaScript",
      "C, HTML, CSS",
    ],
  },
  {
    title: "Frameworks",
    company_name: "Development",
    icon: mobile,
    iconBg: "#E6DEDD",
    date: " ",
    points: [
      "Next.js, React.js",
      "Node.js, Flask",
    ],
  },
  {
    title: "AI & ML",
    company_name: "Artificial Intelligence",
    icon: creator,
    iconBg: "#383E56",
    date: " ",
    points: [
      "Deep Learning (CNN, LSTM)",
      "Computer Vision",
      "LLM Integration (Ollama, OpenRouter)",
    ],
  },
  {
    title: "Tools",
    company_name: "DevOps & Workflow",
    icon: backend,
    iconBg: "#E6DEDD",
    date: " ",
    points: [
      "n8n (Automation), Docker",
      "Git/GitHub, Postman",
      "Linux, Figma",
    ],
  },
  {
    title: "Databases",
    company_name: "Data Management",
    icon: mongodb,
    iconBg: "#383E56",
    date: " ",
    points: [
      "MongoDB",
      "MySQL",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "AI-Powered Telegram Orchestrator",
    description:
      "Designed a sophisticated chatbot architecture capable of uncensored roleplay and dynamic content generation. utilized n8n as the central orchestrator to manage webhooks and integrated generative AI via Pollinations.ai API.",
    tags: [
      {
        name: "n8n",
        color: "blue-text-gradient",
      },
      {
        name: "LLM APIs",
        color: "green-text-gradient",
      },
      {
        name: "Python",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "#",
    live_website_link: "#",
  },
  {
    name: "Deepfake Detection System",
    description:
      "Engineered a robust deep learning solution to detect manipulated media. Constructed a hybrid architecture combining CNN-LSTM networks to analyze temporal inconsistencies and processed massive datasets like FaceForensics++.",
    tags: [
      {
        name: "Python",
        color: "blue-text-gradient",
      },
      {
        name: "Deep Learning",
        color: "green-text-gradient",
      },
      {
        name: "CNN/LSTM",
        color: "pink-text-gradient",
      },
    ],
    image: macbookpro,
    source_code_link: "#",
    live_website_link: "#",
  },
  {
    name: "Tournament Management Platform",
    description:
      "Built a comprehensive esports platform for creating and managing tournaments with real-time scoring and advanced analytics.",
    tags: [
      {
        name: "Next.js",
        color: "blue-text-gradient",
      },
      {
        name: "React.js",
        color: "green-text-gradient",
      },
      {
        name: "Analytics",
        color: "pink-text-gradient",
      },
    ],
    image: falverra,
    source_code_link: "#",
    live_website_link: "#",
  },
  {
    name: "Smart Storage Automation",
    description:
      "Created a Python-based automation utility for CCTV systems that optimizes storage by using computer vision to trigger recording only when specific motion thresholds are met.",
    tags: [
      {
        name: "Python",
        color: "blue-text-gradient",
      },
      {
        name: "CV2",
        color: "green-text-gradient",
      },
      {
        name: "Automation",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "#",
    live_website_link: "#",
  },
  {
    name: "Smart City - Travel Website",
    description:
      "Developed a tourism-focused web application integrating third-party Travel APIs to provide users with real-time navigation and destination insights.",
    tags: [
      {
        name: "HTML/CSS",
        color: "blue-text-gradient",
      },
      {
        name: "JavaScript",
        color: "green-text-gradient",
      },
      {
        name: "APIs",
        color: "pink-text-gradient",
      },
    ],
    image: falverra,
    source_code_link: "#",
    live_website_link: "#",
  },
];

export { services, technologies, experiences, testimonials, projects };
