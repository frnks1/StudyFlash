import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useFlashcards } from "@/context/FlashcardContext";
import { MobileLayout } from "@/components/mobile/MobileLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChevronLeft, Plus, Trash2, Save } from "lucide-react";
import { Flashcard } from "@/types/flashcard";

export function CreateSetPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { subjects, createSet } = useFlashcards();
  const defaultSubject = location.state?.subject || "";

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [subject, setSubject] = useState(defaultSubject);
  const [cards, setCards] = useState<Omit<Flashcard, "id" | "createdAt">[]>([
    { question: "", answer: "" },
  ]);
  const [error, setError] = useState("");

  const addCard = () => {
    setCards([...cards, { question: "", answer: "" }]);
  };

  const removeCard = (index: number) => {
    if (cards.length > 1) {
      setCards(cards.filter((_, i) => i !== index));
    }
  };

  const updateCard = (index: number, field: "question" | "answer", value: string) => {
    const newCards = [...cards];
    newCards[index][field] = value;
    setCards(newCards);
  };

  const handleSubmit = () => {
    setError("");

    if (!title.trim()) {
      setError("Please enter a title for your flashcard set");
      return;
    }

    if (!subject) {
      setError("Please select a subject");
      return;
    }

    const validCards = cards.filter(c => c.question.trim() && c.answer.trim());
    if (validCards.length === 0) {
      setError("Please add at least one complete flashcard");
      return;
    }

    const newSet = createSet({
      title: title.trim(),
      description: description.trim(),
      subject,
      cards: validCards.map(c => ({
        ...c,
        id: crypto.randomUUID(),
        createdAt: new Date(),
      })),
    });

    navigate(`/set/${newSet.id}`);
  };

  return (
    <MobileLayout showNav={false}>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b sticky top-0 z-10">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <h1 className="font-semibold text-lg">Create Flashcard Set</h1>
            </div>
            <Button onClick={handleSubmit} size="sm">
              <Save className="w-4 h-4 mr-1" />
              Save
            </Button>
          </div>
        </div>

        <div className="p-4 space-y-6">
          {error && (
            <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">
              {error}
            </div>
          )}

          {/* Set Details */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                placeholder="e.g., Chapter 5 Vocabulary"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description (optional)</Label>
              <Textarea
                id="description"
                placeholder="What is this set about?"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Select value={subject} onValueChange={setSubject}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a subject" />
                </SelectTrigger>
                <SelectContent>
                  {subjects.map((s) => (
                    <SelectItem key={s.id} value={s.name}>
                      <span className="flex items-center gap-2">
                        <span>{s.icon}</span>
                        <span>{s.name}</span>
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Flashcards */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <h2 className="font-semibold text-gray-900">Flashcards ({cards.length})</h2>
              <Button variant="outline" size="sm" onClick={addCard}>
                <Plus className="w-4 h-4 mr-1" />
                Add Card
              </Button>
            </div>

            <div className="space-y-4">
              {cards.map((card, index) => (
                <Card key={index}>
                  <CardContent className="p-4 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-500">
                        Card {index + 1}
                      </span>
                      {cards.length > 1 && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-red-500 hover:text-red-600 hover:bg-red-50"
                          onClick={() => removeCard(index)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label>Question / Front</Label>
                      <Textarea
                        placeholder="Enter the question or term"
                        value={card.question}
                        onChange={(e) => updateCard(index, "question", e.target.value)}
                        rows={2}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Answer / Back</Label>
                      <Textarea
                        placeholder="Enter the answer or definition"
                        value={card.answer}
                        onChange={(e) => updateCard(index, "answer", e.target.value)}
                        rows={2}
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Button
              variant="outline"
              className="w-full mt-4 border-dashed"
              onClick={addCard}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Another Card
            </Button>
          </div>
        </div>
      </div>
    </MobileLayout>
  );
}
