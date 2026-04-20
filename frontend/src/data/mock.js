export const portfolioData = {
  personal: {
    name: "DNV Likhitha Chittineedi",
    title: "Software Engineer, Undergrad",
    tagline: "Building AI-Driven Solutions & Scalable Systems",
    email: "ch.dnvlikhitha123@gmail.com",
    phone: "+91-6305544695",
    linkedin: "https://linkedin.com/in/dnv-likhitha/",
    github: "https://github.com/DnvLikhitha",
    location: "Andhra Pradesh, India"
  },

  about: "Passionate Software Engineer pursuing B.Tech in Computer Science at SRM University AP with a stellar 9.59 GPA. Specialized in AI/ML development and full-stack engineering, I've built scalable applications serving 100+ concurrent users and developed AI-powered solutions with 80-85% accuracy. My expertise spans from backend APIs to frontend UIs, with a strong foundation in data structures, algorithms, and modern frameworks.",

  skills: {
    languages: ["C++", "Java", "Python", "C", "JavaScript", "PHP", "Dart"],
    coreCS: ["Data Structures & Algorithms", "OOPS", "DBMS", "Operating Systems", "Computer Networks"],
    frameworks: ["React", "FastAPI", "Node.js", "Express.js", "Git", "GitHub", "Docker", "Linux", "Shell Scripting", "Figma"],
    databases: ["MySQL", "PostgreSQL", "MongoDB", "GCP", "Vercel", "Supabase"],
    aiml: ["Machine Learning", "NLP", "HuggingFace", "Lang Chain", "RAG", "Vector Databases (FAISS, Chroma)"]
  },

  experience: [
    {
      id: 1,
      company: "Edubot",
      role: "AI Engineer",
      duration: "June 2025 - July 2025",
      description: [
        "Assisted in developing AI-driven educational solutions, contributing to backend APIs, database integration, and frontend UI for scalable web applications.",
        "Designed and improved CodeMentor AI, a coding platform with 5 modules (AI code assistance, voice-to-code conversion, coding challenges, secure authentication, and progress tracking), delivered within a 2-month internship."
      ]
    },
    {
      id: 2,
      company: "Infosys Springboard",
      role: "Data Scientist",
      duration: "May 2024 - July 2024",
      description: [
        "Collaborated in a group of 6 members to develop an AI-powered Resume Matchmaker tool.",
        "Leveraged ML and OpenAI APIs to match resumes to job roles, achieving ~80-85% accuracy."
      ]
    }
  ],

  projects: [
    {
      id: 1,
      title: "Code Mentor AI",
      technologies: ["Python", "Flask", "PostgreSQL", "Google Gemini API", "OpenAI Whisper"],
      description: "Developed an advanced AI coding environment using the Google Gemini API for real-time code generation, debugging, and explanation across multiple languages, integrating code analysis and NLP techniques. Also developed a comprehensive system featuring OpenAI Whisper integration (Voice-to-Code) and secure data management using PostgreSQL, showcasing expertise in complex multimodal AI systems and robust data handling.",
      link: "https://github.com/DnvLikhitha/Code_Mentor_Ai"
    },
    {
      id: 2,
      title: "AI Resume Matchmaker",
      technologies: ["Python", "NLP", "Machine Learning", "GenAI", "Vector Databases"],
      description: "Developed an AI-powered model using NLP and machine learning to evaluate alignment between resumes and job descriptions, reducing screening time and improving hiring efficiency. Implemented a GenAI-based approach with vector databases and an interactive UI, enabling higher accuracy, versatile job description handling, and real-time candidate matching.",
      link: "https://github.com/DnvLikhitha/AI-Resume-Matchmaker_May_2024"
    },
    {
      id: 3,
      title: "Smart Parking System",
      technologies: ["C++", "Object-Oriented Design"],
      description: "Built a smart parking system in C++ using OOP concepts to manage parking spots, vehicle types, and real-time availability. Implemented reservation handling and pricing logic with entry/exit time tracking and spot-type support (compact, large, electric, disabled), improving automated parking management and payment calculation.",
      link: "https://github.com/DnvLikhitha/Smart-Parking-System"
    },
    {
      id: 4,
      title: "EpicShelf",
      technologies: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
      description: "Developed a full-stack platform using PHP and MySQL for 50+ users to trade/rent books, promoting sustainability. Integrated wallet-based transactions and an automated tracking system, reducing manual overhead by 25%.",
      link: "https://epicshelf.aadarshsenapati.in/"
    },
    {
      id: 5,
      title: "Multilingual Government Scheme Support System",
      technologies: ["Python", "FastAPI", "RAG", "LLMs", "Vector DBs"],
      description: "Built a Retrieval-Augmented Generation (RAG) pipeline that uses HuggingFace sentence-transformer embeddings and ChromaDB vector search to retrieve relevant government schemes with high precision. Implemented end-to-end multilingual NLP workflow (translation → embeddings → retrieval → LLM generation), supporting 13+ Indian languages for broad accessibility.",
      link: "https://github.com/DnvLikhitha/CivInsight"
    },
    {
      id: 6,
      title: "ConvoX",
      technologies: ["MERN Stack", "Socket.IO", "Redux Toolkit"],
      description: "Built a real-time chat app supporting 100+ concurrent users, enabling low-latency messaging, group chats, and media sharing with secure JWT authentication. Optimized APIs and MongoDB queries, reducing message load time by 30% and improving system responsiveness.",
      link: "https://convo-x-chat-app.vercel.app/"
    }
  ],

  education: [
    {
      id: 1,
      institution: "SRM University AP",
      degree: "B.Tech in Computer Science Engineering",
      duration: "2023 - Present",
      gpa: "9.59 / 10.00",
      location: "Andhra Pradesh"
    },
    {
      id: 2,
      institution: "Excellent Junior College",
      degree: "Intermediate",
      duration: "2021 - 2023",
      gpa: "9.85 / 10.00",
      location: "Telangana"
    },
    {
      id: 3,
      institution: "Triveni Talent School",
      degree: "Secondary School Certificate (SSC)",
      duration: "2020 - 2021",
      gpa: "10.00 / 10.00",
      location: "Telangana"
    }
  ],

  certifications: [
    {
      id: 1,
      name: "Oracle Certified Professional: Java SE 17 Developer",
      issuer: "Oracle"
    },
    {
      id: 2,
      name: "Artificial Intelligence Primer Certification",
      issuer: "Infosys Springboard"
    },
    {
      id: 3,
      name: "Fundamentals of AI & ML: Introduction to Artificial Intelligence",
      issuer: "Skillsoft"
    }
  ],

  achievements: [
    "Secured Top 5 position (5th place) out of 120+ teams in the Hackverse Hackathon organized by JNTU Kakinada.",
    "Recognized as a Finalist in the SRM AP NeoCodeathon 2024.",
    "Secured 2nd position in a hackathon conducted by Singularity Lab.",
    "Serving as the Co-Convenor of the Coding Club, leading and organizing coding events and initiatives."
  ],

  codingProfiles: [
    { name: "LeetCode", url: "https://leetcode.com/u/Likhitha_chittineedi/", icon: "code" },
    { name: "Code360", url: "https://www.naukri.com/code360/profile/67da92a6-5924-40a2-8e90-f29cf937291b", icon: "code-2" },
    { name: "HackerRank", url: "https://www.hackerrank.com/profile/AP23110010469", icon: "terminal" },
    { name: "CodeChef", url: "https://www.codechef.com/users/dnvlikhitha_ch", icon: "chef-hat" },
    { name: "CodeForces", url: "https://codeforces.com/profile/dnvlikhitha", icon: "swords" }
  ]
};
