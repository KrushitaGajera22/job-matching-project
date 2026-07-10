import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { User } from "../types/auth";
import { clearAuth, getToken, getUser } from "../utils/storage";
import { queryClient } from "../lib/queryClient";

type AuthContextType = {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  login: (token: string, user: User) => void;

  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

type Props = {
  children: ReactNode;
};

export function AuthProvider({ children }: Props) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const savedUser = getUser();

    const savedToken = getToken();

    if (savedUser && savedToken) {
      setUser(savedUser);

      setToken(savedToken);
    }
    setIsLoading(false);
  }, []);

  function login(token: string, user: User) {
    setToken(token);

    setUser(user);
  }

  function logout() {
    clearAuth();

    setUser(null);

    setToken(null);

    queryClient.clear();
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
