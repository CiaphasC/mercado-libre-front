/*
 * Empty Cart se encarga de la presentación del flujo de carrito, controlando cantidades y precios sin mezclar otras vistas.
 * Se apoya en react-router-dom para saber qué enlaces están activos y disparar navegación controlada.
 * Incorpora el set de iconos de Lucide para mantener SVGs limpios y consistentes.
 */
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const EmptyCart = () => {
  const navigate = useNavigate();

  return (
    <main className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <div className="bg-card rounded-lg border p-8 md:p-12 text-center">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
              <ShoppingCart className="w-10 h-10 text-muted-foreground" />
            </div>
          </div>
          
          <h2 className="text-2xl font-bold mb-3">
            Agrega productos y consigue envío gratis.
          </h2>
          
          <p className="text-muted-foreground mb-6">
            Para obtener envío gratis suma productos de un mismo vendedor.
          </p>
          
          <Button 
            variant="link" 
            className="text-ml-blue-light"
            onClick={() => navigate("/")}
          >
            Descubrir productos
          </Button>
        </div>
      </div>
    </main>
  );
};

export default EmptyCart;
