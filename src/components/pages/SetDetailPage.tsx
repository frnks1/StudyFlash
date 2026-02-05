import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useFlashcards } from "@/context/FlashcardContext";
import { MobileLayout } from "@/components/mobile/MobileLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { ChevronLeft, Play, Edit, Trash2, Plus, MoreVertical } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function SetDetailPage() {
  const { setId } = useParams();
  const navigate = useNavigate();
  const { getSetById, deleteSet, deleteCard, subjects } = useFlashcards();
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const set = getSetById(setId || "");

  if (!set) {
    return (
      <MobileLayout showNav={false}>
        <div className="p-4">
          <Button variant="ghost" onClick={() => navigate(-1)}>
            <ChevronLeft className="w-5 h-5 mr-2" />
            Back
          </Button>
          <div className="text-center mt-10">
            <p className="text-gray-500">Flashcard set not found</p>
          </div>
        </div>
      </MobileLayout>
    );
  }

  const subject = subjects.find(s => s.name === set.subject);

  const handleDelete = () => {
    deleteSet(set.id);
    navigate("/dashboard");
  };

  return (
    <MobileLayout showNav={false}>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white p-4 pb-6">
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/20"
              onClick={() => navigate(-1)}
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                    <MoreVertical className="w-5 h-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => navigate(`/edit/${set.id}`)}>
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Set
                  </DropdownMenuItem>
                  <AlertDialogTrigger asChild>
                    <DropdownMenuItem className="text-red-600">
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete Set
                    </DropdownMenuItem>
                  </AlertDialogTrigger>
                </DropdownMenuContent>
              </DropdownMenu>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete this set?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently delete "{set.title}" and all its cards. This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDelete} className="bg-red-600">
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>

          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">{subject?.icon || "📚"}</span>
            <div>
              <p className="text-white/70 text-sm">{set.subject}</p>
              <h1 className="text-xl font-bold">{set.title}</h1>
            </div>
          </div>
          {set.description && (
            <p className="text-white/80 text-sm mt-2">{set.description}</p>
          )}
          <p className="text-white/60 text-sm mt-2">{set.cards.length} cards</p>
        </div>

        {/* Practice Button */}
        <div className="px-4 -mt-4">
          <Button
            className="w-full bg-white text-purple-600 hover:bg-gray-50 shadow-lg h-12 font-semibold"
            onClick={() => navigate(`/practice/${set.id}`)}
            disabled={set.cards.length === 0}
          >
            <Play className="w-5 h-5 mr-2" />
            Start Practice
          </Button>
        </div>

        {/* Cards List */}
        <div className="p-4 mt-4">
          <div className="flex justify-between items-center mb-3">
            <h2 className="font-semibold text-gray-900">Cards</h2>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate(`/edit/${set.id}`)}
            >
              <Plus className="w-4 h-4 mr-1" />
              Add Card
            </Button>
          </div>

          {set.cards.length === 0 ? (
            <Card className="bg-gray-50 border-dashed">
              <CardContent className="p-6 text-center">
                <p className="text-gray-500">No cards yet</p>
                <Button
                  className="mt-4"
                  onClick={() => navigate(`/edit/${set.id}`)}
                >
                  Add Your First Card
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {set.cards.map((card, index) => (
                <Card key={card.id}>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <span className="text-xs font-medium text-gray-400 bg-gray-100 px-2 py-1 rounded">
                        {index + 1}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-red-500 hover:text-red-600 hover:bg-red-50 h-8 w-8"
                        onClick={() => deleteCard(set.id, card.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="mt-2 space-y-2">
                      <div>
                        <p className="text-xs text-gray-400 uppercase tracking-wide">Question</p>
                        <p className="text-gray-900 font-medium">{card.question}</p>
                      </div>
                      <div className="border-t pt-2">
                        <p className="text-xs text-gray-400 uppercase tracking-wide">Answer</p>
                        <p className="text-gray-600">{card.answer}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </MobileLayout>
  );
}
