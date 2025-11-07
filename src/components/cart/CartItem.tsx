/*
 * Cart Item se encarga de la presentación del flujo de carrito, controlando cantidades y precios sin mezclar otras vistas.
 * Incorpora el set de iconos de Lucide para mantener SVGs limpios y consistentes.
 */
import { Minus, Plus, Trash2 } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { useCurrency } from "@/hooks/useCurrency";
import productImage from "@/assets/product-image.jpg";

interface CartItemProps {
  product: {
    id: number;
    name: string;
    image: string;
    price: number;
    originalPrice?: number;
    discount?: string;
    quantity: number;
    stock: number;
  };
  isSelected: boolean;
  onSelect: (checked: boolean) => void;
}

const CartItem = ({ product, isSelected, onSelect }: CartItemProps) => {
  const { updateQuantity, removeFromCart } = useCart();
  const { formatPrice } = useCurrency();

  const handleDecrease = () => {
    if (product.quantity > 1) {
      updateQuantity(product.id, product.quantity - 1);
    }
  };

  const handleIncrease = () => {
    if (product.quantity < product.stock) {
      updateQuantity(product.id, product.quantity + 1);
    }
  };

  const handleRemove = () => {
    removeFromCart(product.id);
  };

  return (
    <div className="p-4">
      <div className="flex gap-4">
        {/* Checkbox */}
        <div className="pt-1">
          <Checkbox
            checked={isSelected}
            onCheckedChange={onSelect}
          />
        </div>

        {/* Product Image */}
        <div className="w-20 h-20 flex-shrink-0 rounded border overflow-hidden bg-muted">
          <img 
            src={product.image || productImage} 
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Product Details */}
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-medium line-clamp-2 mb-2">
            {product.name}
          </h3>
          
          {/* Mobile Layout */}
          <div className="flex flex-col sm:hidden gap-2">
            <div className="flex items-center justify-between">
              <div>
                {product.discount && (
                  <span className="text-xs text-success font-semibold mr-2">
                    {product.discount}
                  </span>
                )}
                {product.originalPrice && (
                  <span className="text-xs text-muted-foreground line-through mr-2">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>
              <span className="text-lg font-bold">{formatPrice(product.price)}</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center border rounded-md">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={handleDecrease}
                  disabled={product.quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-12 text-center text-sm font-medium">{product.quantity}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={handleIncrease}
                  disabled={product.quantity >= product.stock}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <Button 
                variant="link" 
                className="text-ml-blue-light text-sm p-0 h-auto"
                onClick={handleRemove}
              >
                Eliminar
              </Button>
            </div>
            
            <p className="text-xs text-muted-foreground">
              +{product.stock} disponibles
            </p>
          </div>

          {/* Desktop Layout */}
          <div className="hidden sm:flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {product.discount && (
                <span className="text-xs text-success font-semibold">
                  {product.discount}
                </span>
              )}
              {product.originalPrice && (
                <span className="text-xs text-muted-foreground line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center border rounded-md">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={handleDecrease}
                  disabled={product.quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-12 text-center text-sm font-medium">{product.quantity}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={handleIncrease}
                  disabled={product.quantity >= product.stock}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              <span className="text-lg font-bold w-24 text-right">{formatPrice(product.price)}</span>
            </div>
          </div>

          <div className="hidden sm:flex items-center justify-between mt-2">
            <p className="text-xs text-muted-foreground">
              +{product.stock} disponibles
            </p>
            <Button 
              variant="link" 
              className="text-ml-blue-light text-sm p-0 h-auto"
              onClick={handleRemove}
            >
              Eliminar
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
