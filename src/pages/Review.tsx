/*
 * Review compone la experiencia de una página completa combinando hooks, datos locales y componentes de UI.
 * Consulta react-router-dom para leer parámetros o redirigir según la navegación actual.
 * Refuerza la comunicación visual con iconografía proveniente de Lucide.
 */
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Edit2, CheckCircle2 } from "lucide-react";
import Header from "@/components/Header";
import { useCart } from "@/contexts/CartContext";
import { useCurrency } from "@/hooks/useCurrency";

// Punto de entrada de Review: coordina hooks, datos y JSX propios de esta vista.
const Review = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { selectedItemsForCheckout, cartItems } = useCart();
  const paymentMethod = location.state?.paymentMethod || "card";
  const { formatPrice } = useCurrency();

  // Fallback: si no hay selección explícita, usar todo el carrito
  const items = selectedItemsForCheckout.length > 0 ? selectedItemsForCheckout : cartItems;
  const hasProducts = items.length > 0;

  const subtotal = hasProducts ? items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  ) : 0;
  const shipping = 0; // Gratis
  const warranty = hasProducts ? subtotal * 0.01 : 0; // 1% del subtotal
  const total = subtotal + shipping + warranty;

  const handleConfirm = () => {
    // Limpiar los productos seleccionados después de confirmar
    localStorage.removeItem('selectedItemsForCheckout');
    navigate("/payment-instructions", { state: { paymentMethod } });
  };

  if (!hasProducts) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-8 max-w-2xl">
          <Card className="p-8 text-center">
            <h1 className="text-2xl font-bold mb-4">No hay productos para revisar</h1>
            <p className="text-muted-foreground mb-6">
              Por favor, selecciona productos en tu carrito antes de continuar.
            </p>
            <Button onClick={() => navigate("/cart")}>
              Volver al carrito
            </Button>
          </Card>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <h1 className="text-2xl font-bold mb-6">Revisa y confirma tu compra</h1>

        <div className="space-y-4">
          {/* Product Summary */}
          {items.map((item) => (
            <Card key={item.id} className="p-6">
              <div className="flex gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded"
                />
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">{item.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    Cantidad: {item.quantity}
                  </p>
                  <p className="text-lg font-bold">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              </div>
            </Card>
          ))}

          {/* Delivery Info */}
          <Card className="p-6">
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-semibold">Entrega</h3>
              <Button variant="ghost" size="sm" className="gap-1 h-auto p-0">
                <Edit2 className="h-3 w-3" />
                <span className="text-xs">Editar</span>
              </Button>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-success" />
                <span>Envío a domicilio - Gratis</span>
              </div>
              <p className="text-muted-foreground">
                Calle Reforma 123, Col. Centro
              </p>
              <p className="text-muted-foreground">
                Entrega: Mañana, Miércoles 7 de noviembre
              </p>
            </div>
          </Card>

          {/* Payment Info */}
          <Card className="p-6">
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-semibold">Método de pago</h3>
              <Button variant="ghost" size="sm" className="gap-1 h-auto p-0" onClick={() => navigate('/payment')}>
                <Edit2 className="h-3 w-3" />
                <span className="text-xs">Editar</span>
              </Button>
            </div>
            <p className="text-sm">
              {paymentMethod === "spei" ? "Transferencia SPEI" : 
               paymentMethod.startsWith("saved-card-") ? "Tarjeta •••• 4242" : 
               "Tarjeta de pago"}
            </p>
          </Card>

          {/* Price Summary */}
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Resumen de compra</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  Productos ({items.reduce((sum, item) => sum + item.quantity, 0)})
                </span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Envío</span>
                <span className="text-success">Gratis</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Garantía extendida</span>
                <span>{formatPrice(warranty)}</span>
              </div>
              <Separator className="my-3" />
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
          </Card>

          {/* Billing Info Notice */}
          <Card className="p-4 bg-accent/50">
            <p className="text-sm">
              ¿Necesitas factura?{" "}
              <a href="#" className="text-secondary hover:underline font-semibold">
                Ingresa tus datos fiscales
              </a>
            </p>
          </Card>

          <Button
            className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 h-12 text-base"
            onClick={handleConfirm}
          >
            Confirmar compra
          </Button>

          <p className="text-xs text-center text-muted-foreground">
            Al confirmar tu compra, aceptas los{" "}
            <a href="#" className="text-secondary hover:underline">
              términos y condiciones
            </a>
          </p>
        </div>
      </main>
    </div>
  );
};

export default Review;
