"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"

// ============================================
// CONFIGURACION DE TRADUCCIONES
// Archivo: /contexts/language-context.tsx
// Agrega nuevas traducciones aqui
// ============================================
export const translations = {
  es: {
    // Header
    nav_home: "Inicio",
    nav_pricing: "Precios",
    nav_about: "Sobre Nosotros",
    nav_login: "Iniciar Sesion",
    nav_dashboard: "Mi Panel",
    nav_logout: "Cerrar Sesion",
    
    // Hero
    hero_badge: "Software de Punto de Venta",
    hero_title_1: "El software POS que",
    hero_title_2: "tu negocio necesita",
    hero_subtitle: "Cash Flow POS es el software de punto de venta mas completo del mercado. Descargalo gratis o adquiere la version profesional con todas las funciones.",
    hero_cta_download: "Descargar Gratis",
    hero_cta_pricing: "Ver Planes y Precios",
    hero_trust_secure: "100% Seguro",
    hero_trust_cloud: "Respaldo en la Nube",
    hero_trust_multi: "Multiplataforma",
    hero_feature_1_title: "Facil de Usar",
    hero_feature_1_desc: "Interfaz intuitiva que cualquier empleado puede aprender en minutos. Sin complicaciones.",
    hero_feature_2_title: "Reportes Completos",
    hero_feature_2_desc: "Analiza ventas, inventario, clientes y mas con reportes detallados en tiempo real.",
    hero_feature_3_title: "Sincronizacion en la Nube",
    hero_feature_3_desc: "Accede a tu informacion desde cualquier dispositivo con sincronizacion automatica.",
    
    // Footer
    footer_description: "Software de punto de venta inteligente para gestionar tu negocio de manera eficiente.",
    footer_links: "Enlaces",
    footer_social: "Redes Sociales",
    footer_copyright: "Todos los derechos reservados.",
    
    // Login
    login_welcome: "Bienvenido de nuevo",
    login_create: "Crea tu cuenta",
    login_subtitle: "Ingresa tus credenciales para continuar",
    login_register_subtitle: "Registrate para comenzar a usar Cash Flow POS",
    login_google: "Continuar con Google",
    login_microsoft: "Continuar con Microsoft",
    login_or: "o continua con email",
    login_name: "Nombre completo",
    login_email: "Correo electronico",
    login_password: "Contrasena",
    login_remember: "Recordarme",
    login_forgot: "Olvidaste tu contrasena?",
    login_submit: "Iniciar Sesion",
    login_submit_register: "Crear Cuenta",
    login_no_account: "No tienes cuenta?",
    login_has_account: "Ya tienes cuenta?",
    login_register: "Registrate",
    login_signin: "Inicia sesion",
    login_terms: "Al iniciar sesion, aceptas nuestros",
    login_terms_link: "Terminos de Servicio",
    login_privacy: "Politica de Privacidad",
    login_back: "Volver al inicio",
    login_loading: "Cargando...",
    login_loading_signin: "Iniciando sesion...",
    login_loading_register: "Creando cuenta...",
    login_min_chars: "Minimo 6 caracteres",
    
    // Productos
    products_title: "Descarga",
    products_highlight: "Cash Flow POS",
    products_subtitle: "Nuestro software de punto de venta esta disponible en version gratuita o profesional. Elige la licencia que mejor se adapte a tu negocio.",
    products_monthly: "Mensual",
    products_yearly: "Anual",
    products_save: "Ahorra",
    products_recommended: "Recomendado",
    products_free_name: "Version Gratuita",
    products_free_desc: "Descarga gratis y comienza a vender hoy",
    products_pro_name: "Version Profesional",
    products_pro_desc: "Licencia completa con todas las funciones",
    products_download_free: "Descargar Gratis",
    products_already_downloaded: "Ya descargado",
    products_buy_license: "Comprar Licencia",
    products_license_active: "Licencia Activa",
    products_per_month: "/mes",
    products_per_year: "/ano",
    products_equals: "Equivale a",
    products_questions: "Tienes preguntas?",
    products_contact: "Contactanos",
    
    // About
    about_title: "Sobre",
    about_highlight: "Nosotros",
    about_subtitle: "Conoce la mision, vision y objetivos de Cash Flow POS, el sistema que transforma la gestion de tu negocio.",
    about_mission: "Nuestra Mision",
    about_vision: "Nuestra Vision",
    about_objectives_badge: "Nuestros Objetivos",
    about_objectives_title: "Lo que nos impulsa",
    about_objectives_subtitle: "Trabajamos dia a dia para alcanzar metas que generen impacto positivo.",
    about_values_title: "Nuestros Valores",
    about_values_subtitle: "Los principios que guian cada decision que tomamos.",
    about_value_1: "Colaboracion",
    about_value_1_desc: "Trabajamos juntos para lograr resultados extraordinarios.",
    about_value_2: "Excelencia",
    about_value_2_desc: "Nos esforzamos por superar los estandares mas altos.",
    about_value_3: "Impacto Global",
    about_value_3_desc: "Creamos soluciones que trascienden fronteras.",
    
    // Dashboard
    dashboard_title: "Mi Cuenta",
    dashboard_subtitle: "Gestiona tu licencia de Cash Flow POS y descarga el software",
    dashboard_license: "Tu licencia",
    dashboard_license_pro: "Licencia Profesional",
    dashboard_license_free: "Version Gratuita",
    dashboard_license_active: "Licencia activa - Acceso a todas las funciones",
    dashboard_upgrade_hint: "Actualiza a la version profesional para desbloquear todas las funciones",
    dashboard_download: "Descargar Software",
    dashboard_upgrade: "Actualizar Licencia",
    dashboard_downloads: "Descargas Disponibles",
    dashboard_download_exe: "Descargar .exe",
    dashboard_download_dmg: "Descargar .dmg",
    dashboard_download_linux: "Descargar .AppImage",
    dashboard_pro_only: "Solo en version Pro",
    dashboard_resources: "Recursos",
    dashboard_manual: "Manual de Usuario",
    dashboard_manual_desc: "Guia completa del software",
    manual_modal_title: "Descargar Manual de Usuario",
    manual_modal_subtitle: "Selecciona el idioma del manual",
    manual_spanish: "Espanol",
    manual_english: "Ingles",
    manual_spanish_desc: "Manual de Usuario en espanol",
    manual_english_desc: "User Manual in English",
    manual_cancel: "Cancelar",
    dashboard_help: "Centro de Ayuda",
    dashboard_help_desc: "Preguntas frecuentes",
    dashboard_updates: "Actualizaciones",
    dashboard_updates_desc: "Historial de versiones",
    dashboard_manage: "Gestionar Licencia",
    dashboard_manage_desc: "Ver planes y precios",
    dashboard_account: "Informacion de la Cuenta",
    dashboard_name: "Nombre",
    dashboard_email: "Email",
    dashboard_license_type: "Tipo de Licencia",
    dashboard_member_since: "Miembro desde",
    dashboard_pro: "Profesional",
    dashboard_free: "Gratuita",
  },
  en: {
    // Header
    nav_home: "Home",
    nav_pricing: "Pricing",
    nav_about: "About Us",
    nav_login: "Sign In",
    nav_dashboard: "My Dashboard",
    nav_logout: "Sign Out",
    
    // Hero
    hero_badge: "Point of Sale Software",
    hero_title_1: "The POS software",
    hero_title_2: "your business needs",
    hero_subtitle: "Cash Flow POS is the most complete point of sale software on the market. Download it for free or get the professional version with all features.",
    hero_cta_download: "Download Free",
    hero_cta_pricing: "View Plans & Pricing",
    hero_trust_secure: "100% Secure",
    hero_trust_cloud: "Cloud Backup",
    hero_trust_multi: "Cross-platform",
    hero_feature_1_title: "Easy to Use",
    hero_feature_1_desc: "Intuitive interface that any employee can learn in minutes. No complications.",
    hero_feature_2_title: "Complete Reports",
    hero_feature_2_desc: "Analyze sales, inventory, customers and more with detailed real-time reports.",
    hero_feature_3_title: "Cloud Sync",
    hero_feature_3_desc: "Access your information from any device with automatic synchronization.",
    
    // Footer
    footer_description: "Smart point of sale software to manage your business efficiently.",
    footer_links: "Links",
    footer_social: "Social Media",
    footer_copyright: "All rights reserved.",
    
    // Login
    login_welcome: "Welcome back",
    login_create: "Create your account",
    login_subtitle: "Enter your credentials to continue",
    login_register_subtitle: "Sign up to start using Cash Flow POS",
    login_google: "Continue with Google",
    login_microsoft: "Continue with Microsoft",
    login_or: "or continue with email",
    login_name: "Full name",
    login_email: "Email address",
    login_password: "Password",
    login_remember: "Remember me",
    login_forgot: "Forgot your password?",
    login_submit: "Sign In",
    login_submit_register: "Create Account",
    login_no_account: "Don't have an account?",
    login_has_account: "Already have an account?",
    login_register: "Sign up",
    login_signin: "Sign in",
    login_terms: "By signing in, you agree to our",
    login_terms_link: "Terms of Service",
    login_privacy: "Privacy Policy",
    login_back: "Back to home",
    login_loading: "Loading...",
    login_loading_signin: "Signing in...",
    login_loading_register: "Creating account...",
    login_min_chars: "Minimum 6 characters",
    
    // Productos
    products_title: "Download",
    products_highlight: "Cash Flow POS",
    products_subtitle: "Our point of sale software is available in free or professional version. Choose the license that best suits your business.",
    products_monthly: "Monthly",
    products_yearly: "Yearly",
    products_save: "Save",
    products_recommended: "Recommended",
    products_free_name: "Free Version",
    products_free_desc: "Download free and start selling today",
    products_pro_name: "Professional Version",
    products_pro_desc: "Complete license with all features",
    products_download_free: "Download Free",
    products_already_downloaded: "Already downloaded",
    products_buy_license: "Buy License",
    products_license_active: "License Active",
    products_per_month: "/month",
    products_per_year: "/year",
    products_equals: "Equals to",
    products_questions: "Have questions?",
    products_contact: "Contact us",
    
    // About
    about_title: "About",
    about_highlight: "Us",
    about_subtitle: "Learn about the mission, vision and goals of Cash Flow POS, the system that transforms your business management.",
    about_mission: "Our Mission",
    about_vision: "Our Vision",
    about_objectives_badge: "Our Objectives",
    about_objectives_title: "What drives us",
    about_objectives_subtitle: "We work every day to achieve goals that generate positive impact.",
    about_values_title: "Our Values",
    about_values_subtitle: "The principles that guide every decision we make.",
    about_value_1: "Collaboration",
    about_value_1_desc: "We work together to achieve extraordinary results.",
    about_value_2: "Excellence",
    about_value_2_desc: "We strive to exceed the highest standards.",
    about_value_3: "Global Impact",
    about_value_3_desc: "We create solutions that transcend borders.",
    
    // Dashboard
    dashboard_title: "My Account",
    dashboard_subtitle: "Manage your Cash Flow POS license and download the software",
    dashboard_license: "Your license",
    dashboard_license_pro: "Professional License",
    dashboard_license_free: "Free Version",
    dashboard_license_active: "Active license - Access to all features",
    dashboard_upgrade_hint: "Upgrade to professional version to unlock all features",
    dashboard_download: "Download Software",
    dashboard_upgrade: "Upgrade License",
    dashboard_downloads: "Available Downloads",
    dashboard_download_exe: "Download .exe",
    dashboard_download_dmg: "Download .dmg",
    dashboard_download_linux: "Download .AppImage",
    dashboard_pro_only: "Pro version only",
    dashboard_resources: "Resources",
    dashboard_manual: "User Manual",
    dashboard_manual_desc: "Complete software guide",
    manual_modal_title: "Download User Manual",
    manual_modal_subtitle: "Select the manual language",
    manual_spanish: "Spanish",
    manual_english: "English",
    manual_spanish_desc: "User Manual in Spanish",
    manual_english_desc: "User Manual in English",
    manual_cancel: "Cancel",
    dashboard_help: "Help Center",
    dashboard_help_desc: "Frequently asked questions",
    dashboard_updates: "Updates",
    dashboard_updates_desc: "Version history",
    dashboard_manage: "Manage License",
    dashboard_manage_desc: "View plans and pricing",
    dashboard_account: "Account Information",
    dashboard_name: "Name",
    dashboard_email: "Email",
    dashboard_license_type: "License Type",
    dashboard_member_since: "Member since",
    dashboard_pro: "Professional",
    dashboard_free: "Free",
  },
}

type Language = "es" | "en"
type TranslationKey = keyof typeof translations.es

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: TranslationKey) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("es")

  useEffect(() => {
    const saved = localStorage.getItem("cashflow_language") as Language
    if (saved && (saved === "es" || saved === "en")) {
      setLanguageState(saved)
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem("cashflow_language", lang)
  }

  const t = (key: TranslationKey): string => {
    return translations[language][key] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
