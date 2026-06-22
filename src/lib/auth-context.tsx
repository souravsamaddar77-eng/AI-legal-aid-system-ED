'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';

interface User {
  id: string;
  email: string;
  username: string;
  fullName?: string;
  phoneNumber?: string;
  isActive: boolean;
  isVerified: boolean;
  role: string;
}

interface AuthContextType {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  login: (accessToken: string, refreshToken: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [refreshToken, setRefreshToken] = useState<string | null>(null);

  useEffect(() => {
    // Check for tokens in localStorage on startup
    const storedAccessToken = localStorage.getItem('accessToken');
    const storedRefreshToken = localStorage.getItem('refreshToken');

    if (storedAccessToken && storedRefreshToken) {
      try {
        const decoded: any = jwtDecode(storedAccessToken);
        // Check if token is expired
        if (decoded.exp * 1000 > Date.now()) {
          setAccessToken(storedAccessToken);
          setRefreshToken(storedRefreshToken);

          setUser({
            id: decoded.sub,
            email: decoded.email || '',
            username: decoded.username || '',
            fullName: decoded.full_name,
            phoneNumber: decoded.phone_number,
            isActive: true,
            isVerified: decoded.is_verified || false,
            role: decoded.role || 'user'
          });
        }
      } catch (error) {
        console.error('Failed to decode token', error);
        logout();
      }
    }
  }, []);

  const login = (accessToken: string, refreshToken: string) => {
    try {
      const decoded: any = jwtDecode(accessToken);
      setUser({
        id: decoded.sub,
        email: decoded.email || '',
        username: decoded.username || '',
        fullName: decoded.full_name,
        phoneNumber: decoded.phone_number,
        isActive: true,
        isVerified: decoded.is_verified || false,
        role: decoded.role || 'user'
      });

      setAccessToken(accessToken);
      setRefreshToken(refreshToken);

      // Store tokens in localStorage
      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('refreshToken', refreshToken);
    } catch (error) {
      console.error('Failed to decode token during login', error);
      throw new Error('Invalid token');
    }
  };

  const logout = () => {
    setUser(null);
    setAccessToken(null);
    setRefreshToken(null);

    // Remove tokens from localStorage
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  };

  const isAuthenticated = !!user && !!accessToken;

  const value = {
    user,
    accessToken,
    refreshToken,
    login,
    logout,
    isAuthenticated
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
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