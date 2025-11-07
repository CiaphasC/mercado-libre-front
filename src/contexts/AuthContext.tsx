/*
 * Auth Context mantiene el estado global de su dominio y lo expone a través de React Context para evitar prop drilling.
 * Auth Context actúa como puente entre persistencia local y componentes que necesitan datos consistentes.
 */
import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { authService, User } from "@/services/authService";

// Provider de Auth Context: expone el valor global y orquesta la lógica compartida.
interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isLoading: boolean;
}

// Inicialización de AuthContext: define provider, valores por defecto y handlers globales.
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Verificar sesión al cargar
  useEffect(() => {
    const session = authService.getSession();
    if (session) {
      setUser(session);
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    const response = await authService.login(email, password);
    
    if (response.success && response.user) {
      setUser(response.user);
      return { success: true };
    }
    
    return { success: false, error: response.error };
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
