/*
 * Vendor Group se encarga de la presentación del flujo de carrito, controlando cantidades y precios sin mezclar otras vistas.
 * Gestiona estado local para microinteracciones que no ameritan un store global.
 * Incorpora el set de iconos de Lucide para mantener SVGs limpios y consistentes.
 */
import { useState } from "react";
import { ChevronRight, BadgeCheck, ChevronDown } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import CartItem from "./CartItem";

interface Product {
  id: number;
  name: string;
  image: string;
  price: number;
  originalPrice?: number;
  discount?: string;
  quantity: number;
  stock: number;
}

interface VendorGroupProps {
  vendor: {
    id: number;
    vendorId: string;
    vendorName: string;
    isVerified: boolean;
    hasPromo: boolean;
    promoText?: string;
    products: Product[];
  };
  selectedItems: Set<number>;
  onSelectionChange: (items: Set<number>) => void;
}

const VendorGroup = ({ vendor, selectedItems, onSelectionChange }: VendorGroupProps) => {
  const [isShippingOpen, setIsShippingOpen] = useState(false);
  
  // Check if all products in this vendor are selected
  const allSelected = vendor.products.every((p) => selectedItems.has(p.id));
  
  const handleVendorSelect = (checked: boolean) => {
    const newSelected = new Set(selectedItems);
    vendor.products.forEach((product) => {
      if (checked) {
        newSelected.add(product.id);
      } else {
        newSelected.delete(product.id);
      }
    });
    onSelectionChange(newSelected);
  };

  const handleProductSelect = (productId: number, checked: boolean) => {
    const newSelected = new Set(selectedItems);
    if (checked) {
      newSelected.add(productId);
    } else {
      newSelected.delete(productId);
    }
    onSelectionChange(newSelected);
  };

  return (
    <div className="bg-card rounded-lg border overflow-hidden">
      {/* Vendor Header */}
      <div className="p-4 border-b">
        <div className="flex items-center gap-2">
          <Checkbox
            checked={allSelected}
            onCheckedChange={handleVendorSelect}
          />
          <button className="flex items-center gap-2 hover:text-ml-blue-light transition-colors">
            <span className="font-semibold">Productos de {vendor.vendorId}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="flex items-center gap-1 ml-6 mt-1">
          <span className="text-sm text-muted-foreground">{vendor.vendorName}</span>
          {vendor.isVerified && (
            <BadgeCheck className="w-4 h-4 text-ml-blue-light" fill="currentColor" />
          )}
        </div>
      </div>

      {/* Promo Banner */}
      {vendor.hasPromo && (
        <div className="p-4 bg-ml-blue-light/5 border-b flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-ml-blue-light/10 flex items-center justify-center text-ml-blue-light">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
            </div>
            <span className="text-sm font-medium">{vendor.promoText}</span>
          </div>
          <Button size="sm" className="bg-ml-blue-light hover:bg-ml-blue-light/90 text-white shrink-0">
            Aplicar cupón
          </Button>
        </div>
      )}

      {/* Products */}
      <div className="divide-y">
        {vendor.products.map((product) => (
          <CartItem
            key={product.id}
            product={product}
            isSelected={selectedItems.has(product.id)}
            onSelect={(checked) => handleProductSelect(product.id, checked)}
          />
        ))}
      </div>

      {/* Shipping Section */}
      <Collapsible open={isShippingOpen} onOpenChange={setIsShippingOpen}>
        <CollapsibleTrigger asChild>
          <button className="w-full p-4 border-t flex items-center justify-between hover:bg-accent/50 transition-colors">
            <span className="font-medium">Envío</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${isShippingOpen ? 'rotate-180' : ''}`} />
          </button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="px-4 pb-4 text-sm text-muted-foreground">
            <p>Información de envío disponible al finalizar la compra.</p>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
};

export default VendorGroup;
