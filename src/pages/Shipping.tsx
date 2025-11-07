/*
 * Shipping compone la experiencia de una página completa combinando hooks, datos locales y componentes de UI.
 * Consulta react-router-dom para leer parámetros o redirigir según la navegación actual.
 * Refuerza la comunicación visual con iconografía proveniente de Lucide.
 */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Truck, Package } from "lucide-react";
import Header from "@/components/Header";
import { useDeliveryDates } from "@/hooks/useDeliveryDates";

// Punto de entrada de Shipping: coordina hooks, datos y JSX propios de esta vista.
const Shipping = () => {
  const navigate = useNavigate();
  const [shippingMethod, setShippingMethod] = useState("home");
  const { deliveryDates } = useDeliveryDates();
  const [selectedDate, setSelectedDate] = useState(deliveryDates[0].id);

  const handleContinue = () => {
    navigate("/payment");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="text-xl font-bold mb-4">Forma de entrega</h2>
            
            <RadioGroup value={shippingMethod} onValueChange={setShippingMethod}>
              <div className="space-y-3">
                <Label
                  htmlFor="home"
                  className="flex items-start gap-3 p-4 border rounded-lg cursor-pointer hover:bg-accent transition-colors"
                >
                  <RadioGroupItem value="home" id="home" className="mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Truck className="h-5 w-5" />
                      <span className="font-semibold">Envío a domicilio</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Calle Reforma 123, Col. Centro
                    </p>
                    <p className="text-sm font-semibold text-success mt-1">
                      Gratis
                    </p>
                  </div>
                </Label>

                <Label
                  htmlFor="pickup"
                  className="flex items-start gap-3 p-4 border rounded-lg cursor-pointer hover:bg-accent transition-colors"
                >
                  <RadioGroupItem value="pickup" id="pickup" className="mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Package className="h-5 w-5" />
                      <span className="font-semibold">Retiro en punto</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Elige un punto de retiro cercano
                    </p>
                    <p className="text-sm font-semibold text-success mt-1">
                      Gratis
                    </p>
                  </div>
                </Label>
              </div>
            </RadioGroup>
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-bold mb-4">Fecha de entrega</h2>
            
            <RadioGroup value={selectedDate} onValueChange={setSelectedDate}>
              <div className="space-y-3">
                {deliveryDates.map((date) => (
                  <Label
                    key={date.id}
                    htmlFor={`date-${date.id}`}
                    className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-accent transition-colors"
                  >
                    <RadioGroupItem value={date.id} id={`date-${date.id}`} />
                    <div>
                      <p className="font-semibold">{date.label}</p>
                      <p className="text-sm text-muted-foreground">{date.date}</p>
                    </div>
                  </Label>
                ))}
              </div>
            </RadioGroup>
          </Card>

          <Button
            className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90"
            onClick={handleContinue}
          >
            Continuar
          </Button>
        </div>
      </main>
    </div>
  );
};

export default Shipping;
