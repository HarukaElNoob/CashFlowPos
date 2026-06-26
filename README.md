# Cash Flow POS

**Cash Flow POS es un SOFTWARE de punto de venta que se vende y distribuye.** Esta pagina web es el sitio comercial donde los usuarios pueden conocer el producto, crear una cuenta, descargar el software y gestionar su licencia.

---

## Concepto del Proyecto

- **La pagina web NO es el punto de venta** - Es el sitio comercial del producto
- **Cash Flow POS es un software descargable** - Disponible para Windows, macOS y Linux
- **Modelo de negocio:** Version gratuita + Version profesional de pago (mensual o anual)
- **El dashboard** es para gestionar la cuenta y licencia, no para usar el POS

---

## Librerias Utilizadas

### Dependencias Principales

| Libreria | Version | Descripcion |
|----------|---------|-------------|
| **Next.js** | 16+ | Framework de React para aplicaciones web con SSR y SSG |
| **React** | 19+ | Libreria para construir interfaces de usuario |
| **Tailwind CSS** | 4 | Framework de CSS utilitario para estilos responsivos |
| **Lucide React** | latest | Libreria de iconos SVG para React |
| **shadcn/ui** | latest | Componentes de UI accesibles y personalizables |
| **next/image** | (incluido) | Optimizacion automatica de imagenes |
| **next/font** | (incluido) | Carga optimizada de fuentes |

### Dependencias de Desarrollo

| Libreria | Descripcion |
|----------|-------------|
| **TypeScript** | Superset de JavaScript con tipado estatico |
| **ESLint** | Linter para JavaScript/TypeScript |
| **PostCSS** | Herramienta para transformar CSS |

---

## Logo y Colores

### Logo

El logo esta guardado en `/public/images/logo.png` y se usa en:
- Header: `/components/header.tsx`
- Footer: `/components/footer.tsx`
- Login: `/app/login/page.tsx`

### Paleta de Colores (basada en el logo)

La paleta completa incluye colores primarios, de acento, fondos y textos que crean una experiencia visual coherente:

| Variable | Color | Uso | Codigo OKLCH |
|----------|-------|-----|--------------|
| `--primary` | **Azul Teal** | Botones principales, links, iconos destacados | `oklch(0.60 0.15 200)` |
| `--accent` | **Dorado** | Badges, plan Pro, highlights premium | `oklch(0.78 0.14 85)` |
| `--background` | **Azul Oscuro** | Fondo principal de la pagina | `oklch(0.15 0.025 230)` |
| `--foreground` | **Blanco Cremoso** | Texto principal | `oklch(0.95 0.01 90)` |
| `--card` | **Azul Oscuro Claro** | Fondo de tarjetas y secciones | `oklch(0.18 0.025 230)` |
| `--secondary` | **Azul Intermedio** | Fondos secundarios, hover states | `oklch(0.22 0.025 230)` |
| `--border` | **Azul Grisaceo** | Bordes de cards e inputs | `oklch(0.30 0.025 230)` |
| `--muted-foreground` | **Gris Azulado** | Texto secundario/apagado | `oklch(0.60 0.01 230)` |

**Archivo de configuracion:** `/app/globals.css`

```css
:root {
  /* Colores principales */
  --primary: oklch(0.60 0.15 200);    /* Azul Teal del logo */
  --accent: oklch(0.78 0.14 85);      /* Dorado del logo */
  
  /* Fondos */
  --background: oklch(0.15 0.025 230); /* Fondo principal */
  --card: oklch(0.18 0.025 230);       /* Fondo de cards */
  --secondary: oklch(0.22 0.025 230);  /* Fondo secundario */
  
  /* Textos */
  --foreground: oklch(0.95 0.01 90);   /* Texto principal (blanco cremoso) */
  --muted-foreground: oklch(0.60 0.01 230); /* Texto secundario */
}
```

### Uso de Gradientes

Para elementos destacados se usan gradientes que combinan primary y accent:

```tsx
// Gradiente para titulos importantes
<span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
  Texto con Gradiente
</span>

// Boton con gradiente dorado (plan Pro)
<Button className="bg-gradient-to-r from-accent to-accent/80 text-accent-foreground">
  Comprar Licencia
</Button>

// Boton primario con gradiente teal
<Button className="bg-gradient-to-r from-primary to-primary/80">
  Descargar Gratis
</Button>
```

---

## Sistema de Idiomas (Internacionalizacion)

### Como Funciona

El sistema soporta **Espanol** e **Ingles** mediante React Context.

**Archivos:**
- Contexto: `/contexts/language-context.tsx`
- Componente selector: `/components/language-switcher.tsx`

### Usar Traducciones

```tsx
import { useLanguage } from "@/contexts/language-context"

function MiComponente() {
  const { t, language, setLanguage } = useLanguage()
  
  return (
    <div>
      <h1>{t("hero_title_1")}</h1>
      <p>Idioma actual: {language}</p>
      <button onClick={() => setLanguage("en")}>English</button>
    </div>
  )
}
```

### Agregar Nuevas Traducciones

**Archivo:** `/contexts/language-context.tsx`

```tsx
export const translations = {
  es: {
    mi_nueva_key: "Mi texto en espanol",
    // ... mas traducciones
  },
  en: {
    mi_nueva_key: "My text in English",
    // ... mas traducciones
  },
}
```

### Claves Disponibles

| Categoria | Claves |
|-----------|--------|
| **Header** | `nav_home`, `nav_pricing`, `nav_about`, `nav_login`, `nav_dashboard`, `nav_logout` |
| **Hero** | `hero_badge`, `hero_title_1`, `hero_title_2`, `hero_subtitle`, `hero_cta_download`, etc. |
| **Footer** | `footer_description`, `footer_links`, `footer_social`, `footer_copyright` |
| **Login** | `login_welcome`, `login_create`, `login_google`, `login_microsoft`, etc. |
| **Productos** | `products_title`, `products_monthly`, `products_yearly`, `products_save`, etc. |

---

## Sistema de Autenticacion

### Como Funciona

El sistema de autenticacion usa **React Context** + **localStorage** para manejar el estado del usuario.

**Los usuarios se almacenan de forma persistente.** Puedes crear todas las cuentas que quieras y todas quedan guardadas en el navegador (clave `cashflow_users`). Al iniciar sesion, el sistema valida el correo y contrasena contra las cuentas guardadas. La sesion activa se guarda en `cashflow_session`, por lo que el usuario permanece conectado al recargar la pagina.

**Archivo principal:** `/contexts/auth-context.tsx`

**Flujo de uso:**
1. El usuario crea una cuenta en `/login` (nombre, correo y contrasena minimo 6 caracteres)
2. La cuenta se guarda permanentemente en localStorage
3. Puede cerrar sesion e iniciar sesion de nuevo con las mismas credenciales
4. Se pueden crear multiples usuarios distintos

### Funciones Disponibles

```tsx
import { useAuth } from "@/contexts/auth-context"

const { user, isLoading, login, register, logout, updatePlan } = useAuth()

// Iniciar sesion
await login(email, password)

// Registrar nuevo usuario
await register(nombre, email, password)

// Cerrar sesion
logout()

// Actualizar plan del usuario
updatePlan("profesional") // o "gratis"
```

### Proveedores OAuth

El login soporta:
- **Google** (requiere configuracion en Google Cloud Console)
- **Microsoft** (requiere configuracion en Azure Portal)

**Nota:** GitHub fue removido. Para agregarlo de nuevo, edita `/app/login/page.tsx`.

### Para Migrar a Base de Datos Real

En `/contexts/auth-context.tsx`, modifica:
- `getStoredUsers()` - Reemplazar con consulta a BD
- `saveUsers()` - Reemplazar con insert/update a BD
- `getStoredSession()` - Reemplazar con verificacion de token/sesion
- `saveSession()` - Reemplazar con creacion de sesion en servidor

---

## Manual de Usuario (PDF)

### Como Funciona

En el dashboard, al hacer clic en el boton **"Manual de Usuario"** aparece un modal que permite elegir el idioma del manual. Segun la seleccion, se abre el PDF correspondiente en una nueva pestana.

**Archivos PDF:** `/public/manuales/`
- `manual-usuario-es.pdf` - Manual en espanol
- `user-manual-en.pdf` - Manual en ingles

**Logica del modal:** `/app/dashboard/page.tsx`

```tsx
const handleDownloadManual = (lang: "es" | "en") => {
  const url = lang === "es" 
    ? "/manuales/manual-usuario-es.pdf" 
    : "/manuales/user-manual-en.pdf"
  window.open(url, "_blank")
  setShowManualModal(false)
}
```

### Para Cambiar los PDF

Reemplaza los archivos en `/public/manuales/` manteniendo los mismos nombres, o actualiza las rutas en la funcion `handleDownloadManual`.

---

## Sistema de Licencias y Precios

### Configuracion de Planes

**Archivo:** `/app/productos/page.tsx`

El software se vende en dos versiones:

| Version | Precio | Caracteristicas |
|---------|--------|-----------------|
| **Gratuita** | $0 | Hasta 50 productos, 1 caja, reportes basicos |
| **Profesional** | $29.99/mes o $299.99/ano | Ilimitado, multi-sucursal, nube, soporte 24/7 |

### Para Integrar Pagos Reales (Stripe)

En `/app/productos/page.tsx`, buscar la funcion `handleSeleccionarPlan`:
```tsx
const handleSeleccionarPlan = (plan: "gratis" | "profesional") => {
  if (plan === "profesional") {
    // TODO: Integrar con Stripe Checkout
  }
}
```

---

## Como se hace Responsiva la Aplicacion

La responsividad se logra mediante **Tailwind CSS** utilizando sus **breakpoints predefinidos** con enfoque **mobile-first**.

### Breakpoints de Tailwind CSS

| Prefijo | Ancho Minimo | Dispositivos |
|---------|--------------|--------------|
| (ninguno) | 0px | Moviles pequenos (default) |
| `sm:` | 640px | Moviles grandes / tablets pequenas |
| `md:` | 768px | Tablets |
| `lg:` | 1024px | Laptops |
| `xl:` | 1280px | Escritorios |
| `2xl:` | 1536px | Pantallas grandes |

### Patron Mobile-First

Los estilos sin prefijo se aplican a TODOS los tamanos. Los prefijos (`sm:`, `md:`, etc.) aplican estilos desde ese breakpoint hacia arriba.

### Ejemplos en el Codigo

```tsx
// Texto que cambia de tamano segun el dispositivo
<h1 className="text-3xl sm:text-5xl lg:text-7xl">
  // text-3xl en moviles
  // text-5xl desde 640px
  // text-7xl desde 1024px
</h1>

// Grid que cambia columnas
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
  // 1 columna en moviles
  // 2 columnas desde 640px
  // 3 columnas desde 1024px
</div>

// Ocultar/mostrar elementos
<nav className="hidden md:flex">
  // Oculto en moviles, visible desde tablets
</nav>
```

---

## Estructura del Proyecto y Rutas de Modificacion

### Paginas

| Ruta URL | Archivo | Descripcion |
|----------|---------|-------------|
| `/` | `/app/page.tsx` | Landing page del software |
| `/login` | `/app/login/page.tsx` | Inicio de sesion y registro |
| `/productos` | `/app/productos/page.tsx` | Descargar software y ver licencias |
| `/dashboard` | `/app/dashboard/page.tsx` | Panel de gestion de licencia |
| `/sobre-nosotros` | `/app/sobre-nosotros/page.tsx` | Pagina Sobre Nosotros |

### Componentes

| Componente | Archivo | Que Modificar |
|------------|---------|---------------|
| Header/Navegacion | `/components/header.tsx` | Logo, enlaces, selector de idioma |
| Footer | `/components/footer.tsx` | Redes sociales, copyright |
| Hero (Inicio) | `/components/hero.tsx` | Mensaje del producto, CTAs |
| Selector Idioma | `/components/language-switcher.tsx` | Idiomas disponibles |

### Contextos

| Contexto | Archivo | Descripcion |
|----------|---------|-------------|
| AuthContext | `/contexts/auth-context.tsx` | Autenticacion y manejo de usuarios |
| LanguageContext | `/contexts/language-context.tsx` | Sistema de idiomas ES/EN |

---

## Guia de Modificacion Rapida

### 1. Cambiar Redes Sociales

**Archivo:** `/components/footer.tsx`

```tsx
const socialLinks = {
  facebook: "#", // Tu URL de Facebook
  twitter: "#",  // Tu URL de Twitter/X
  instagram: "#", // Tu URL de Instagram
  linkedin: "#", // Tu URL de LinkedIn
}
```

### 2. Cambiar Logo

1. Reemplaza el archivo `/public/images/logo.png`
2. El logo se actualiza automaticamente en header, footer y login

### 3. Cambiar Colores

**Archivo:** `/app/globals.css`

```css
:root {
  --primary: oklch(0.65 0.15 195);    /* Color principal (azul teal) */
  --accent: oklch(0.75 0.15 85);      /* Color de acento (dorado) */
  --background: oklch(0.12 0.02 220); /* Fondo */
}
```

### 4. Agregar Nuevo Idioma

**Archivo:** `/contexts/language-context.tsx`

```tsx
export const translations = {
  es: { /* traducciones espanol */ },
  en: { /* traducciones ingles */ },
  pt: { /* NUEVO: traducciones portugues */ },
}

type Language = "es" | "en" | "pt"
```

### 5. Cambiar Precios de Licencias

**Archivo:** `/app/productos/page.tsx`

```tsx
const planes = {
  profesional: {
    precioMensual: 29.99,  // Cambiar precio mensual
    precioAnual: 299.99,   // Cambiar precio anual
  },
}
```

### 6. Cambiar Mision, Vision y Objetivos

**Archivo:** `/app/sobre-nosotros/page.tsx`

```tsx
const companyInfo = {
  mision: "Tu texto de mision...",
  vision: "Tu texto de vision...",
  objetivos: [
    { titulo: "Objetivo 1", descripcion: "..." },
  ],
}
```

---

## Estructura de Carpetas

```
/
├── app/
│   ├── globals.css          # Estilos globales y variables CSS
│   ├── layout.tsx           # Layout principal (providers)
│   ├── page.tsx             # Landing page
│   ├── login/page.tsx       # Login y registro
│   ├── productos/page.tsx   # Descargas y licencias
│   ├── dashboard/page.tsx   # Panel de usuario
│   └── sobre-nosotros/page.tsx
├── components/
│   ├── header.tsx           # Navegacion con idioma
│   ├── footer.tsx           # Pie de pagina
│   ├── hero.tsx             # Seccion hero
│   ├── language-switcher.tsx # Selector de idioma
│   └── ui/                  # Componentes shadcn/ui
├── contexts/
│   ├── auth-context.tsx     # Autenticacion
│   └── language-context.tsx # Idiomas ES/EN
├── public/
│   └── images/
│       └── logo.png         # Logo de la empresa
└── README.md
```

---

## Comandos Utiles

```bash
# Instalar dependencias
pnpm install

# Iniciar servidor de desarrollo
pnpm dev

# Construir para produccion
pnpm build

# Iniciar servidor de produccion
pnpm start
```

---

## Proximos Pasos Sugeridos

1. **Integrar Stripe** para pagos reales de licencias
2. **Conectar base de datos** (Supabase/PostgreSQL) para usuarios
3. **Implementar OAuth real** con Google y Microsoft
4. **Crear el software POS real** (aplicacion desktop con Electron/Tauri)
5. **Configurar servidor de descargas** para los instaladores
6. **Agregar mas idiomas** (Portugues, Frances, etc.)
7. **Implementar recuperacion de contrasena**
#   C a s h F l o w P o s  
 