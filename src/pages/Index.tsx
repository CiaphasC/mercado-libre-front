/*
 * Index compone la experiencia de una página completa combinando hooks, datos locales y componentes de UI.
 * Administra estado local para microinteracciones que no ameritan store global.
 */
import { useState } from "react";
import Header from "@/components/Header";
import ProductCard from "@/components/ProductCard";
import StoresSidebar from "@/components/StoresSidebar";
import productsData from "@/data/products.json";

// Punto de entrada de Index: coordina hooks, datos y JSX propios de esta vista.
const Index = () => {
  const [selectedStore, setSelectedStore] = useState<string | null>(null);

  const filteredProducts = selectedStore
    ? productsData.filter((product) => product.vendorId === selectedStore)
    : productsData;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-6">
        {/* Results Header */}
        <div className="mb-6">
          <h1 className="text-xl md:text-2xl text-muted-foreground">
            {filteredProducts.length} resultados
          </h1>
        </div>

        {/* Sidebar + Products Layout */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar - Hidden on mobile, visible on large screens */}
          <div className="hidden lg:block">
            <StoresSidebar 
              selectedStore={selectedStore}
              onStoreSelect={setSelectedStore}
            />
          </div>

          {/* Products Section */}
          <div className="flex-1">
            {/* Products Grid */}
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
