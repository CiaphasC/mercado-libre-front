/*
 * Sirve como capa orquestadora que decide qué se renderiza y cómo responde a la interacción del usuario.
 * Consulta react-router-dom para leer parámetros o redirigir según la navegación actual.
 * Refuerza la comunicación visual con iconografía proveniente de Lucide.
 */
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle2, Printer } from "lucide-react";
import { useEffect, useState } from "react";
import Header from "@/components/Header";
import { useCart } from "@/contexts/CartContext";
import { useCurrency } from "@/hooks/useCurrency";
import Barcode from "react-barcode";
import { QRCodeSVG } from "qrcode.react";
import oxxoLogo from "@/assets/oxxo-logo.png";
import bbvaLogo from "@/assets/bbva-logo.png";
import sevenElevenLogo from "@/assets/7eleven-logo.png";
import sorianaLogo from "@/assets/soriana-logo.png";
import santanderLogo from "@/assets/santander-logo.png";
import circlekLogo from "@/assets/circlek-logo.png";

// Punto de entrada de Payment Instructions: coordina hooks, datos y JSX propios de esta vista.
const PaymentInstructions = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { selectedItemsForCheckout, cartItems } = useCart();
  const [referenceCode, setReferenceCode] = useState("");
  const [clabeNumber, setClabeNumber] = useState("");
  const paymentMethod = location.state?.paymentMethod || "oxxo";
  const { formatPrice } = useCurrency();

  // Generate unique reference code and CLABE on mount
  useEffect(() => {
    const generateReferenceCode = () => {
      const timestamp = Date.now().toString();
      const random = Math.floor(Math.random() * 10000).toString().padStart(4, "0");
      return `${timestamp}${random}`;
    };
    
    const generateClabe = () => {
      // Generar CLABE de 18 dígitos (formato válido)
      let clabe = "646";
      for (let i = 0; i < 15; i++) {
        clabe += Math.floor(Math.random() * 10);
      }
      return clabe;
    };
    
    setReferenceCode(generateReferenceCode());
    setClabeNumber(generateClabe());
  }, []);

  // Calcular el total real basado en los productos seleccionados o carrito
  const items = selectedItemsForCheckout.length > 0 ? selectedItemsForCheckout : cartItems;
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const warranty = items.length > 0 ? subtotal * 0.01 : 0; // 1% del subtotal
  const total = subtotal + warranty;

  const paymentMethods: Record<string, { name: string; logo?: string; instructions?: string[]; isCard?: boolean }> = {
    "new-debit": {
      name: "Tarjeta de débito",
      isCard: true,
    },
    "new-credit": {
      name: "Tarjeta de crédito",
      isCard: true,
    },
    oxxo: {
      name: "OXXO",
      logo: oxxoLogo,
      instructions: [
        "Acude a cualquier tienda OXXO",
        "Indica que harás un pago de servicios",
        "Proporciona el código de referencia",
        "Realiza el pago en efectivo",
      ],
    },
    bbva: {
      name: "BBVA",
      logo: bbvaLogo,
    },
    "7eleven": {
      name: "7-Eleven",
      logo: sevenElevenLogo,
      instructions: [
        "Acude a cualquier tienda 7-Eleven",
        "Muestra el código de barras o proporciona la referencia",
        "Realiza el pago en efectivo",
      ],
    },
    soriana: {
      name: "Soriana",
      logo: sorianaLogo,
      instructions: [
        "Acude a cualquier tienda Soriana",
        "Dirígete a caja y muestra el código de barras",
        "Realiza el pago en efectivo",
      ],
    },
    santander: {
      name: "Santander",
      logo: santanderLogo,
    },
    circlek: {
      name: "Circle K",
      logo: circlekLogo,
      instructions: [
        "Acude a cualquier tienda Circle K",
        "Dirígete a caja y muestra el código de barras",
        "Realiza el pago en efectivo",
      ],
    },
    spei: {
      name: "Transferencia SPEI",
      instructions: [
        "Ingresa a tu banca en línea o app móvil",
        "Selecciona la opción de transferencia SPEI",
        "Ingresa la CLABE interbancaria mostrada",
        "Usa la referencia proporcionada",
        "Confirma el pago por el monto exacto",
      ],
    },
  };

  // Detectar si es una tarjeta guardada
  const isSavedCard = paymentMethod.startsWith("saved-card-");
  if (isSavedCard && !paymentMethods[paymentMethod]) {
    paymentMethods[paymentMethod] = {
      name: "Tarjeta guardada",
      isCard: true,
    };
  }

  const currentMethod = paymentMethods[paymentMethod] || paymentMethods.oxxo;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <Card className="p-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="h-16 w-16 rounded-full bg-success/10 flex items-center justify-center">
              <CheckCircle2 className="h-10 w-10 text-success" />
            </div>
          </div>

          <h1 className="text-2xl font-bold mb-2">¡Pedido confirmado!</h1>
          <p className="text-muted-foreground mb-8">
            {currentMethod.isCard 
              ? "Tu pago con tarjeta ha sido procesado exitosamente"
              : paymentMethod === "spei"
              ? "Completa la transferencia SPEI para finalizar tu compra"
              : "Realiza el pago en una tienda para completar tu compra"}
          </p>

          <Card className="p-6 bg-accent/30 mb-6">
            {currentMethod.logo && (
              <img
                src={currentMethod.logo}
                alt={currentMethod.name}
                className="h-10 mx-auto mb-4 object-contain"
              />
            )}

            <div className="mb-4">
              <p className="text-sm text-muted-foreground mb-1">Tipo de pago</p>
              <p className="font-semibold">{currentMethod.name}</p>
            </div>

            {currentMethod.isCard ? (
              <>
                {/* Información de tarjeta */}
                <div className="space-y-4 mb-6">
                  <div className="flex flex-col items-center justify-center py-8">
                    <CheckCircle2 className="h-16 w-16 text-success mb-4" />
                    <p className="text-lg font-semibold mb-2">Pago procesado</p>
                    <p className="text-sm text-muted-foreground text-center max-w-md">
                      Tu pago ha sido procesado exitosamente. Recibirás un correo de confirmación con los detalles de tu pedido.
                    </p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Número de orden</p>
                    <p className="text-lg font-mono font-bold tracking-wider">
                      {referenceCode}
                    </p>
                  </div>
                </div>
              </>
            ) : paymentMethod === "spei" ? (
              <>
                {/* SPEI Information */}
                <div className="space-y-4 mb-6">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">CLABE Interbancaria</p>
                    <p className="text-lg font-mono font-bold tracking-wider">
                      {clabeNumber}
                    </p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Banco</p>
                    <p className="font-semibold">STP (Sistema de Transferencias y Pagos)</p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Beneficiario</p>
                    <p className="font-semibold">Tienda Online S.A. de C.V.</p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Referencia</p>
                    <p className="text-lg font-mono font-bold tracking-wider">
                      {referenceCode}
                    </p>
                  </div>
                </div>

                {/* QR Code para SPEI */}
                {clabeNumber && referenceCode && (
                  <div className="flex flex-col items-center mb-6 p-4 bg-white rounded-lg">
                    <p className="text-sm text-muted-foreground mb-3">
                      Escanea para transferir
                    </p>
                    <QRCodeSVG
                      value={JSON.stringify({
                        type: "SPEI",
                        clabe: clabeNumber,
                        amount: total.toFixed(2),
                        reference: referenceCode,
                        beneficiary: "Tienda Online S.A. de C.V.",
                        bank: "STP"
                      })}
                      size={200}
                      level="H"
                      includeMargin={true}
                    />
                  </div>
                )}
              </>
            ) : (
              <>
                {/* Otros métodos de pago */}
                <div className="mb-6">
                  <p className="text-sm text-muted-foreground mb-2">Referencia</p>
                  <p className="text-xl font-mono font-bold tracking-wider break-all">
                    {referenceCode}
                  </p>
                </div>

                {/* Barcode */}
                {referenceCode && (
                  <div className="flex justify-center mb-6 overflow-x-auto">
                    <Barcode
                      value={referenceCode}
                      height={80}
                      displayValue={false}
                      background="transparent"
                    />
                  </div>
                )}
              </>
            )}

            {currentMethod.instructions && (
              <div className="space-y-2 text-sm text-left mb-4">
                <p className="font-semibold">Instrucciones:</p>
                <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
                  {currentMethod.instructions.map((instruction, index) => (
                    <li key={index}>{instruction}</li>
                  ))}
                </ol>
              </div>
            )}

            <div className="mt-4 p-3 bg-primary/10 rounded-lg">
              <p className="text-sm font-semibold">Monto a pagar</p>
              <p className="text-2xl font-bold">
                {formatPrice(total)}
              </p>
            </div>
          </Card>

          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1 gap-2"
              onClick={() => window.print()}
            >
              <Printer className="h-4 w-4" />
              Imprimir
            </Button>
            <Button
              className="flex-1 bg-secondary text-secondary-foreground hover:bg-secondary/90"
              onClick={() => navigate("/")}
            >
              Ir al inicio
            </Button>
          </div>

          <p className="text-xs text-muted-foreground mt-6">
            {currentMethod.isCard 
              ? "Tu pedido será procesado y enviado en las próximas 24-48 horas."
              : "El código de referencia caduca en 3 días. Tu pedido será procesado una vez confirmemos el pago."}
          </p>
        </Card>
      </main>
    </div>
  );
};

export default PaymentInstructions;
