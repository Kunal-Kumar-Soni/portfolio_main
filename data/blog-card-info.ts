import { StaticImageData } from "next/image";

import learning from "@/assets/blog/newtools.png";
import life from "@/assets/blog/personal.png";

export type blogCardInfoType = {
  id: number;
  name: string;
  createdAt: string;
  title: string;
  image: StaticImageData | string;
  types: string[];
};
export const blogCardInfo: blogCardInfoType[] = [
  {
    id: 1,
    name: "life",
    createdAt: "December 29, 2025",
    title: "Coding, gaming, and always learning.",
    image: life,
    types: ["Life", "Personal"],
  },
  {
    id: 2,
    name: "learning",
    createdAt: "January 22, 2026",
    title: "I learn new tools by building.",
    image: learning,
    types: ["Learning", "Growth"],
  },
];
