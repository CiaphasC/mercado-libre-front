/*
 * Payment compone la experiencia de una página completa combinando hooks, datos locales y componentes de UI.
 * Consulta react-router-dom para leer parámetros o redirigir según la navegación actual.
 * Refuerza la comunicación visual con iconografía proveniente de Lucide.
 */
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { CreditCard, Building2 } from "lucide-react";
import Header from "@/components/Header";
import { useAuth } from "@/contexts/AuthContext";
import oxxoLogo from "@/assets/oxxo-logo.png";
import bbvaLogo from "@/assets/bbva-logo.png";
import sevenElevenLogo from "@/assets/7eleven-logo.png";
import sorianaLogo from "@/assets/soriana-logo.png";
import santanderLogo from "@/assets/santander-logo.png";
import circlekLogo from "@/assets/circlek-logo.png";

// Punto de entrada de Payment: coordina hooks, datos y JSX propios de esta vista.
const Payment = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [paymentMethod, setPaymentMethod] = useState("");
  const [savedCards, setSavedCards] = useState<any[]>([]);

  useEffect(() => {
    if (user) {
      const cards = JSON.parse(localStorage.getItem(`cards_${user.email}`) || "[]");
      setSavedCards(cards);
    }
  }, [user]);

  const handlePaymentMethodChange = (value: string) => {
    setPaymentMethod(value);
  };

  const handleContinue = () => {
    if (paymentMethod.includes("store-")) {
      const storeId = paymentMethod.replace("store-", "");
      navigate("/payment-instructions", { state: { paymentMethod: storeId } });
    } else if (paymentMethod === "spei") {
      navigate("/payment-instructions", { state: { paymentMethod: "spei" } });
    } else if (paymentMethod === "new-debit" || paymentMethod === "new-credit") {
      navigate("/card-form", { state: { cardType: paymentMethod } });
    } else {
      navigate("/review", { state: { paymentMethod } });
    }
  };

  const stores = [
    { id: "oxxo", name: "OXXO", logo: oxxoLogo },
    { id: "bbva", name: "BBVA", logo: bbvaLogo },
    { id: "7eleven", name: "7-Eleven", logo: sevenElevenLogo },
    { id: "soriana", name: "Soriana", logo: sorianaLogo },
    { id: "santander", name: "Santander", logo: santanderLogo },
    { id: "circlek", name: "Circle K", logo: circlekLogo },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <Card className="p-6">
          <h1 className="text-2xl font-bold mb-6">Método de pago</h1>

          <RadioGroup value={paymentMethod} onValueChange={handlePaymentMethodChange}>
            <div className="space-y-4">
              {/* Saved Cards */}
              {savedCards.length > 0 && savedCards.map((card, index) => (
                <Label
                  key={index}
                  htmlFor={`saved-card-${index}`}
                  className="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:bg-accent transition-colors"
                >
                  <RadioGroupItem value={`saved-card-${index}`} id={`saved-card-${index}`} />
                  <CreditCard className="h-5 w-5" />
                  <div className="flex-1">
                    <p className="font-semibold">Tarjeta guardada</p>
                    <p className="text-sm text-muted-foreground">•••• {card.lastFour}</p>
                  </div>
                </Label>
              ))}

              {/* New Debit Card */}
              <Label
                htmlFor="new-debit"
                className="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:bg-accent transition-colors"
              >
                <RadioGroupItem value="new-debit" id="new-debit" />
                <CreditCard className="h-5 w-5" />
                <span className="font-semibold">Tarjeta de débito</span>
              </Label>

              {/* New Credit Card */}
              <Label
                htmlFor="new-credit"
                className="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:bg-accent transition-colors"
              >
                <RadioGroupItem value="new-credit" id="new-credit" />
                <CreditCard className="h-5 w-5" />
                <span className="font-semibold">Tarjeta de crédito</span>
              </Label>

              {/* SPEI Transfer */}
              <Label
                htmlFor="spei"
                className="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:bg-accent transition-colors"
              >
                <RadioGroupItem value="spei" id="spei" />
                <Building2 className="h-5 w-5" />
                <span className="font-semibold">Transferencia SPEI</span>
              </Label>

              {/* Store Payment Options */}
              <div className="space-y-2">
                <p className="text-sm font-semibold text-muted-foreground px-4">
                  Pagar en tienda física
                </p>
                {stores.map((store) => (
                  <Label
                    key={store.id}
                    htmlFor={`store-${store.id}`}
                    className="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:bg-accent transition-colors"
                  >
                    <RadioGroupItem value={`store-${store.id}`} id={`store-${store.id}`} />
                    <img src={store.logo} alt={store.name} className="h-6 w-auto object-contain" />
                    <span className="font-semibold">{store.name}</span>
                  </Label>
                ))}
              </div>
            </div>
          </RadioGroup>

          <Button
            className="w-full mt-6 bg-secondary text-secondary-foreground hover:bg-secondary/90"
            onClick={handleContinue}
            disabled={!paymentMethod}
            aria-disabled={!paymentMethod}
          >
            Continuar
          </Button>
        </Card>
      </main>
    </div>
  );
};

export default Payment;
