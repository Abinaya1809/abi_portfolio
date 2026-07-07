export interface Project {
  id: string;
  title: string;
  description: string;
  bulletPoints: string[];
  techStack: string[];
  githubUrl: string;
}

export interface Internship {
  id: string;
  role: string;
  company: string;
  location: string;
  duration: string;
  bullets: string[];
}

export interface Certification {
  name: string;
  issuer?: string;
}

export interface Achievement {
  text: string;
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  gpaOrPercentage: string;
}
