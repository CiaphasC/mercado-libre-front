/*
 * Collapsible actúa como ladrillo reutilizable sobre el que se apoyan las pantallas de la aplicación.
 * El módulo mantiene su responsabilidad acotada para facilitar pruebas y refactors.
 */
import * as CollapsiblePrimitive from "@radix-ui/react-collapsible";

const Collapsible = CollapsiblePrimitive.Root;

const CollapsibleTrigger = CollapsiblePrimitive.CollapsibleTrigger;

const CollapsibleContent = CollapsiblePrimitive.CollapsibleContent;

export { Collapsible, CollapsibleTrigger, CollapsibleContent };
