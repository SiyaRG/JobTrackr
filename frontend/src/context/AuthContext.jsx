import { createContext, useContext, useState, useEffect } from 'react';
import { mockUsers } from '../utils/mockData';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for stored auth data
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Mock login - in real app, this would call the API
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Simulate finding user
    const foundUser = Object.values(mockUsers).find((u) => u.email === email);
    
    if (foundUser && password === 'password') {
      const mockToken = `mock_token_${Date.now()}`;
      setToken(mockToken);
      setUser(foundUser);
      localStorage.setItem('token', mockToken);
      localStorage.setItem('user', JSON.stringify(foundUser));
      return { success: true, user: foundUser };
    }

    throw new Error('Invalid email or password');
  };

  const register = async (userData) => {
    // Mock registration
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const newUser = {
      id: Date.now(),
      ...userData,
      createdAt: new Date().toISOString(),
    };

    const mockToken = `mock_token_${Date.now()}`;
    setToken(mockToken);
    setUser(newUser);
    localStorage.setItem('token', mockToken);
    localStorage.setItem('user', JSON.stringify(newUser));
    return { success: true, user: newUser };
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const value = {
    user,
    token,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!token && !!user,
    isJobSeeker: user?.role === 'job_seeker',
    isEmployer: user?.role === 'employer',
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

