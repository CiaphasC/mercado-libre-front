/*
 * Product Card mantiene la cohesión visual del sitio y concentra los eventos relacionados con su bloque.
 * Se apoya en react-router-dom para saber qué enlaces están activos y disparar navegación controlada.
 * Incorpora el set de iconos de Lucide para mantener SVGs limpios y consistentes.
 */
import { useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BadgeCheck, Star, ShoppingCart } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useCurrency } from "@/hooks/useCurrency";
import { toast } from "sonner";

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    image: string;
    price: number;
    originalPrice?: number;
    discount?: string;
    installments?: string;
    rating?: number;
    salesCount?: number;
    stock: number;
    vendorId: string;
    vendorName: string;
    storeName: string;
    storeLogo?: string;
    isVerified?: boolean;
    isBestSeller?: boolean;
    isSpecialOffer?: boolean;
    hasFreeShipping?: boolean;
    hasFullShipping?: boolean;
    coupons?: string[];
  };
}

const ProductCard = ({ product }: ProductCardProps) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { formatPrice } = useCurrency();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    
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
    });
    
    toast.success("Producto agregado al carrito", {
      description: `${product.name}`,
    });
  };

  return (
    <div 
      className="bg-card rounded-lg border overflow-hidden hover:shadow-lg transition-all group flex flex-col"
    >
      {/* Image Container */}
      <div 
        className="relative aspect-square bg-muted cursor-pointer"
        onClick={() => navigate(`/product/${product.id}`)}
      >
        <img 
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.isBestSeller && (
            <Badge className="bg-[#f55] text-white hover:bg-[#f55] text-xs">
              MÁS VENDIDO
            </Badge>
          )}
          {product.isSpecialOffer && (
            <Badge className="bg-ml-blue-light text-white hover:bg-ml-blue-light text-xs">
              🎯 OFERTA MERCADOLIBRE
            </Badge>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-3 space-y-2 flex-1 flex flex-col">
        <div className="flex-1 space-y-2">
        {/* Store Info */}
        <div className="flex items-center gap-1.5 min-h-[20px]">
          {product.storeLogo && (
            <img 
              src={product.storeLogo} 
              alt={product.storeName}
              className="h-4 w-auto object-contain"
            />
          )}
          <span className="text-xs text-muted-foreground">{product.storeName}</span>
          {product.isVerified && (
            <BadgeCheck className="w-3.5 h-3.5 text-ml-blue-light flex-shrink-0" fill="currentColor" />
          )}
        </div>

        {/* Rating & Sales */}
        {(product.rating || product.salesCount) && (
          <div className="flex items-center gap-2 text-xs">
            {product.rating && (
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 fill-[#ffc107] text-[#ffc107]" />
                <span className="font-medium">{product.rating}</span>
              </div>
            )}
            {product.salesCount && (
              <span className="text-muted-foreground">
                +{product.salesCount} vendidos
              </span>
            )}
          </div>
        )}

        {/* Product Name */}
        <h3 className="text-sm line-clamp-2 min-h-[40px] group-hover:text-ml-blue-light transition-colors">
          {product.name}
        </h3>

        {/* Pricing */}
        <div className="space-y-1">
          {/* Discount & Original Price */}
          {product.discount && (
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-success">{product.discount}</span>
              {product.originalPrice && (
                <span className="text-xs text-muted-foreground line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
          )}

          {/* Current Price */}
          <div className="text-2xl font-normal">
            {formatPrice(product.price)}
          </div>

          {/* Installments */}
          {product.installments && (
            <p className="text-xs text-success font-medium">
              {product.installments}
            </p>
          )}
        </div>

        {/* Coupons */}
        {product.coupons && product.coupons.length > 0 && (
          <div className="space-y-1">
            {product.coupons.map((coupon, index) => (
              <div 
                key={index}
                className="text-xs text-ml-blue-light font-medium flex items-center gap-1"
              >
                <span className="text-[10px]">🎫</span>
                {coupon}
              </div>
            ))}
          </div>
        )}

        {/* Shipping */}
        {(product.hasFreeShipping || product.hasFullShipping) && (
          <div className="pt-1">
            {product.hasFullShipping ? (
              <Badge variant="secondary" className="bg-success text-success-foreground text-xs font-semibold">
                Llega gratis hoy
              </Badge>
            ) : product.hasFreeShipping ? (
              <span className="text-xs text-success font-medium">Envío gratis</span>
            ) : null}
          </div>
        )}
        </div>

        {/* Add to Cart Button */}
        <Button
          onClick={handleAddToCart}
          className="w-full mt-3 bg-ml-blue hover:bg-ml-blue/90 text-white"
          size="sm"
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          Agregar al carrito
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;
