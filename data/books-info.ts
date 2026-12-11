import { StaticImageData } from "next/image";

import Laws_of_Power from "@/assets/books/48_Laws_of_Power.jpg";
import Atomic_habits from "@/assets/books/atomic-habits.jpg";
import Bhagavad_Gita from "@/assets/books/Bhagavad_Gita.jpg";
import Human_nature from "@/assets/books/Human_nature.jpg";
import Learning_to_love_myself from "@/assets/books/learning-to-love-myself.jpg";
import Master_your_emotions from "@/assets/books/master-your-emotions.png";
import Rich_dad_Poor_dad from "@/assets/books/Rich_dad_Poor_dad.jpg";

type BooksInfoType = {
  [key: string]: {
    id: number;
    name: string;
    author: string;
    image: StaticImageData | string;
    tag?: string;
  }[];
};

export const BooksInfo: BooksInfoType = {
  "Wisdom & Human Nature": [
    {
      id: 1,
      name: "Bhagavad Gita",
      author: "Ved Vyasa",
      image: Bhagavad_Gita,
      tag: "Favorite",
    },
    {
      id: 2,
      name: "48 Laws of Power",
      author: "Robert Greene",
      image: Laws_of_Power,
    },
    {
      id: 3,
      name: "Human Nature",
      author: "Robert Greene",
      image: Human_nature,
    },
  ],
  "Personal Growth": [
    {
      id: 4,
      name: "Learning to love myself",
      author: "Alex Aubrey",
      image: Learning_to_love_myself,
      tag: "Favorite",
    },
    {
      id: 5,
      name: "Atomic Habits",
      author: "James Clear",
      image: Atomic_habits,
    },
    {
      id: 6,
      name: "Master Your Emotions",
      author: "Thibaut Meurisse",
      image: Master_your_emotions,
    },
  ],
};
