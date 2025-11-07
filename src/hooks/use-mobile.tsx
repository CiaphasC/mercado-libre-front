/*
 * Use mobile encapsula reglas de negocio reutilizables dentro de un hook para que los componentes se mantengan limpios.
 * Use mobile abstrae la interacción con APIs o side-effects para que las vistas sólo piensen en renderizar.
 */
// Hook use mobile: ofrece una API declarativa para consumir la funcionalidad encapsulada.
import * as React from "react";

// Hook use mobile: expone una API reutilizable para encapsular lógica fuera del JSX.
const MOBILE_BREAKPOINT = 768;

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined);

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };
    mql.addEventListener("change", onChange);
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return !!isMobile;
}
