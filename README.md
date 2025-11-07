# Mercado Libre Flow

Clon educativo del flujo de compra de Mercado Libre construido con React 19, Vite y TypeScript. Incluye rutas protegidas, formularios avanzados con React Hook Form, componentes de shadcn-ui y estilos a medida con Tailwind CSS para replicar la experiencia de pagos, envíos y reseñas de la plataforma original.

## Características principales

- Catálogo responsivo con filtros por tienda y navegación dinámica con React Router 7.
- Estados globales para autenticación, carrito y moneda mediante Context API y React Query para datos asíncronos.
- Formularios validados con React Hook Form y resolvers basados en Zod.
- Flujo completo de compra: carrito, envío, instrucciones de pago, captura de tarjeta y reseñas.
- Componentes reutilizables de shadcn-ui con tokens de diseño inspirados en la identidad visual de Mercado Libre.
- Configuración SEO actualizada (favicon, metatags Open Graph/Twitter y theme-color) para compartir en redes.

## Requisitos previos

- Node.js 20+ (se recomienda administrar versiones con [nvm](https://github.com/nvm-sh/nvm))
- npm 10+

## Scripts disponibles

```bash
npm install        # instala dependencias
npm run dev        # arranca Vite en modo desarrollo
npm run build      # genera el paquete de producción
npm run preview    # sirve el build resultante
npm run lint       # ejecuta ESLint sobre el proyecto
```

## Estructura rápida

```
src/
├── assets/                # imágenes y logos
├── components/            # UI (shadcn) + widgets de negocio
├── contexts/              # Auth, carrito y moneda
├── data/                  # JSON con tiendas, usuarios y productos
├── pages/                 # pantallas del flujo de compra
├── services/ & hooks/     # helpers y lógica compartida
└── App.tsx                # define las rutas principales
```

## Estilo y diseño

- Tailwind CSS se configura en `tailwind.config.ts` con tokens basados en variables HSL para adaptar la paleta oficial de Mercado Libre.
- Los componentes de shadcn-ui viven en `src/components/ui` y fueron generados con `components.json`.
- Los íconos provienen de `lucide-react` y se cargan on-demand para mantener el bundle optimizado.

## Buenas prácticas sugeridas

- Ejecuta `npm run lint` antes de hacer commits para detectar problemas de accesibilidad o hooks.
- Usa los contextos existentes (`AuthContext`, `CartContext`, `CurrencyContext`) para compartir estado en vez de prop drilling.
- Añade nuevos endpoints o mocks dentro de `src/services` y mantén los contratos tipados con TypeScript.
- Si necesitas nuevos componentes base, genera primero la variante correspondiente en shadcn-ui para mantener consistencia.

## Despliegue

Genera el paquete con `npm run build` y publica el contenido de `dist/` en cualquier servicio estático (Vercel, Netlify, GitHub Pages). El proyecto no depende de APIs privadas, por lo que puede alojarse sin backend adicional.
