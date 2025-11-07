/*
 * Stores Sidebar arma una sección específica del layout y orquesta los subcomponentes necesarios.
 * Incorpora el set de iconos de Lucide para mantener SVGs limpios y consistentes.
 */
import productsData from "@/data/products.json";
import samsungLogo from "@/assets/samsung-store-logo.png";
import coolboxLogo from "@/assets/coolbox-store-logo.png";
import efeLogo from "@/assets/efe-store-logo.png";
import sadotLogo from "@/assets/sadot-logo.png";
import wongLogo from "@/assets/wong-store-logo.png";
import { RotateCcw } from "lucide-react";

const logoMap: Record<string, string> = {
  SAMSUNG: samsungLogo,
  COOLBOX: coolboxLogo,
  EFE: efeLogo,
  SADOT: sadotLogo,
  WONG: wongLogo,
};

// Obtener tiendas únicas de los productos
const uniqueStoreIds = [...new Set(productsData.map(p => p.vendorId))];
const activeStores = uniqueStoreIds.map(id => ({
  id,
  name: productsData.find(p => p.vendorId === id)?.storeName || id,
  logo: logoMap[id]
})).filter(store => store.logo);

interface StoresSidebarProps {
  selectedStore: string | null;
  onStoreSelect: (storeId: string | null) => void;
}

const StoresSidebar = ({ selectedStore, onStoreSelect }: StoresSidebarProps) => {
  const handleStoreClick = (storeId: string) => {
    if (selectedStore === storeId) {
      onStoreSelect(null); // Deseleccionar si ya está seleccionada
    } else {
      onStoreSelect(storeId);
    }
  };

  return (
    <aside className="w-full lg:w-64 flex-shrink-0">
      <div className="bg-card rounded-lg border p-4 sticky top-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold">Tiendas oficiales</h2>
          {selectedStore && (
            <button
              onClick={() => onStoreSelect(null)}
              className="p-1.5 rounded-md hover:bg-accent transition-colors"
              title="Ver todos los productos"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
        </div>
        <div className="space-y-2">
          {activeStores.map((store) => (
            <button
              key={store.id}
              onClick={() => handleStoreClick(store.id)}
              className={`w-full px-4 py-3 rounded-lg border transition-colors flex items-center justify-center ${
                selectedStore === store.id
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background hover:bg-accent"
              }`}
            >
              <img 
                src={store.logo} 
                alt={store.name} 
                className="h-6 object-contain"
              />
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default StoresSidebar;
