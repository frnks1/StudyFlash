import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { FlashcardSet, Flashcard, Subject } from "@/types/flashcard";

interface FlashcardContextType {
  sets: FlashcardSet[];
  subjects: Subject[];
  createSet: (set: Omit<FlashcardSet, "id" | "createdAt" | "updatedAt">) => FlashcardSet;
  updateSet: (id: string, updates: Partial<FlashcardSet>) => void;
  deleteSet: (id: string) => void;
  getSetById: (id: string) => FlashcardSet | undefined;
  getSetsBySubject: (subject: string) => FlashcardSet[];
  addCardToSet: (setId: string, card: Omit<Flashcard, "id" | "createdAt">) => void;
  updateCard: (setId: string, cardId: string, updates: Partial<Flashcard>) => void;
  deleteCard: (setId: string, cardId: string) => void;
}

const defaultSubjects: Subject[] = [
  { id: "1", name: "Mathematics", color: "bg-blue-500", icon: "📐", setCount: 0 },
  { id: "2", name: "Science", color: "bg-green-500", icon: "🔬", setCount: 0 },
  { id: "3", name: "History", color: "bg-amber-500", icon: "📜", setCount: 0 },
  { id: "4", name: "English", color: "bg-purple-500", icon: "📚", setCount: 0 },
  { id: "5", name: "Programming", color: "bg-cyan-500", icon: "💻", setCount: 0 },
  { id: "6", name: "Languages", color: "bg-pink-500", icon: "🌍", setCount: 0 },
];

const FlashcardContext = createContext<FlashcardContextType | undefined>(undefined);

export function FlashcardProvider({ children }: { children: ReactNode }) {
  const [sets, setSets] = useState<FlashcardSet[]>(() => {
    const stored = localStorage.getItem("studyflash_sets");
    return stored ? JSON.parse(stored) : [];
  });

  const [subjects, setSubjects] = useState<Subject[]>(defaultSubjects);

  useEffect(() => {
    localStorage.setItem("studyflash_sets", JSON.stringify(sets));
    // Update subject counts
    const updatedSubjects = defaultSubjects.map(subject => ({
      ...subject,
      setCount: sets.filter(set => set.subject === subject.name).length,
    }));
    setSubjects(updatedSubjects);
  }, [sets]);

  const createSet = (setData: Omit<FlashcardSet, "id" | "createdAt" | "updatedAt">): FlashcardSet => {
    const newSet: FlashcardSet = {
      ...setData,
      id: crypto.randomUUID(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setSets(prev => [...prev, newSet]);
    return newSet;
  };

  const updateSet = (id: string, updates: Partial<FlashcardSet>) => {
    setSets(prev =>
      prev.map(set =>
        set.id === id ? { ...set, ...updates, updatedAt: new Date() } : set
      )
    );
  };

  const deleteSet = (id: string) => {
    setSets(prev => prev.filter(set => set.id !== id));
  };

  const getSetById = (id: string) => sets.find(set => set.id === id);

  const getSetsBySubject = (subject: string) =>
    sets.filter(set => set.subject === subject);

  const addCardToSet = (setId: string, cardData: Omit<Flashcard, "id" | "createdAt">) => {
    const newCard: Flashcard = {
      ...cardData,
      id: crypto.randomUUID(),
      createdAt: new Date(),
    };
    setSets(prev =>
      prev.map(set =>
        set.id === setId
          ? { ...set, cards: [...set.cards, newCard], updatedAt: new Date() }
          : set
      )
    );
  };

  const updateCard = (setId: string, cardId: string, updates: Partial<Flashcard>) => {
    setSets(prev =>
      prev.map(set =>
        set.id === setId
          ? {
              ...set,
              cards: set.cards.map(card =>
                card.id === cardId ? { ...card, ...updates } : card
              ),
              updatedAt: new Date(),
            }
          : set
      )
    );
  };

  const deleteCard = (setId: string, cardId: string) => {
    setSets(prev =>
      prev.map(set =>
        set.id === setId
          ? {
              ...set,
              cards: set.cards.filter(card => card.id !== cardId),
              updatedAt: new Date(),
            }
          : set
      )
    );
  };

  return (
    <FlashcardContext.Provider
      value={{
        sets,
        subjects,
        createSet,
        updateSet,
        deleteSet,
        getSetById,
        getSetsBySubject,
        addCardToSet,
        updateCard,
        deleteCard,
      }}
    >
      {children}
    </FlashcardContext.Provider>
  );
}

export function useFlashcards() {
  const context = useContext(FlashcardContext);
  if (context === undefined) {
    throw new Error("useFlashcards must be used within a FlashcardProvider");
  }
  return context;
}
