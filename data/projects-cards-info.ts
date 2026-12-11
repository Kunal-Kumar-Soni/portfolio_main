import { StaticImageData } from "next/image";

import storageapp from "@/assets/projectsImg/storageapp.png";
import tripping from "@/assets/projectsImg/tripping.png";

export type ProjectsCardInfoType = {
  id: number;
  title: string;
  name: string;
  description: string;
  image: StaticImageData | string;
  technologies: string[];
  socialLinks: { label: string; link: string }[];
};
export const projectsCardInfo: ProjectsCardInfoType[] = [
  {
    id: 1,
    title: "StorageApp",
    name: "storageapp",
    description: "Secure cloud file storage.",
    image: storageapp,
    technologies: [
      "react",
      "nodejs",
      "express",
      "mongodb",
      "aws",
      "razorpay",
      "github-actions",
    ],
    socialLinks: [
      {
        label: "Live Demo",
        link: "https://app.kunalkumarsoni.in/",
      },
      {
        label: "Github",
        link: "https://github.com/Kunal-Kumar-Soni/storageApp-backend",
      },
    ],
  },
  {
    id: 2,
    title: "Tripping App",
    name: "tripping",
    description: "A web app for planning and organizing trips.",

    image: tripping,
    technologies: ["nextjs", "typescript", "tailwind", "firebase", "shadcn"],
    socialLinks: [
      {
        label: "Live Demo",
        link: "https://tripping-rho.vercel.app/",
      },
      {
        label: "Github",
        link: "https://github.com/Kunal-Kumar-Soni/Tripping.git",
      },
    ],
  },
];
