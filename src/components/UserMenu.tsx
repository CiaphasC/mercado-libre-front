/*
 * User Menu arma una sección específica del layout y orquesta los subcomponentes necesarios.
 * Se apoya en react-router-dom para saber qué enlaces están activos y disparar navegación controlada.
 * Gestiona estado local para microinteracciones que no ameritan un store global.
 */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { authService } from "@/services/authService";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { User, LogOut, Package } from "lucide-react";
import CurrencySelector from "@/components/CurrencySelector";

const UserMenu = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  if (!user) return null;

  const userName = authService.getUserName(user.email);
  const userInitial = authService.getUserInitial(user.email);

  const handleLogout = () => {
    logout();
    navigate("/");
    setIsOpen(false);
  };

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger className="flex items-center gap-2 hover:opacity-80 transition-opacity outline-none">
        <div className="h-8 w-8 rounded-full bg-ml-blue text-white flex items-center justify-center text-sm font-semibold">
          {userInitial}
        </div>
        <span className="text-sm font-medium text-foreground hidden md:inline">
          {userName}
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <div className="px-2 py-1.5">
          <p className="text-sm font-medium">{userName}</p>
          <p className="text-xs text-muted-foreground truncate">{user.email}</p>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => { navigate("/"); setIsOpen(false); }}>
          <Package className="mr-2 h-4 w-4" />
          Mis compras
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => { navigate("/"); setIsOpen(false); }}>
          <User className="mr-2 h-4 w-4" />
          Mi cuenta
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <div className="px-2 py-1.5">
          <DropdownMenuLabel className="text-xs text-muted-foreground mb-1">
            Divisa
          </DropdownMenuLabel>
          <CurrencySelector />
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout} className="text-destructive">
          <LogOut className="mr-2 h-4 w-4" />
          Cerrar sesión
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserMenu;
