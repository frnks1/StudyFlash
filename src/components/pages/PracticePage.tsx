import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useFlashcards } from "@/context/FlashcardContext";
import { MobileLayout } from "@/components/mobile/MobileLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ChevronLeft, RotateCcw, Check, X, Trophy, RefreshCw } from "lucide-react";

export function PracticePage() {
  const { setId } = useParams();
  const navigate = useNavigate();
  const { getSetById } = useFlashcards();

  const set = getSetById(setId || "");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [knownCards, setKnownCards] = useState<string[]>([]);
  const [unknownCards, setUnknownCards] = useState<string[]>([]);
  const [isComplete, setIsComplete] = useState(false);

  if (!set || set.cards.length === 0) {
    return (
      <MobileLayout showNav={false}>
        <div className="p-4">
          <Button variant="ghost" onClick={() => navigate(-1)}>
            <ChevronLeft className="w-5 h-5 mr-2" />
            Back
          </Button>
          <div className="text-center mt-10">
            <p className="text-gray-500">No cards to practice</p>
          </div>
        </div>
      </MobileLayout>
    );
  }

  const currentCard = set.cards[currentIndex];
  const progress = ((knownCards.length + unknownCards.length) / set.cards.length) * 100;

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleKnow = () => {
    setKnownCards([...knownCards, currentCard.id]);
    goToNext();
  };

  const handleDontKnow = () => {
    setUnknownCards([...unknownCards, currentCard.id]);
    goToNext();
  };

  const goToNext = () => {
    setIsFlipped(false);
    if (currentIndex + 1 >= set.cards.length) {
      setIsComplete(true);
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const restart = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setKnownCards([]);
    setUnknownCards([]);
    setIsComplete(false);
  };

  if (isComplete) {
    const percentage = Math.round((knownCards.length / set.cards.length) * 100);
    return (
      <MobileLayout showNav={false}>
        <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex flex-col items-center justify-center p-6 text-white">
          <div className="text-center">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Trophy className="w-10 h-10" />
            </div>
            <h1 className="text-2xl font-bold mb-2">Practice Complete!</h1>
            <p className="text-white/80 mb-8">{set.title}</p>

            <div className="bg-white/20 rounded-2xl p-6 mb-8">
              <div className="text-5xl font-bold mb-2">{percentage}%</div>
              <p className="text-white/80">Cards mastered</p>
              <div className="flex justify-center gap-8 mt-4">
                <div className="text-center">
                  <div className="flex items-center gap-1 text-green-300">
                    <Check className="w-5 h-5" />
                    <span className="text-2xl font-bold">{knownCards.length}</span>
                  </div>
                  <p className="text-xs text-white/60">Known</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center gap-1 text-red-300">
                    <X className="w-5 h-5" />
                    <span className="text-2xl font-bold">{unknownCards.length}</span>
                  </div>
                  <p className="text-xs text-white/60">Review</p>
                </div>
              </div>
            </div>

            <div className="space-y-3 w-full">
              <Button
                className="w-full bg-white text-purple-600 hover:bg-gray-100"
                onClick={restart}
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Practice Again
              </Button>
              <Button
                variant="outline"
                className="w-full border-white text-white hover:bg-white/20"
                onClick={() => navigate(`/set/${set.id}`)}
              >
                Back to Set
              </Button>
            </div>
          </div>
        </div>
      </MobileLayout>
    );
  }

  return (
    <MobileLayout showNav={false}>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b p-4">
          <div className="flex items-center justify-between mb-3">
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <span className="text-sm text-gray-500">
              {currentIndex + 1} / {set.cards.length}
            </span>
            <Button variant="ghost" size="icon" onClick={restart}>
              <RotateCcw className="w-5 h-5" />
            </Button>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Card Area */}
        <div className="flex-1 flex flex-col items-center justify-center p-6">
          <div
            className="w-full max-w-sm perspective-1000 cursor-pointer"
            onClick={handleFlip}
          >
            <Card
              className={`relative transition-all duration-500 transform-style-3d min-h-[280px] ${
                isFlipped ? "rotate-y-180" : ""
              }`}
              style={{
                transformStyle: "preserve-3d",
                transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
              }}
            >
              {/* Front */}
              <CardContent
                className="absolute inset-0 backface-hidden flex flex-col items-center justify-center p-6 text-center"
                style={{ backfaceVisibility: "hidden" }}
              >
                <span className="text-xs uppercase tracking-wide text-gray-400 mb-2">
                  Question
                </span>
                <p className="text-xl font-medium text-gray-900">{currentCard.question}</p>
                <p className="text-sm text-gray-400 mt-4">Tap to flip</p>
              </CardContent>

              {/* Back */}
              <CardContent
                className="absolute inset-0 backface-hidden flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-blue-50 to-purple-50"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
              >
                <span className="text-xs uppercase tracking-wide text-gray-400 mb-2">
                  Answer
                </span>
                <p className="text-xl font-medium text-gray-900">{currentCard.answer}</p>
              </CardContent>
            </Card>
          </div>

          {/* Action Buttons */}
          {isFlipped && (
            <div className="flex gap-4 mt-8">
              <Button
                variant="outline"
                size="lg"
                className="flex-1 border-red-200 text-red-600 hover:bg-red-50"
                onClick={handleDontKnow}
              >
                <X className="w-5 h-5 mr-2" />
                Still Learning
              </Button>
              <Button
                size="lg"
                className="flex-1 bg-green-600 hover:bg-green-700"
                onClick={handleKnow}
              >
                <Check className="w-5 h-5 mr-2" />
                Got It!
              </Button>
            </div>
          )}

          {!isFlipped && (
            <p className="text-gray-400 text-sm mt-6">Tap the card to reveal the answer</p>
          )}
        </div>
      </div>
    </MobileLayout>
  );
}
