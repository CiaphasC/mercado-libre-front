/*
 * Cart Summary limita la lógica del checkout a un módulo aislado para poder iterar sobre la experiencia de compra.
 * Se apoya en react-router-dom para saber qué enlaces están activos y disparar navegación controlada.
 * Gestiona estado local para microinteracciones que no ameritan un store global.
 */
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { useCurrency } from "@/hooks/useCurrency";

interface CartSummaryProps {
  total: number;
  itemCount: number;
  selectedItems: any[];
}

const CartSummary = ({ total, itemCount, selectedItems }: CartSummaryProps) => {
  const [isShippingOpen, setIsShippingOpen] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { setSelectedItemsForCheckout } = useCart();
  const { formatPrice } = useCurrency();

  const handleContinue = () => {
    // Validar que hay productos seleccionados
    if (selectedItems.length === 0) {
      alert("Por favor selecciona al menos un producto");
      return;
    }
    
    // Guardar los productos seleccionados para el checkout
    console.log("Guardando productos seleccionados:", selectedItems);
    setSelectedItemsForCheckout(selectedItems);
    
    // Si ya está autenticado, ir directamente a warranty
    // Si no, ir a login con estado que indica que viene de checkout
    if (isAuthenticated) {
      navigate("/warranty");
    } else {
      navigate("/login", { state: { fromCheckout: true } });
    }
  };

  return (
    <div className="bg-card rounded-lg border p-6 space-y-4">
      <h2 className="text-lg font-semibold">Resumen de compra</h2>

      {itemCount > 0 && (
        <>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Productos ({itemCount})</span>
              <span className="line-through text-muted-foreground">{formatPrice(total * 1.05)}</span>
            </div>
            <span className="text-ml-blue-light font-bold">{formatPrice(total)}</span>
          </div>

          <Collapsible open={isShippingOpen} onOpenChange={setIsShippingOpen}>
            <CollapsibleTrigger asChild>
              <button className="w-full flex items-center justify-between text-sm text-ml-blue-light hover:underline">
                <span>¿Cuál es el costo de envío?</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${isShippingOpen ? 'rotate-180' : ''}`} />
              </button>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <div className="mt-2 text-sm text-muted-foreground">
                <p>El costo de envío se calculará en el siguiente paso según tu ubicación.</p>
              </div>
            </CollapsibleContent>
          </Collapsible>

          <div className="pt-2 border-t">
            <p className="text-xs text-ml-blue-light mb-2">Cupones (1 por aplicar)</p>
          </div>
        </>
      )}

      <div className="pt-2 border-t space-y-2">
        <div className="flex justify-between items-center">
          <span className="font-semibold">Total</span>
          <span className="text-2xl font-bold">{formatPrice(total)}</span>
        </div>

        <Button 
          className="w-full bg-ml-blue-light hover:bg-ml-blue-light/90 text-white"
          size="lg"
          disabled={total === 0 || itemCount === 0}
          onClick={handleContinue}
        >
          Continuar compra
        </Button>
      </div>
    </div>
  );
};

export default CartSummary;
