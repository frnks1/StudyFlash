import { useFlashcards } from "@/context/FlashcardContext";
import { MobileLayout } from "@/components/mobile/MobileLayout";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate, useParams } from "react-router-dom";
import { ChevronLeft, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SubjectsPage() {
  const { subjects, getSetsBySubject } = useFlashcards();
  const navigate = useNavigate();
  const { subjectName } = useParams();

  if (subjectName) {
    const sets = getSetsBySubject(subjectName);
    const subject = subjects.find(s => s.name === subjectName);

    return (
      <MobileLayout>
        <div className="p-4 space-y-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => navigate("/subjects")}>
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-2">
              <span className="text-2xl">{subject?.icon}</span>
              <h1 className="text-xl font-bold text-gray-900">{subjectName}</h1>
            </div>
          </div>

          {sets.length === 0 ? (
            <Card className="bg-gray-50 border-dashed">
              <CardContent className="p-6 text-center">
                <BookOpen className="w-12 h-12 mx-auto text-gray-300 mb-3" />
                <p className="text-gray-500">No sets in this subject</p>
                <Button
                  className="mt-4"
                  onClick={() => navigate("/create", { state: { subject: subjectName } })}
                >
                  Create First Set
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {sets.map((set) => (
                <Card
                  key={set.id}
                  className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => navigate(`/set/${set.id}`)}
                >
                  <CardContent className="p-4">
                    <h3 className="font-medium text-gray-900">{set.title}</h3>
                    <p className="text-sm text-gray-500 mt-1">
                      {set.cards.length} cards
                    </p>
                    {set.description && (
                      <p className="text-sm text-gray-400 mt-2 line-clamp-2">
                        {set.description}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </MobileLayout>
    );
  }

  return (
    <MobileLayout>
      <div className="p-4 space-y-4">
        <h1 className="text-2xl font-bold text-gray-900 pt-2">Subjects</h1>
        <div className="grid grid-cols-2 gap-3">
          {subjects.map((subject) => (
            <Card
              key={subject.id}
              className={`cursor-pointer hover:shadow-md transition-all ${subject.color} bg-opacity-10 hover:bg-opacity-20`}
              onClick={() => navigate(`/subjects/${subject.name}`)}
            >
              <CardContent className="p-4">
                <div className="text-4xl mb-2">{subject.icon}</div>
                <h3 className="font-semibold text-gray-900">{subject.name}</h3>
                <p className="text-sm text-gray-500">{subject.setCount} sets</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </MobileLayout>
  );
}
