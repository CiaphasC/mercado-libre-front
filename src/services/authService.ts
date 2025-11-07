/*
 * Mantiene aisladas las reglas de negocio para que el resto del código permanezca enfocado en la UI.
 * Se apoya en los contextos y utilidades definidos en src para evitar duplicar lógica.
 */
import usersData from "@/data/users.json";

export interface User {
  id: string;
  email: string;
  createdAt: string;
}

export interface AuthResponse {
  success: boolean;
  user?: User;
  error?: string;
}

// Punto de entrada de Auth Service: expone operaciones o utilidades reutilizables fuera de la UI.
const STORAGE_KEY = "auth_session";

export const authService = {
  // Login - Acepta cualquier usuario y contraseña
  login: async (email: string, password: string): Promise<AuthResponse> => {
    // Simular delay de red
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Validar formato básico de email
    if (!email || !email.includes('@')) {
      return {
        success: false,
        error: "Ingresa un email válido",
      };
    }

    if (!password || password.length < 3) {
      return {
        success: false,
        error: "La contraseña debe tener al menos 3 caracteres",
      };
    }

    // Crear usuario con cualquier credencial
    const userData: User = {
      id: Date.now().toString(),
      email: email,
      createdAt: new Date().toISOString(),
    };

    // Guardar sesión en localStorage
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));

    return {
      success: true,
      user: userData,
    };
  },

  // Register (para futuras implementaciones)
  register: async (email: string, password: string): Promise<AuthResponse> => {
    // Verificar si el usuario ya existe
    const existingUser = usersData.find((u) => u.email === email);

    if (existingUser) {
      return {
        success: false,
        error: "El usuario ya existe",
      };
    }

    const newUser: User = {
      id: Date.now().toString(),
      email,
      createdAt: new Date().toISOString(),
    };

    // En un sistema real, aquí se guardaría en la base de datos
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));

    return {
      success: true,
      user: newUser,
    };
  },

  // Logout
  logout: () => {
    localStorage.removeItem(STORAGE_KEY);
  },

  // Obtener sesión actual
  getSession: (): User | null => {
    const session = localStorage.getItem(STORAGE_KEY);
    if (!session) return null;

    try {
      return JSON.parse(session) as User;
    } catch {
      return null;
    }
  },

  // Verificar si hay sesión activa
  isAuthenticated: (): boolean => {
    return authService.getSession() !== null;
  },

  // Obtener nombre de usuario (antes del @)
  getUserName: (email: string): string => {
    return email.split("@")[0];
  },

  // Obtener inicial del usuario
  getUserInitial: (email: string): string => {
    return email.charAt(0).toUpperCase();
  },
};
