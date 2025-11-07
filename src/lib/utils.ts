/*
 * Utils agrupa utilidades puras sin dependencia de React que apoyan tareas comunes en todo el proyecto.
 * Utils permite centralizar formateos o cálculos para que sólo exista una fuente de verdad.
 */
// Utilidad utils: función pura pensada para múltiples consumidores.
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// Utilidad utils: función pura pensada para ser llamada desde múltiples contextos.
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
