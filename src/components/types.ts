export type Education = {
  school: string;
  location: string;
  program: string;
  score: string;
  period: string;
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  logo: {
    src: string;
    alt: string;
    href: string;
  };
  points: string[];
};

export type Project = {
  name: string;
  stack: string[];
  summary: string;
  repo: string;
  live: string;
  points: string[];
};

export type SkillGroup = {
  name: string;
  description: string;
  signal: string;
  skills: string[];
};

export type Theme = "light" | "dark";
