/*
 * Sirve como capa orquestadora que decide qué se renderiza y cómo responde a la interacción del usuario.
 * Consulta react-router-dom para leer parámetros o redirigir según la navegación actual.
 */
import { useLocation } from "react-router-dom";
import { useEffect } from "react";

// Punto de entrada de Not Found: coordina hooks, datos y JSX propios de esta vista.
const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-gray-600">Oops! Page not found</p>
        <a href="/" className="text-blue-500 underline hover:text-blue-700">
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
