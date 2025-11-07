/*
 * Card Form compone la experiencia de una página completa combinando hooks, datos locales y componentes de UI.
 * Consulta react-router-dom para leer parámetros o redirigir según la navegación actual.
 * Administra estado local para microinteracciones que no ameritan store global.
 */
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import Header from "@/components/Header";
import { useAuth } from "@/contexts/AuthContext";
import Cards from "react-19-credit-card";
import "react-19-credit-card/dist/es/index.css";

// Punto de entrada de Card Form: coordina hooks, datos y JSX propios de esta vista.
const CardForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const cardType = location.state?.cardType || "new-credit";

  const [cardData, setCardData] = useState({
    number: "",
    name: "",
    expiry: "",
    cvc: "",
  });
  const [focused, setFocused] = useState<"" | "number" | "name" | "expiry" | "cvc">("");
  const [saveCard, setSaveCard] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    let formattedValue = value;
    
    // Formatear número de tarjeta
    if (name === "number") {
      formattedValue = value.replace(/\s/g, "").replace(/(\d{4})/g, "$1 ").trim();
      if (formattedValue.length > 19) return;
    }
    
    // Formatear fecha de vencimiento
    if (name === "expiry") {
      formattedValue = value.replace(/\D/g, "");
      if (formattedValue.length >= 2) {
        formattedValue = formattedValue.slice(0, 2) + "/" + formattedValue.slice(2, 4);
      }
      if (formattedValue.length > 5) return;
    }
    
    // Limitar CVV
    if (name === "cvc" && value.length > 4) return;
    
    setCardData({ ...cardData, [name]: formattedValue });
  };

  const handleSubmit = () => {
    if (saveCard && user) {
      const existingCards = JSON.parse(localStorage.getItem(`cards_${user.email}`) || "[]");
      const lastFour = cardData.number.replace(/\s/g, "").slice(-4);
      existingCards.push({ lastFour, type: cardType });
      localStorage.setItem(`cards_${user.email}`, JSON.stringify(existingCards));
    }
    navigate("/review");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <Card className="p-6">
          <h1 className="text-2xl font-bold mb-6">
            {cardType === "new-debit" ? "Tarjeta de débito" : "Tarjeta de crédito"}
          </h1>

          <div className="mb-8 flex justify-center">
            <Cards
              number={cardData.number}
              name={cardData.name}
              expiry={cardData.expiry}
              cvc={cardData.cvc}
              focused={focused}
            />
          </div>

          <div className="space-y-4">
            <div>
              <Label htmlFor="number">Número de tarjeta</Label>
              <Input
                id="number"
                name="number"
                placeholder="1234 5678 9012 3456"
                value={cardData.number}
                onChange={handleInputChange}
                onFocus={() => setFocused("number")}
              />
            </div>

            <div>
              <Label htmlFor="name">Nombre del titular</Label>
              <Input
                id="name"
                name="name"
                placeholder="NOMBRE APELLIDO"
                value={cardData.name}
                onChange={handleInputChange}
                onFocus={() => setFocused("name")}
                style={{ textTransform: "uppercase" }}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="expiry">Vencimiento</Label>
                <Input
                  id="expiry"
                  name="expiry"
                  placeholder="MM/AA"
                  value={cardData.expiry}
                  onChange={handleInputChange}
                  onFocus={() => setFocused("expiry")}
                />
              </div>
              <div>
                <Label htmlFor="cvc">Código de seguridad</Label>
                <Input
                  id="cvc"
                  name="cvc"
                  placeholder="123"
                  value={cardData.cvc}
                  onChange={handleInputChange}
                  onFocus={() => setFocused("cvc")}
                />
              </div>
            </div>

            <div className="flex items-center space-x-2 pt-2">
              <Checkbox
                id="save-card"
                checked={saveCard}
                onCheckedChange={(checked) => setSaveCard(checked as boolean)}
              />
              <Label
                htmlFor="save-card"
                className="text-sm font-normal cursor-pointer"
              >
                Guardar tarjeta para futuros pagos
              </Label>
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => navigate(-1)}
            >
              Volver
            </Button>
            <Button
              className="flex-1 bg-secondary text-secondary-foreground hover:bg-secondary/90"
              onClick={handleSubmit}
              disabled={!cardData.number || !cardData.name || !cardData.expiry || !cardData.cvc}
            >
              Continuar
            </Button>
          </div>
        </Card>
      </main>
    </div>
  );
};

export default CardForm;
