/*
 * Sirve como capa orquestadora que decide qué se renderiza y cómo responde a la interacción del usuario.
 * Consulta react-router-dom para leer parámetros o redirigir según la navegación actual.
 * Refuerza la comunicación visual con iconografía proveniente de Lucide.
 */
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Star, Truck, Shield, BadgeCheck } from "lucide-react";
import Header from "@/components/Header";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { useCurrency } from "@/hooks/useCurrency";
import productsData from "@/data/products.json";

// Punto de entrada de Product: coordina hooks, datos y JSX propios de esta vista.
const Product = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const { addToCart, setSelectedItemsForCheckout } = useCart();
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const { formatPrice } = useCurrency();

  const product = productsData.find(p => p.id === Number(id)) || productsData[0];

  const handleBuyNow = () => {
    // Preparar el producto actual como selección para checkout
    const selectedItem = {
      id: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      originalPrice: product.originalPrice || product.price,
      discount: product.discount || '0%',
      stock: product.stock,
      vendorId: product.vendorId,
      vendorName: product.vendorName,
      isVerified: product.isVerified || false,
      quantity,
    } as any;

    // Guardar selección para todo el flujo de compra
    setSelectedItemsForCheckout([selectedItem]);

    // Opcional: añadir al carrito para que aparezca también allí
    addToCart(selectedItem, 0);

    // Navegar según autenticación
    if (isAuthenticated) {
      navigate("/warranty");
    } else {
      navigate("/login", { state: { fromCheckout: true } });
    }
  };

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      originalPrice: product.originalPrice || product.price,
      discount: product.discount || '0%',
      stock: product.stock,
      vendorId: product.vendorId,
      vendorName: product.vendorName,
      isVerified: product.isVerified || false,
    }, quantity);
    toast({
      title: "Producto agregado",
      description: `${product.name} se agregó al carrito`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-6">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Product Image */}
          <div>
            <Card className="p-6 bg-white">
              {product.isBestSeller && (
                <Badge className="mb-4 bg-success text-success-foreground">
                  Más vendido
                </Badge>
              )}
              <img 
                src={product.image}
                alt={product.name}
                className="w-full h-auto rounded-lg"
              />
            </Card>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm text-muted-foreground">{product.storeName}</span>
                {product.isVerified && (
                  <BadgeCheck className="w-4 h-4 text-ml-blue-light" fill="currentColor" />
                )}
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                {product.name}
              </h1>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Star className="h-4 w-4 fill-[#ffc107] text-[#ffc107] mr-1" />
                  <span className="font-semibold">{product.rating}</span>
                </div>
                <span>|</span>
                <span>{product.salesCount} vendidos</span>
              </div>
            </div>

            <div className="space-y-2">
              {product.discount && (
                <span className="text-sm text-success font-semibold">{product.discount}</span>
              )}
              <p className="text-3xl md:text-4xl font-bold text-foreground">
                {formatPrice(product.price)}
              </p>
              {product.installments && (
                <p className="text-sm text-success font-semibold">
                  {product.installments}
                </p>
              )}
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <Truck className="h-5 w-5 text-success" />
                <span className="font-semibold text-success">Envío gratis</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Shield className="h-5 w-5 text-primary" />
                <span>Compra Protegida</span>
              </div>
            </div>

            <div className="space-y-3 pt-4">
              <Button 
                className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 h-12 text-base font-semibold"
                onClick={handleBuyNow}
              >
                Comprar ahora
              </Button>
              <Button 
                variant="outline" 
                className="w-full border-secondary text-secondary hover:bg-accent h-12 text-base"
                onClick={handleAddToCart}
              >
                Agregar al carrito
              </Button>
            </div>

            <Card className="p-4 bg-accent/50 border-none">
              <h3 className="font-semibold mb-2">Características principales</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Pantalla OLED de 6.5 pulgadas</li>
                <li>• Cámara principal de 48 MP</li>
                <li>• Batería de 4500 mAh</li>
                <li>• Procesador de última generación</li>
              </ul>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Product;
