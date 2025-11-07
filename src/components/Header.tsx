/*
 * Header mantiene la cohesión visual del sitio y concentra los eventos relacionados con su bloque.
 * Se apoya en react-router-dom para saber qué enlaces están activos y disparar navegación controlada.
 * Gestiona estado local para microinteracciones que no ameritan un store global.
 */
import { Search, ShoppingCart, MapPin, ChevronDown, Menu, User, Download, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible";
import { useAuth } from "@/contexts/AuthContext";
import { useGeolocation } from "@/hooks/useGeolocation";
import mercadoLibreLogo from "@/assets/mercado-libre-logo.png";
import UserMenu from "./UserMenu";

const Header = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { city, loading } = useGeolocation();
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [isMobileCategoriesOpen, setIsMobileCategoriesOpen] = useState(false);

  const categories = [
    { name: "Tecnología", hasSubmenu: true },
    { name: "Electrodomésticos" },
    { name: "Hogar y Muebles" },
    { name: "Deportes y Fitness" },
    { name: "Mascotas" },
    { name: "Belleza y Cuidado personal" },
    { name: "Herramientas" },
    { name: "Construcción" },
    { name: "Industrias y Oficinas" },
    { name: "Juegos y Juguetes" },
    { name: "Bebés" },
    { name: "Accesorios para Vehículos" },
    { name: "Moda" },
    { name: "Salud y Equipamiento Médico" },
    { name: "Vehículos" },
    { name: "Inmuebles" },
    { name: "Tiendas oficiales" },
    { name: "Más vendidos" },
    { name: "Ver más categorías" }
  ];

  const menuItems = [
    { label: "Categorías", hasDropdown: true },
    { label: "Ofertas" },
    { label: "Cupones" },
    { label: "Tiendas oficiales" },
    { label: "Mercado Play", badge: "GRATIS" },
    { label: "Vender" },
    { label: "Ayuda" },
  ];

  return (
    <header className="bg-primary sticky top-0 z-50 shadow-md">
      {/* Desktop Header - Two Row Structure */}
      <div className="hidden lg:block">
        <div className="container mx-auto px-8">
          {/* First Row: Logo + Search + Download Button */}
          <div className="flex items-center gap-3 py-1 px-6">
            {/* Logo */}
            <button 
              onClick={() => navigate("/")}
              className="hover:opacity-80 transition-opacity flex-shrink-0"
            >
              <img 
                src={mercadoLibreLogo} 
                alt="Mercado Libre" 
                className="h-20 w-auto"
              />
            </button>

            {/* Search Bar */}
            <div className="flex-1 max-w-[600px]">
              <div className="relative">
                <Input
                  type="search"
                  placeholder="Buscar productos, marcas y más..."
                  className="w-full h-11 pr-12 bg-white rounded-sm shadow-sm text-base"
                />
                <Button
                  size="icon"
                  variant="ghost"
                  className="absolute right-0 top-0 h-11 w-11 text-muted-foreground hover:text-foreground hover:bg-transparent"
                >
                  <Search className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Download Button */}
            <Button 
              onClick={() => navigate("/download-app")}
              className="gap-2 whitespace-nowrap px-4 py-2.5 h-auto bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white border-0 shadow-md rounded text-xs font-normal ml-auto"
            >
              <Download className="h-4 w-4" />
              <span>Descarga la app y conoce sus beneficios</span>
            </Button>
          </div>

          {/* Second Row: Location + Category Menu + User Actions + Cart */}
          <div className="flex items-center justify-between pb-1 text-[13px] pt-1 px-6">
            {/* Left: Location + Navigation Menu */}
            <div className="flex items-baseline gap-6">
              <div className="flex items-center gap-1 text-xs">
                <MapPin className="h-3.5 w-3.5 text-foreground/70" />
                <span className="text-foreground/60">Enviar a</span>
                <span className="text-foreground font-normal">
                  {loading ? "Obteniendo ubicación..." : city}
                </span>
              </div>
              <Popover open={isCategoriesOpen} onOpenChange={setIsCategoriesOpen}>
                <PopoverTrigger asChild>
                  <button 
                    onMouseEnter={() => setIsCategoriesOpen(true)}
                    className="flex items-center gap-1 text-foreground hover:text-foreground/80 font-normal"
                  >
                    <span>Categorías</span>
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                </PopoverTrigger>
                <PopoverContent 
                  onMouseLeave={() => setIsCategoriesOpen(false)}
                  className="w-64 p-0 bg-[#3d3d3d] border-gray-600 text-white z-50"
                  align="start"
                  sideOffset={8}
                >
                  <PopoverPrimitive.Arrow className="fill-[#3d3d3d]" />
                  <div>
                    {categories.map((category) => (
                      <button
                        key={category.name}
                        className="w-full px-4 py-2.5 text-left hover:bg-gray-600/50 flex items-center justify-between text-[13px] transition-colors"
                      >
                        <span>{category.name}</span>
                        {category.hasSubmenu && <ChevronRight className="h-3.5 w-3.5 opacity-70" />}
                      </button>
                    ))}
                  </div>
                </PopoverContent>
              </Popover>
              <button className="text-foreground hover:text-foreground/80">Ofertas</button>
              <button className="text-foreground hover:text-foreground/80">Cupones</button>
              <button className="text-foreground hover:text-foreground/80">Tiendas oficiales</button>
              <button className="relative hover:opacity-80 pt-5">
                <span className="absolute top-2 left-1/2 -translate-x-1/2 text-[9px] px-1.5 py-0.5 bg-emerald-500 text-white rounded font-bold">GRATIS</span>
                <span className="text-foreground text-[13px]">Mercado Play</span>
              </button>
              <button className="text-foreground hover:text-foreground/80">Vender</button>
              <button className="text-foreground hover:text-foreground/80">Ayuda</button>
            </div>

            {/* Right: User Actions + Cart */}
            <div className="flex items-center gap-4">
              {/* User Links with separators */}
              {isAuthenticated ? (
                <UserMenu />
              ) : (
                <div className="flex items-center gap-2.5 text-xs whitespace-nowrap">
                  <button className="text-foreground/70 hover:text-foreground">
                    Crea tu cuenta
                  </button>
                  <span className="text-foreground/30">|</span>
                  <button 
                    onClick={() => navigate("/login")}
                    className="text-foreground/70 hover:text-foreground"
                  >
                    Ingresa
                  </button>
                  <span className="text-foreground/30">|</span>
                  <button className="text-foreground/70 hover:text-foreground">
                    Mis compras
                  </button>
                </div>
              )}

              {/* Cart Icon */}
              <button onClick={() => navigate("/cart")} className="relative hover:opacity-80">
                <ShoppingCart className="h-6 w-6 text-foreground" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="lg:hidden">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 py-2">
            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-secondary hover:bg-primary-foreground/10">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80 p-0">
                <div className="flex flex-col h-full">
                  {/* User Section */}
                  <div className="p-4 border-b">
                    {isAuthenticated ? (
                      <div className="flex items-center justify-between">
                        <UserMenu />
                      </div>
                    ) : (
                      <Button 
                        variant="ghost" 
                        className="w-full justify-start gap-2 text-base"
                        onClick={() => navigate("/login")}
                      >
                        <User className="h-5 w-5" />
                        Ingresa
                      </Button>
                    )}
                  </div>

                  {/* Categories Section */}
                  <div className="flex-1 overflow-y-auto">
                    <Collapsible open={isMobileCategoriesOpen} onOpenChange={setIsMobileCategoriesOpen}>
                      <div className="p-4">
                        <CollapsibleTrigger asChild>
                          <button className="w-full flex items-center justify-between text-sm font-semibold text-muted-foreground mb-3 px-2 hover:text-foreground transition-colors">
                            <span>CATEGORÍAS</span>
                            <ChevronDown className={`h-4 w-4 transition-transform ${isMobileCategoriesOpen ? 'rotate-180' : ''}`} />
                          </button>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                          <div className="space-y-1">
                            {categories.map((category) => (
                              <button
                                key={category.name}
                                className="w-full px-3 py-2.5 text-left hover:bg-accent rounded-md flex items-center justify-between text-sm transition-colors"
                              >
                                <span>{category.name}</span>
                                {category.hasSubmenu && <ChevronRight className="h-4 w-4 opacity-70" />}
                              </button>
                            ))}
                          </div>
                        </CollapsibleContent>
                      </div>
                    </Collapsible>

                    {/* Menu Items Section */}
                    <div className="border-t p-4">
                      <div className="space-y-1">
                        {menuItems.slice(1).map((item) => (
                          <Button
                            key={item.label}
                            variant="ghost"
                            className="w-full justify-start text-sm"
                          >
                            {item.label}
                            {item.badge && (
                              <span className="ml-2 text-xs bg-success text-success-foreground px-2 py-0.5 rounded font-semibold">
                                {item.badge}
                              </span>
                            )}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>

            {/* Logo */}
            <button 
              onClick={() => navigate("/")}
              className="flex-shrink-0 hover:opacity-80 transition-opacity"
            >
              <img 
                src={mercadoLibreLogo} 
                alt="Mercado Libre" 
                className="h-9 w-auto"
              />
            </button>
            
            {/* Search Bar */}
            <div className="flex-1">
              <div className="relative">
                <Input
                  type="search"
                  placeholder="Buscar productos..."
                  className="w-full pl-3 pr-10 bg-white text-sm h-9"
                />
                <Button 
                  size="icon" 
                  variant="ghost" 
                  className="absolute right-0 top-0 h-full hover:bg-transparent"
                >
                  <Search className="h-4 w-4 text-muted-foreground" />
                </Button>
              </div>
            </div>

            {/* Cart Icon */}
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-secondary hover:bg-primary-foreground/10 flex-shrink-0"
              onClick={() => navigate("/cart")}
            >
              <ShoppingCart className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>


      {/* Mobile Location Bar */}
      <div className="lg:hidden border-t border-secondary/10">
        <div className="container mx-auto px-4">
          <Button 
            variant="ghost" 
            size="sm" 
            className="w-full justify-start gap-2 text-secondary hover:bg-primary-foreground/10 h-9 text-xs"
          >
            <MapPin className="h-4 w-4" />
            <span>Enviar a {loading ? "Obteniendo ubicación..." : city}</span>
            <ChevronDown className="h-3 w-3 ml-auto" />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
