export interface Flashcard {
  id: string;
  question: string;
  answer: string;
  createdAt: Date;
}

export interface FlashcardSet {
  id: string;
  title: string;
  subject: string;
  description?: string;
  cards: Flashcard[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Subject {
  id: string;
  name: string;
  color: string;
  icon: string;
  setCount: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  createdAt: Date;
}
