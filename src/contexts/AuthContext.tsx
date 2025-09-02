import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  isSuperuser: boolean;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  isLoading: boolean;
  switchUserRole: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demonstration
const MOCK_USERS = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@example.com',
    isSuperuser: true,
    avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff',
  },
  {
    id: '2',
    name: 'John Doe',
    email: 'john@example.com',
    isSuperuser: false,
    avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=10B981&color=fff',
  },
];

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for user in localStorage on initial load
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    // In a real app, this would be an API call
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Find user by email (in a real app, this would be an API call)
      const foundUser = MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
      
      if (foundUser) {
        // In a real app, verify password on the server
        // For demo, any password works
        setUser(foundUser);
        localStorage.setItem('user', JSON.stringify(foundUser));
        return; // Success
      }
      
      // If we get here, no user was found
      throw new Error('Invalid email or password');
      
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const loginWithGoogle = async () => {
    setIsLoading(true);
    try {
      // Simulate Google OAuth flow
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In a real app, this would be handled by Google OAuth
      // For demo, we'll use a prompt to select a user
      const selectedEmail = window.prompt(
        'For demo: Enter email (admin@example.com or john@example.com)'
      );
      
      if (!selectedEmail) {
        throw new Error('Login cancelled');
      }
      
      const googleUser = MOCK_USERS.find(u => u.email.toLowerCase() === selectedEmail.toLowerCase());
      
      if (!googleUser) {
        throw new Error('No user found with that email');
      }
      
      setUser(googleUser);
      localStorage.setItem('user', JSON.stringify(googleUser));
      
    } catch (error) {
      console.error('Google login failed:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const switchUserRole = () => {
    if (user) {
      const updatedUser = { ...user, isSuperuser: !user.isSuperuser };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        loginWithGoogle,
        logout,
        isAuthenticated: !!user,
        isLoading,
        switchUserRole,
      }}
    >
      {!isLoading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
