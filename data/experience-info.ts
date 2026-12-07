export type ExperienceType = {
  id: number;
  company: string;
  role: string;
  status: string;
  duration: string;
  location: string;
  technologies: string[];
  points: string[];
};

export const experienceInfo: ExperienceType[] = [
  {
    id: 1,
    company: "Freelancing",
    role: "Frontend Developer",
    status: "not",
    duration: "Jan 2026 - Apr 2026",
    location: "Remote",
    technologies: ["react", "nextjs", "typescript", "tailwind", "firebase"],
    points: [
      "Built responsive web applications for clients using Next.js and React, with layouts for mobile and desktop.",
      "Integrated REST APIs and authentication systems, handling dynamic data and real-world application logic.",
      "Built reusable and scalable components to improve code maintainability and development efficiency.",
    ],
  },
  {
    id: 2,
    company: "MetaScifor Technologies",
    role: "Frontend Developer Intern",
    status: "not",
    duration: "Oct 2025 - Jan 2026",
    location: "Remote",
    technologies: ["react", "nextjs", "typescript", "tailwind"],
    points: [
      "Built reusable UI components for an LMS platform using React and Next.js.",
      "Improved usability by applying clean architecture and modern UI/UX practices.",
      "Worked with the team to develop LMS features and improve frontend performance.",
    ],
  },
  {
    id: 3,
    company: "Workites",
    role: "Photo Editor",
    status: "not",
    duration: "Dec 2021 - Nov 2023",
    location: "Remote",
    technologies: ["photoshop"],
    points: [
      "Executed professional photo editing with close attention to detail, visual balance, and consistent color presentation.",
      "Enhanced visual assets to produce premium, studio-quality results aligned with brand and design standards.",
    ],
  },
];
