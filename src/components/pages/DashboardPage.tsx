import { useAuth } from "@/context/AuthContext";
import { useFlashcards } from "@/context/FlashcardContext";
import { MobileLayout } from "@/components/mobile/MobileLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, BookOpen, TrendingUp, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function DashboardPage() {
  const { user } = useAuth();
  const { sets, subjects } = useFlashcards();
  const navigate = useNavigate();

  const totalCards = sets.reduce((acc, set) => acc + set.cards.length, 0);
  const recentSets = [...sets]
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 3);

  return (
    <MobileLayout>
      <div className="p-4 space-y-6">
        {/* Header */}
        <div className="pt-2">
          <p className="text-gray-500 text-sm">Welcome back,</p>
          <h1 className="text-2xl font-bold text-gray-900">{user?.name || "Student"} 👋</h1>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <CardContent className="p-3 text-center">
              <BookOpen className="w-5 h-5 mx-auto mb-1 opacity-80" />
              <p className="text-2xl font-bold">{sets.length}</p>
              <p className="text-xs opacity-80">Sets</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <CardContent className="p-3 text-center">
              <TrendingUp className="w-5 h-5 mx-auto mb-1 opacity-80" />
              <p className="text-2xl font-bold">{totalCards}</p>
              <p className="text-xs opacity-80">Cards</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-pink-500 to-pink-600 text-white">
            <CardContent className="p-3 text-center">
              <Clock className="w-5 h-5 mx-auto mb-1 opacity-80" />
              <p className="text-2xl font-bold">{subjects.filter(s => s.setCount > 0).length}</p>
              <p className="text-xs opacity-80">Subjects</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Create */}
        <Button
          onClick={() => navigate("/create")}
          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white h-12"
        >
          <Plus className="w-5 h-5 mr-2" />
          Create New Flashcard Set
        </Button>

        {/* Recent Sets */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-semibold text-gray-900">Recent Sets</h2>
            {sets.length > 3 && (
              <Button variant="ghost" size="sm" onClick={() => navigate("/subjects")}>
                View all
              </Button>
            )}
          </div>
          {recentSets.length === 0 ? (
            <Card className="bg-gray-50 border-dashed">
              <CardContent className="p-6 text-center">
                <BookOpen className="w-12 h-12 mx-auto text-gray-300 mb-3" />
                <p className="text-gray-500 text-sm">No flashcard sets yet</p>
                <p className="text-gray-400 text-xs mt-1">Create your first set to get started!</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {recentSets.map((set) => (
                <Card
                  key={set.id}
                  className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => navigate(`/set/${set.id}`)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xl">
                        {subjects.find(s => s.name === set.subject)?.icon || "📚"}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-gray-900 truncate">{set.title}</h3>
                        <p className="text-sm text-gray-500">{set.cards.length} cards • {set.subject}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Subjects Preview */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Subjects</h2>
          <div className="grid grid-cols-2 gap-3">
            {subjects.slice(0, 4).map((subject) => (
              <Card
                key={subject.id}
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => navigate(`/subjects/${subject.name}`)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{subject.icon}</span>
                    <div>
                      <p className="font-medium text-sm text-gray-900">{subject.name}</p>
                      <p className="text-xs text-gray-500">{subject.setCount} sets</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </MobileLayout>
  );
}
