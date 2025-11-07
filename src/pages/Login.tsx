/*
 * Sirve como capa orquestadora que decide qué se renderiza y cómo responde a la interacción del usuario.
 * Consulta react-router-dom para leer parámetros o redirigir según la navegación actual.
 * Refuerza la comunicación visual con iconografía proveniente de Lucide.
 */
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Shield, ChevronRight, User } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";

// Punto de entrada de Login: coordina hooks, datos y JSX propios de esta vista.
const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated, isLoading: authLoading } = useAuth();
  const { toast } = useToast();
  const [step, setStep] = useState<"email" | "password">("email");
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Obtener de dónde viene el usuario (si viene del flujo de compra)
  const fromCheckout = location.state?.fromCheckout || false;

  // Manejar redirección si ya está autenticado usando useEffect
  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      if (fromCheckout) {
        navigate("/warranty", { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    }
  }, [isAuthenticated, authLoading, fromCheckout, navigate]);

  // Mostrar loading mientras se verifica la autenticación
  if (authLoading) {
    return null;
  }

  const handleContinue = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (step === "email" && emailOrPhone) {
      setStep("password");
    } else if (step === "password" && password) {
      setIsLoading(true);
      
      try {
        const result = await login(emailOrPhone, password);
        
        if (result.success) {
          toast({
            title: "Sesión iniciada",
            description: "Bienvenido de vuelta",
          });
          
          // Si viene del flujo de compra, ir a warranty
          // Si no, ir a la página de inicio
          if (fromCheckout) {
            navigate("/warranty");
          } else {
            navigate("/");
          }
        } else {
          toast({
            title: "Error",
            description: result.error || "Credenciales incorrectas",
            variant: "destructive",
          });
        }
      } catch (error) {
        toast({
          title: "Error",
          description: "Ocurrió un error al iniciar sesión",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleChangeAccount = () => {
    setStep("email");
    setPassword("");
  };

  const handleGoogleSignIn = () => {
    // Implementar inicio de sesión con Google
    console.log("Iniciar sesión con Google");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8 md:py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
            {/* Left side - Title */}
            <div className="text-center md:text-left">
              {step === "email" ? (
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-normal text-foreground">
                  Ingresa tu e-mail o teléfono para iniciar sesión
                </h1>
              ) : (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground uppercase tracking-wide">
                      INICIO DE SESIÓN
                    </p>
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-normal text-foreground leading-tight">
                      Elige un método de verificación para iniciar sesión
                    </h1>
                  </div>
                  
                  {/* User Info Card */}
                  <div className="inline-flex items-center gap-4 bg-background rounded-2xl pl-2 pr-6 py-2 border-2 border-border/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:border-ml-blue/30">
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-ml-blue to-ml-blue-light flex items-center justify-center shadow-md">
                      <User className="h-6 w-6 text-white" />
                    </div>
                    <div className="text-left">
                      <p className="text-base font-semibold text-foreground mb-0.5">
                        {emailOrPhone}
                      </p>
                      <button
                        type="button"
                        onClick={handleChangeAccount}
                        className="text-sm text-ml-blue hover:text-ml-blue/80 font-medium transition-colors"
                      >
                        Cambiar cuenta
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right side - Form */}
            <div className="w-full max-w-md mx-auto">
              {step === "email" ? (
                <>
                  <form onSubmit={handleContinue} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="emailOrPhone" className="text-sm text-muted-foreground">
                        E-mail o teléfono
                      </Label>
                      <Input
                        id="emailOrPhone"
                        type="text"
                        value={emailOrPhone}
                        onChange={(e) => setEmailOrPhone(e.target.value)}
                        className="h-12 border-2 border-ml-blue focus:border-ml-blue rounded-md"
                        required
                      />
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full h-12 bg-ml-blue hover:bg-ml-blue/90 text-white rounded-md font-medium"
                    >
                      Continuar
                    </Button>
                  </form>

                  <div className="mt-4 text-center">
                    <a href="#" className="text-ml-blue hover:underline text-sm">
                      Crear cuenta
                    </a>
                  </div>

                  {/* Divider */}
                  <div className="flex items-center gap-4 my-6">
                    <div className="flex-1 border-t border-border"></div>
                    <span className="text-muted-foreground text-sm">o</span>
                    <div className="flex-1 border-t border-border"></div>
                  </div>

                  {/* Google Sign In Button */}
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full h-12 border-2 rounded-md font-medium flex items-center justify-center gap-3 hover:bg-accent"
                    onClick={handleGoogleSignIn}
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                    <span className="text-foreground">Iniciar sesión con Google</span>
                  </Button>

                  {/* Bottom Links */}
                  <div className="mt-8 space-y-3">
                    <button
                      type="button"
                      className="flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm group"
                      onClick={() => console.log("Security help")}
                    >
                      <Shield className="h-5 w-5" />
                      <span>Tengo un problema de seguridad</span>
                      <ChevronRight className="h-4 w-4 ml-auto group-hover:translate-x-1 transition-transform" />
                    </button>
                    
                    <a href="#" className="block text-ml-blue hover:underline text-sm">
                      Necesito ayuda
                    </a>
                  </div>
                </>
              ) : (
                <>
                  {/* Password Step */}
                  <form onSubmit={handleContinue} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="password" className="text-sm text-muted-foreground">
                        Contraseña
                      </Label>
                      <Input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="h-12 border-2 border-ml-blue focus:border-ml-blue rounded-md"
                        placeholder="Ingresa tu contraseña"
                        required
                        autoFocus
                      />
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full h-12 bg-ml-blue hover:bg-ml-blue/90 text-white rounded-md font-medium"
                      disabled={isLoading}
                    >
                      {isLoading ? "Iniciando sesión..." : "Iniciar sesión"}
                    </Button>
                  </form>

                  <div className="mt-4 text-center">
                    <a href="#" className="text-ml-blue hover:underline text-sm">
                      ¿Olvidaste tu contraseña?
                    </a>
                  </div>

                  {/* Divider */}
                  <div className="flex items-center gap-4 my-6">
                    <div className="flex-1 border-t border-border"></div>
                    <span className="text-muted-foreground text-sm">o</span>
                    <div className="flex-1 border-t border-border"></div>
                  </div>

                  {/* Other verification methods */}
                  <div className="space-y-3">
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full h-12 border-2 rounded-md font-medium hover:bg-accent"
                    >
                      Recibir un código por correo electrónico
                    </Button>
                    
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full h-12 border-2 rounded-md font-medium hover:bg-accent"
                    >
                      Recibir un código por SMS
                    </Button>
                  </div>

                  {/* Bottom Links */}
                  <div className="mt-8 space-y-3">
                    <button
                      type="button"
                      className="flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm group"
                      onClick={() => console.log("Security help")}
                    >
                      <Shield className="h-5 w-5" />
                      <span>Tengo un problema de seguridad</span>
                      <ChevronRight className="h-4 w-4 ml-auto group-hover:translate-x-1 transition-transform" />
                    </button>
                    
                    <a href="#" className="block text-ml-blue hover:underline text-sm">
                      Necesito ayuda
                    </a>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Login;
