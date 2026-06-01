import React, { createContext, useContext, useState, useEffect } from 'react';

export interface User {
  name: string;
  email: string;
  avatar: string;
  savingsBalance: number; // Idle cash in savings account
}

interface AuthContextType {
  user: User | null;
  login: (name: string, email: string) => Promise<void>;
  signup: (name: string, email: string) => Promise<void>;
  logout: () => void;
  updateSavingsBalance: (amount: number) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('auth_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('auth_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('auth_user');
    }
  }, [user]);

  const login = async (name: string, email: string) => {
    // Simulate API delay
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        const initials = name
          .split(' ')
          .map((n) => n[0])
          .join('')
          .toUpperCase()
          .slice(0, 2);
        
        setUser({
          name,
          email,
          avatar: initials || 'U',
          savingsBalance: 500000, // Starts with ₹5 Lakhs idle cash in savings
        });
        resolve();
      }, 1500);
    });
  };

  const signup = async (name: string, email: string) => {
    return login(name, email);
  };

  const logout = () => {
    setUser(null);
  };

  const updateSavingsBalance = (amount: number) => {
    setUser((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        savingsBalance: Math.max(0, prev.savingsBalance + amount),
      };
    });
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, updateSavingsBalance }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
