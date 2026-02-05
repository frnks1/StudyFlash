import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useFlashcards } from "@/context/FlashcardContext";
import { MobileLayout } from "@/components/mobile/MobileLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import { User, LogOut, BookOpen, Award, Edit2, Check, X } from "lucide-react";

export function ProfilePage() {
  const { user, logout } = useAuth();
  const { sets } = useFlashcards();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.name || "");

  const totalCards = sets.reduce((acc, set) => acc + set.cards.length, 0);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleSaveName = () => {
    // In a real app, this would update the user's name in the backend
    if (user) {
      const updatedUser = { ...user, name: editName };
      localStorage.setItem("studyflash_user", JSON.stringify(updatedUser));
    }
    setIsEditing(false);
  };

  return (
    <MobileLayout>
      <div className="p-4 space-y-6">
        {/* Profile Header */}
        <div className="pt-2 text-center">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mx-auto mb-4">
            <User className="w-12 h-12 text-white" />
          </div>
          {isEditing ? (
            <div className="flex items-center justify-center gap-2 mb-2">
              <Input
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="max-w-[200px] text-center"
              />
              <Button size="icon" variant="ghost" onClick={handleSaveName}>
                <Check className="w-4 h-4 text-green-600" />
              </Button>
              <Button size="icon" variant="ghost" onClick={() => setIsEditing(false)}>
                <X className="w-4 h-4 text-red-600" />
              </Button>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2 mb-2">
              <h1 className="text-2xl font-bold text-gray-900">{user?.name}</h1>
              <Button size="icon" variant="ghost" onClick={() => setIsEditing(true)}>
                <Edit2 className="w-4 h-4 text-gray-400" />
              </Button>
            </div>
          )}
          <p className="text-gray-500">{user?.email}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <BookOpen className="w-8 h-8 mx-auto mb-2 text-blue-500" />
              <p className="text-2xl font-bold text-gray-900">{sets.length}</p>
              <p className="text-sm text-gray-500">Flashcard Sets</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Award className="w-8 h-8 mx-auto mb-2 text-purple-500" />
              <p className="text-2xl font-bold text-gray-900">{totalCards}</p>
              <p className="text-sm text-gray-500">Total Cards</p>
            </CardContent>
          </Card>
        </div>

        {/* Account Info */}
        <Card>
          <CardContent className="p-4 space-y-4">
            <h2 className="font-semibold text-gray-900">Account Information</h2>
            <div className="space-y-3">
              <div>
                <Label className="text-gray-500 text-xs">Email</Label>
                <p className="text-gray-900">{user?.email}</p>
              </div>
              <div>
                <Label className="text-gray-500 text-xs">Member Since</Label>
                <p className="text-gray-900">
                  {user?.createdAt
                    ? new Date(user.createdAt).toLocaleDateString("en-US", {
                        month: "long",
                        year: "numeric",
                      })
                    : "N/A"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Logout */}
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="outline" className="w-full text-red-600 border-red-200 hover:bg-red-50">
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Sign out?</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to sign out of your account?
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleLogout}>Sign Out</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </MobileLayout>
  );
}
