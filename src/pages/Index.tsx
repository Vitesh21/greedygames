import { useState } from "react";
import { LoginPage } from "@/components/auth/LoginPage";
import { Dashboard } from "@/components/Dashboard";

const Index = () => {
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  const handleLogin = (email: string) => {
    // Mock user data based on email
    const mockUser = {
      name: email === "user@greedygame.com" ? "Fawaz" : email.split('@')[0],
      email: email
    };
    setUser(mockUser);
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (user) {
    return <Dashboard user={user} onLogout={handleLogout} />;
  }

  return <LoginPage onLogin={handleLogin} />;
};

export default Index;
