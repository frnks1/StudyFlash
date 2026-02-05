import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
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

export function EditSetPage() {
  const { setId } = useParams();
  const navigate = useNavigate();
  const { getSetById, updateSet, subjects, addCardToSet, updateCard, deleteCard } = useFlashcards();

  const set = getSetById(setId || "");

  const [title, setTitle] = useState(set?.title || "");
  const [description, setDescription] = useState(set?.description || "");
  const [subject, setSubject] = useState(set?.subject || "");
  const [newCards, setNewCards] = useState<Omit<Flashcard, "id" | "createdAt">[]>([]);
  const [error, setError] = useState("");

  if (!set) {
    return (
      <MobileLayout showNav={false}>
        <div className="p-4">
          <Button variant="ghost" onClick={() => navigate(-1)}>
            <ChevronLeft className="w-5 h-5 mr-2" />
            Back
          </Button>
          <div className="text-center mt-10">
            <p className="text-gray-500">Set not found</p>
          </div>
        </div>
      </MobileLayout>
    );
  }

  const addNewCard = () => {
    setNewCards([...newCards, { question: "", answer: "" }]);
  };

  const updateNewCard = (index: number, field: "question" | "answer", value: string) => {
    const updated = [...newCards];
    updated[index][field] = value;
    setNewCards(updated);
  };

  const removeNewCard = (index: number) => {
    setNewCards(newCards.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    setError("");

    if (!title.trim()) {
      setError("Please enter a title");
      return;
    }

    if (!subject) {
      setError("Please select a subject");
      return;
    }

    // Update set details
    updateSet(set.id, {
      title: title.trim(),
      description: description.trim(),
      subject,
    });

    // Add new cards
    newCards.forEach((card) => {
      if (card.question.trim() && card.answer.trim()) {
        addCardToSet(set.id, card);
      }
    });

    navigate(`/set/${set.id}`);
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
              <h1 className="font-semibold text-lg">Edit Set</h1>
            </div>
            <Button onClick={handleSave} size="sm">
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
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Select value={subject} onValueChange={setSubject}>
                <SelectTrigger>
                  <SelectValue />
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

          {/* Existing Cards */}
          <div>
            <h2 className="font-semibold text-gray-900 mb-3">
              Existing Cards ({set.cards.length})
            </h2>
            <div className="space-y-3">
              {set.cards.map((card, index) => (
                <Card key={card.id}>
                  <CardContent className="p-4 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-500">
                        Card {index + 1}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-red-500 hover:text-red-600 hover:bg-red-50"
                        onClick={() => deleteCard(set.id, card.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="space-y-2">
                      <Label>Question</Label>
                      <Textarea
                        value={card.question}
                        onChange={(e) => updateCard(set.id, card.id, { question: e.target.value })}
                        rows={2}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Answer</Label>
                      <Textarea
                        value={card.answer}
                        onChange={(e) => updateCard(set.id, card.id, { answer: e.target.value })}
                        rows={2}
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* New Cards */}
          {newCards.length > 0 && (
            <div>
              <h2 className="font-semibold text-gray-900 mb-3">
                New Cards ({newCards.length})
              </h2>
              <div className="space-y-3">
                {newCards.map((card, index) => (
                  <Card key={index} className="border-blue-200 bg-blue-50/50">
                    <CardContent className="p-4 space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-blue-600">
                          New Card
                        </span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-red-500 hover:text-red-600 hover:bg-red-50"
                          onClick={() => removeNewCard(index)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                      <div className="space-y-2">
                        <Label>Question</Label>
                        <Textarea
                          placeholder="Enter question"
                          value={card.question}
                          onChange={(e) => updateNewCard(index, "question", e.target.value)}
                          rows={2}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Answer</Label>
                        <Textarea
                          placeholder="Enter answer"
                          value={card.answer}
                          onChange={(e) => updateNewCard(index, "answer", e.target.value)}
                          rows={2}
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          <Button
            variant="outline"
            className="w-full border-dashed"
            onClick={addNewCard}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add New Card
          </Button>
        </div>
      </div>
    </MobileLayout>
  );
}
