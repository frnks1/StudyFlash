import { createContext, useContext, useState, ReactNode } from "react";
import { User } from "@/types/flashcard";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem("studyflash_user");
    return stored ? JSON.parse(stored) : null;
  });

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate login - in production, this would call an API
    if (email && password.length >= 6) {
      const userData: User = {
        id: crypto.randomUUID(),
        name: email.split("@")[0],
        email,
        createdAt: new Date(),
      };
      setUser(userData);
      localStorage.setItem("studyflash_user", JSON.stringify(userData));
      return true;
    }
    return false;
  };

  const register = async (
    name: string,
    email: string,
    password: string
  ): Promise<boolean> => {
    // Simulate registration
    if (name && email && password.length >= 6) {
      const userData: User = {
        id: crypto.randomUUID(),
        name,
        email,
        createdAt: new Date(),
      };
      setUser(userData);
      localStorage.setItem("studyflash_user", JSON.stringify(userData));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("studyflash_user");
  };

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: !!user, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
