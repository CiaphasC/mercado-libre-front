/*
 * Cart Context mantiene el estado global de su dominio y lo expone a través de React Context para evitar prop drilling.
 * Cart Context actúa como puente entre persistencia local y componentes que necesitan datos consistentes.
 */
import { createContext, useContext, useState, ReactNode } from "react";

// Provider de Cart Context: expone el valor global y orquesta la lógica compartida.
interface Product {
  id: number;
  name: string;
  image: string;
  price: number;
  originalPrice: number;
  discount: string;
  stock: number;
  vendorId: string;
  vendorName: string;
  isVerified: boolean;
}

interface CartItem extends Product {
  quantity: number;
}

interface CartContextType {
  cartItems: CartItem[];
  selectedItemsForCheckout: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  setSelectedItemsForCheckout: (items: CartItem[]) => void;
}

// Inicialización de CartContext: define provider, valores por defecto y handlers globales.
const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedItemsForCheckout, setSelectedItemsForCheckout] = useState<CartItem[]>(() => {
    // Cargar desde localStorage al iniciar
    const saved = localStorage.getItem('selectedItemsForCheckout');
    return saved ? JSON.parse(saved) : [];
  });

  // Guardar en localStorage cuando cambie
  const updateSelectedItems = (items: CartItem[]) => {
    setSelectedItemsForCheckout(items);
    localStorage.setItem('selectedItemsForCheckout', JSON.stringify(items));
  };

  const addToCart = (product: Product, quantity: number = 1) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      
      return [...prevItems, { ...product, quantity }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        selectedItemsForCheckout,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        setSelectedItemsForCheckout: updateSelectedItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
};
