/*
 * Warranty compone la experiencia de una página completa combinando hooks, datos locales y componentes de UI.
 * Consulta react-router-dom para leer parámetros o redirigir según la navegación actual.
 * Refuerza la comunicación visual con iconografía proveniente de Lucide.
 */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Shield } from "lucide-react";
import Header from "@/components/Header";
import { useCurrency } from "@/hooks/useCurrency";

// Punto de entrada de Warranty: coordina hooks, datos y JSX propios de esta vista.
const Warranty = () => {
  const navigate = useNavigate();
  const [selectedWarranty, setSelectedWarranty] = useState<string>("");
  const { formatPrice } = useCurrency();

  const warranties = [
    { id: "12", months: 12, price: 299, monthly: 25 },
    { id: "18", months: 18, price: 449, monthly: 37, recommended: true },
    { id: "24", months: 24, price: 599, monthly: 50 },
  ];

  const handleContinue = () => {
    navigate("/shipping");
  };

  const handleSkip = () => {
    navigate("/shipping");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Agrega una protección</h1>
              <p className="text-sm text-muted-foreground">
                Garantía extendida para tu producto
              </p>
            </div>
          </div>

          <RadioGroup value={selectedWarranty} onValueChange={setSelectedWarranty}>
            <div className="space-y-3">
              {warranties.map((warranty) => (
                <div key={warranty.id} className="relative">
                  <Label
                    htmlFor={`warranty-${warranty.id}`}
                    className="flex items-start gap-3 p-4 border rounded-lg cursor-pointer hover:bg-accent transition-colors"
                  >
                    <RadioGroupItem 
                      value={warranty.id} 
                      id={`warranty-${warranty.id}`}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold">
                          Garantía {warranty.months} meses
                        </span>
                        {warranty.recommended && (
                          <Badge className="bg-success text-success-foreground">
                            Recomendado
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        Protección completa contra defectos de fabricación
                      </p>
                      <p className="text-sm font-semibold">
                        {formatPrice(warranty.price)} o {warranty.months}x {formatPrice(warranty.monthly)}/mes sin intereses
                      </p>
                    </div>
                  </Label>
                </div>
              ))}
            </div>
          </RadioGroup>

          <div className="flex gap-3 mt-6">
            <Button
              variant="outline"
              className="flex-1"
              onClick={handleSkip}
            >
              No, gracias
            </Button>
            <Button
              className="flex-1 bg-secondary text-secondary-foreground hover:bg-secondary/90"
              onClick={handleContinue}
              disabled={!selectedWarranty}
            >
              Agregar
            </Button>
          </div>
        </Card>
      </main>
    </div>
  );
};

export default Warranty;
