import { Project, Internship, Certification, Achievement, Education } from "../types";

export interface ContactInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  githubProjects: string;
  summary: string;
}

export const contactInfo: ContactInfo = {
  name: "Abinaya P",
  title: "B.Tech Information Technology Student | Software Developer",
  email: "abinayalmmhs.123@gmail.com",
  phone: "+91 7339361686",
  linkedin: "https://www.linkedin.com/in/abinaya-p-7b1945281", // Derived or clean default for display
  github: "https://github.com/Abinaya1809",
  githubProjects: "https://github.com/Abinaya1809?tab=repositories",
  summary: "Information Technology student with basic knowledge in programming, particularly Java. Experienced in developing academic projects including a web-based inventory management system. Quick learner with the ability to adapt to emerging technologies and work efficiently in fast-paced environments."
};

export const educationList: Education[] = [
  {
    degree: "B. Tech in Information Technology",
    institution: "V.S.B College of Engineering Technical Campus",
    location: "Coimbatore, Tamil Nadu",
    duration: "2023 - 2027",
    gpaOrPercentage: "CGPA: 8.3 / 10"
  },
  {
    degree: "12th Grade (Higher Secondary School Certificate)",
    institution: "Literacy Mission Matric Higher Secondary School",
    location: "Tiruppur, Tamil Nadu",
    duration: "Completed 2023",
    gpaOrPercentage: "Percentage: 78.6%"
  }
];

export const internshipsList: Internship[] = [
  {
    id: "intern-web",
    role: "Web Development Intern",
    company: "Profenna Infotech",
    location: "Coimbatore",
    duration: "2024",
    bullets: [
      "Developed and modified web pages using HTML and CSS, improving structure and responsiveness.",
      "Performed testing and debugging to identify and fix UI and functionality issues.",
      "Collaborated with team members to understand project requirements and development workflows."
    ]
  },
  {
    id: "intern-cloud",
    role: "Cloud Computing Intern",
    company: "Cognifyz IT Solutions Pvt. Ltd.",
    location: "Coimbatore",
    duration: "2024",
    bullets: [
      "Gained hands-on exposure to cloud computing concepts and basic services (AWS).",
      "Assisted in completing assigned tasks and documenting project progress.",
      "Participated in team discussions and contributed to task execution."
    ]
  }
];

export const projectsList: Project[] = [
  {
    id: "proj-serverless",
    title: "Serverless Feedback Collection System",
    description: "A highly scalable cloud-native web application designed to collect and manage customer reviews and feedback in real-time.",
    bulletPoints: [
      "Developed a serverless web application to collect user feedback using AWS Lambda and API Gateway.",
      "Designed and integrated a slick responsive frontend interface with backend REST APIs for instant, real-time data submission.",
      "Implemented highly secure, scalable, and low-latency storage using Amazon DynamoDB."
    ],
    techStack: ["AWS Lambda", "API Gateway", "DynamoDB", "HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/Abinaya1809?tab=repositories"
  },
  {
    id: "proj-organizer",
    title: "Automatic File Organizer",
    description: "A desktop automation tool implemented in Java to intelligently categorize messy directories into highly structured folders.",
    bulletPoints: [
      "Developed a robust Java application to automatically reorganize files in a target directory.",
      "Designed clean categorization rules to separate documents, media files, code scripts, and compressed folders.",
      "Implemented custom file-system triggers and direct disk operations utilizing Java IO for optimized execution speed."
    ],
    techStack: ["Java", "Java IO", "Directory Management"],
    githubUrl: "https://github.com/Abinaya1809?tab=repositories"
  }
];

export const skillsData = {
  languages: [
    { name: "Java", level: 85 },
    { name: "HTML/CSS", level: 90 },
    { name: "JavaScript", level: 80 },
    { name: "SQL", level: 75 },
    { name: "TypeScript", level: 70 }
  ],
  tools: [
    { name: "Git", level: 85 },
    { name: "AWS (Lambda/API Gateway/DynamoDB)", level: 80 },
    { name: "Chrome Dev Tools", level: 85 },
    { name: "Vite & React", level: 75 }
  ],
  softSkills: [
    "Adaptability",
    "Teamwork",
    "Creative Story Writing",
    "Communication",
    "Problem Solving",
    "Fast Learner"
  ]
};

export const achievementsList: Achievement[] = [
  {
    text: "Presented a research paper on \"Gas Leakage Detection System\" at a national technical symposium conducted by CIT, Coimbatore."
  },
  {
    text: "Achieved 100% Attendance Certificate during the academic year for stellar academic commitment."
  },
  {
    text: "Position of responsibility: Successfully organized and conducted a \"Jumbled Code\" programming event in the college national technical fest."
  }
];

export const certificationsList: Certification[] = [
  { name: "Honours Diploma in Computer Application (HDCA)", issuer: "HDCA Board" },
  { name: "Workshop on Artificial Intelligence & Machine Learning", issuer: "VEI Technology Pvt. Ltd." },
  { name: "Master Class on Power BI for Data Analytics", issuer: "Data Analytics Center" },
  { name: "Cloud computing", issuer: "NPTEL (SWAYAM)" },
  { name: "Webinar on Job Readiness through Web Technologies", issuer: "WebTech Association" }
];

export const hobbiesList = [
  "Badminton (Intermediate level)",
  "Creative Story Writing",
  "Exploring emerging AI technologies",
  "Reading Tech Blogs"
];
