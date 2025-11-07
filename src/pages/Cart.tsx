/*
 * Cart compone la experiencia de una página completa combinando hooks, datos locales y componentes de UI.
 * Administra estado local para microinteracciones que no ameritan store global.
 */
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import EmptyCart from "@/components/cart/EmptyCart";
import VendorGroup from "@/components/cart/VendorGroup";
import CartSummary from "@/components/cart/CartSummary";
import { Checkbox } from "@/components/ui/checkbox";
import { useCart } from "@/contexts/CartContext";

// Punto de entrada de Cart: coordina hooks, datos y JSX propios de esta vista.
const Cart = () => {
  const { cartItems: contextCartItems } = useCart();
  const [selectAll, setSelectAll] = useState(false);
  const [selectedItems, setSelectedItems] = useState<Set<number>>(new Set());

  // Agrupar productos por vendedor
  const groupedByVendor = contextCartItems.reduce((acc, item) => {
    const vendorId = item.vendorId;
    if (!acc[vendorId]) {
      acc[vendorId] = {
        id: vendorId,
        vendorId: item.vendorId,
        vendorName: item.vendorName,
        isVerified: item.isVerified,
        hasPromo: false,
        promoText: "",
        products: [],
      };
    }
    acc[vendorId].products.push(item);
    return acc;
  }, {} as Record<string, any>);

  const cartItems = Object.values(groupedByVendor);

  // Calcular total
  const calculateTotal = () => {
    let total = 0;
    cartItems.forEach((vendor) => {
      vendor.products.forEach((product) => {
        if (selectedItems.has(product.id)) {
          total += product.price * product.quantity;
        }
      });
    });
    return total;
  };

  const handleSelectAll = (checked: boolean) => {
    setSelectAll(checked);
    if (checked) {
      const allIds = new Set<number>();
      cartItems.forEach((vendor) => {
        vendor.products.forEach((product) => {
          allIds.add(product.id);
        });
      });
      setSelectedItems(allIds);
    } else {
      setSelectedItems(new Set());
    }
  };

  // Para demostración, puedes cambiar esto a [] para ver el carrito vacío
  const isEmpty = cartItems.length === 0;

  if (isEmpty) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <EmptyCart />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cart Items Section */}
          <div className="lg:col-span-2 space-y-4">
            {/* Select All */}
            <div className="flex items-center gap-2 p-4 bg-card rounded-lg border">
              <Checkbox 
                id="select-all"
                checked={selectAll}
                onCheckedChange={handleSelectAll}
              />
              <label 
                htmlFor="select-all" 
                className="text-sm font-medium cursor-pointer"
              >
                Todos los productos
              </label>
            </div>

            {/* Vendor Groups */}
            {cartItems.map((vendor) => (
              <VendorGroup
                key={vendor.id}
                vendor={vendor}
                selectedItems={selectedItems}
                onSelectionChange={setSelectedItems}
              />
            ))}
          </div>

          {/* Summary Section */}
          <div className="lg:col-span-1">
            <div className="sticky top-4">
              <CartSummary 
                total={calculateTotal()}
                itemCount={selectedItems.size}
                selectedItems={contextCartItems.filter(item => selectedItems.has(item.id))}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Cart;
