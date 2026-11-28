export type SkillCategory = 'all' | 'programming' | 'web';

export interface SkillItem {
  id: string;
  index: string;
  glyph: string;
  name: string;
  level: string;
  category: Exclude<SkillCategory, 'all'>;
  focus: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  kind: string;
  year: string;
  title: string;
  teamOrEvent: string;
  summary: string;
  details: string[];
  focusAreas: string[];
}

export const PROFILE = {
  name: 'R Dillip Kumar',
  shortName: 'Dillip Kumar',
  initials: 'RD',
  degree: 'B.E. Computer Science and Engineering',
  degreeShort: 'B.E. CSE',
  yearOfStudy: '2nd Year',
  expectedGraduation: '2029',
  institution: 'Sathyabama Institute of Science and Technology',
  locationShort: 'Pondavakkam, Thiruvallur',
  locationFull: 'Pondavakkam, Thiruvallur, Tamil Nadu, India',
  languages: ['Tamil', 'English'],
  careerGoal: 'Software Engineering',
  email: 'sanjaydk2102@gmail.com',
  headlineIntro:
    'A motivated computer science student building a career in software engineering by developing strong programming, problem-solving, and technical skills through projects, hackathons, and continuous learning.',
  aboutLead:
    "I'm a 2nd-year B.E. Computer Science and Engineering student at Sathyabama Institute of Science and Technology. I enjoy turning ideas into working software and I'm steadily building a strong foundation in programming and problem-solving.",
  aboutSecondary:
    'Outside the classroom I take part in hackathons and project expos, where I work in teams, design solutions, and present them. My goal is a career in software engineering.',
  links: {
    linkedin:
      'https://www.linkedin.com/in/r-dillip-kumar-8904073a7?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    linkedinClean: 'https://www.linkedin.com/in/r-dillip-kumar-8904073a7',
    github: 'https://github.com/sanjaydk2102-cell',
    certificate: 'https://lnkd.in/p/g3MADudc',
  },
  backgroundImage: '/assets/aistudio/background_13dc225a.jpg',
};

export const HERO_HIGHLIGHTS = [
  { label: 'Expected Graduation', value: '2029' },
  { label: 'Core Technologies', value: '07' },
  { label: 'Hackathons & Expos', value: '02' },
  { label: 'Languages Spoken', value: 'Tamil · English' },
];

export const QUICK_FACTS = [
  { label: 'Degree', value: 'B.E. CSE' },
  { label: 'Year', value: '2nd Year' },
  { label: 'Graduation', value: '2029 (Expected)' },
  { label: 'Languages', value: 'Tamil, English' },
  { label: 'Location', value: 'Thiruvallur, Tamil Nadu' },
];

export const EDUCATION_HISTORY = [
  {
    institution: 'Sathyabama Institute of Science and Technology',
    degree: 'B.E. Computer Science and Engineering',
    timeline: '2nd Year · Expected Graduation 2029',
    disciplines: ['Computer Science', 'Software Engineering', 'Problem Solving'],
    description:
      'Developing core engineering foundations across programming paradigms, algorithms, structured problem solving, and collaborative software projects.',
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'python',
    index: '01',
    glyph: 'Py',
    name: 'Python',
    level: 'Basic',
    category: 'programming',
    focus: 'Scripting, logic building, and problem solving',
  },
  {
    id: 'java',
    index: '02',
    glyph: 'Jv',
    name: 'Java',
    level: 'Basic',
    category: 'programming',
    focus: 'Object-oriented fundamentals and core syntax',
  },
  {
    id: 'c',
    index: '03',
    glyph: 'C',
    name: 'C',
    level: 'Programming',
    category: 'programming',
    focus: 'Procedural programming, memory concepts, and algorithms',
  },
  {
    id: 'cpp',
    index: '04',
    glyph: 'C++',
    name: 'C++',
    level: 'Basic',
    category: 'programming',
    focus: 'Structured programming and competitive coding basics',
  },
  {
    id: 'html',
    index: '05',
    glyph: 'H5',
    name: 'HTML',
    level: 'Web',
    category: 'web',
    focus: 'Semantic document structure and accessibility',
  },
  {
    id: 'css',
    index: '06',
    glyph: 'C3',
    name: 'CSS',
    level: 'Web',
    category: 'web',
    focus: 'Responsive layouts, typography, and modern styling',
  },
  {
    id: 'javascript',
    index: '07',
    glyph: 'JS',
    name: 'JavaScript',
    level: 'Basic',
    category: 'web',
    focus: 'Interactive DOM behavior and client-side logic',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sih-2026',
    index: '01',
    kind: 'Hackathon',
    year: '2026',
    title: 'Smart India Hackathon (SIH) 2026',
    teamOrEvent: 'Team Tech Spark',
    summary:
      'Participated with Team Tech Spark, working on ideation, technical design, and presentation of an AI-based solution.',
    details: [
      'Collaborated with teammates in Team Tech Spark to frame a real-world problem statement and structure a practical technical approach.',
      'Contributed to system ideation, architecture planning, and preparation of the solution presentation.',
      'Practiced rapid teamwork, clear technical communication, and iterative design under hackathon time constraints.',
    ],
    focusAreas: ['Ideation', 'Technical Design', 'AI-Based Solution', 'Team Presentation'],
  },
  {
    id: 'smart-helmet-2026',
    index: '02',
    kind: 'IoT Project',
    year: '2026',
    title: 'Smart Helmet – Sensor-Based Safety System',
    teamOrEvent: 'Smart IoT Project Expo 2026',
    summary:
      'Team project presented at the Smart IoT Project Expo 2026, using sensors to improve rider safety.',
    details: [
      'Designed and demonstrated a sensor-driven safety system focused on real-time rider protection.',
      'Worked as part of a student engineering team to integrate hardware sensor logic with clear safety workflows.',
      'Presented the working prototype and technical rationale to evaluators and peers at Smart IoT Project Expo 2026.',
    ],
    focusAreas: ['Sensor Integration', 'Rider Safety', 'Hardware-Software Teamwork', 'Expo Demonstration'],
  },
];
