/*
 * Skeleton empaqueta un bloque UI base inspirado en el diseño de Radix/shadcn para mantener consistencia y accesibilidad.
 * Utiliza la utilidad `cn` para componer clases condicionales sin ruido.
 */
import { cn } from "@/lib/utils";

function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("animate-pulse rounded-md bg-muted", className)} {...props} />;
}

export { Skeleton };
