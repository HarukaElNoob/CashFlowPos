"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Check, X, Zap, Building2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useAuth } from "@/contexts/auth-context"
import { useLanguage } from "@/contexts/language-context"

// Caracteristicas de los planes (con claves para traduccion futura)
const planesConfig = {
  gratis: {
    precioMensual: 0,
    precioAnual: 0,
    icono: Zap,
    destacado: false,
    caracteristicas: [
      { es: "Software completo para Windows/Mac", en: "Complete software for Windows/Mac", incluido: true },
      { es: "Hasta 50 productos en inventario", en: "Up to 50 products in inventory", incluido: true },
      { es: "1 caja/punto de venta", en: "1 cash register/point of sale", incluido: true },
      { es: "Reportes basicos de ventas", en: "Basic sales reports", incluido: true },
      { es: "Actualizaciones gratuitas", en: "Free updates", incluido: true },
      { es: "Productos ilimitados", en: "Unlimited products", incluido: false },
      { es: "Multiples cajas/sucursales", en: "Multiple registers/branches", incluido: false },
      { es: "Sincronizacion en la nube", en: "Cloud synchronization", incluido: false },
      { es: "Soporte tecnico prioritario", en: "Priority technical support", incluido: false },
    ],
  },
  profesional: {
    precioMensual: 29.99,
    precioAnual: 299.99,
    icono: Building2,
    destacado: true,
    caracteristicas: [
      { es: "Software para Windows/Mac/Linux", en: "Software for Windows/Mac/Linux", incluido: true },
      { es: "Productos ilimitados", en: "Unlimited products", incluido: true },
      { es: "Sucursales y cajas ilimitadas", en: "Unlimited branches and registers", incluido: true },
      { es: "Sincronizacion en la nube", en: "Cloud synchronization", incluido: true },
      { es: "Reportes avanzados y exportacion", en: "Advanced reports and export", incluido: true },
      { es: "Facturacion electronica integrada", en: "Integrated electronic invoicing", incluido: true },
      { es: "Multi-usuario con permisos", en: "Multi-user with permissions", incluido: true },
      { es: "API para integraciones", en: "API for integrations", incluido: true },
      { es: "Soporte tecnico 24/7", en: "24/7 technical support", incluido: true },
    ],
  },
}

export default function ProductosPage() {
  const [facturacionAnual, setFacturacionAnual] = useState(false)
  const { user, updatePlan } = useAuth()
  const { t, language } = useLanguage()
  const router = useRouter()

  const handleSeleccionarPlan = (plan: "gratis" | "profesional") => {
    if (!user) {
      router.push("/login")
      return
    }

    if (plan === "profesional") {
      const confirmacion = window.confirm(
        language === "es" 
          ? `Confirmar compra de licencia Profesional por $${facturacionAnual ? planesConfig.profesional.precioAnual + "/año" : planesConfig.profesional.precioMensual + "/mes"}?\n\nRecibiras un email con el enlace de descarga y tu clave de licencia.`
          : `Confirm Professional license purchase for $${facturacionAnual ? planesConfig.profesional.precioAnual + "/year" : planesConfig.profesional.precioMensual + "/month"}?\n\nYou will receive an email with the download link and your license key.`
      )
      if (confirmacion) {
        updatePlan("profesional")
        alert(language === "es" ? "Licencia activada! Revisa tu email para descargar el software." : "License activated! Check your email to download the software.")
        router.push("/dashboard")
      }
    } else {
      updatePlan("gratis")
      alert(language === "es" ? "Descarga iniciada! Revisa tu carpeta de descargas." : "Download started! Check your downloads folder.")
      router.push("/dashboard")
    }
  }

  const calcularAhorro = () => {
    const costoAnualMensual = planesConfig.profesional.precioMensual * 12
    const ahorro = costoAnualMensual - planesConfig.profesional.precioAnual
    return ahorro.toFixed(2)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-grow pt-24 sm:pt-32 pb-16 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12 sm:mb-16">
            <h1 className="text-3xl sm:text-5xl font-bold text-foreground mb-4 text-balance">
              {t("products_title")} <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{t("products_highlight")}</span>
            </h1>
            <p className="text-base sm:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              {t("products_subtitle")}
            </p>
          </div>

          {/* Toggle Mensual/Anual */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <span className={`text-sm sm:text-base ${!facturacionAnual ? "text-foreground font-medium" : "text-muted-foreground"}`}>
              {t("products_monthly")}
            </span>
            <button
              onClick={() => setFacturacionAnual(!facturacionAnual)}
              className={`relative w-14 h-7 rounded-full transition-colors ${
                facturacionAnual ? "bg-gradient-to-r from-primary to-accent" : "bg-secondary"
              }`}
              aria-label={language === "es" ? "Cambiar entre facturacion mensual y anual" : "Toggle between monthly and yearly billing"}
            >
              <span
                className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform shadow-md ${
                  facturacionAnual ? "translate-x-8" : "translate-x-1"
                }`}
              />
            </button>
            <span className={`text-sm sm:text-base ${facturacionAnual ? "text-foreground font-medium" : "text-muted-foreground"}`}>
              {t("products_yearly")}
            </span>
            {facturacionAnual && (
              <span className="text-xs sm:text-sm bg-accent/20 text-accent font-medium px-3 py-1 rounded-full">
                {t("products_save")} ${calcularAhorro()}
              </span>
            )}
          </div>

          {/* Planes */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
            {/* Plan Gratis */}
            <div className="relative bg-card border border-border rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-muted rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-foreground">{t("products_free_name")}</h3>
                  <p className="text-sm text-muted-foreground">{t("products_free_desc")}</p>
                </div>
              </div>

              <div className="mb-6">
                <span className="text-4xl sm:text-5xl font-bold text-foreground">$0</span>
                <span className="text-muted-foreground">{t("products_per_month")}</span>
              </div>

              <Button
                onClick={() => handleSeleccionarPlan("gratis")}
                variant="outline"
                className="w-full mb-6 h-11 border-border hover:bg-secondary"
              >
                {user?.plan === "gratis" ? t("products_already_downloaded") : t("products_download_free")}
              </Button>

              <ul className="space-y-3">
                {planesConfig.gratis.caracteristicas.map((caracteristica, index) => (
                  <li key={index} className="flex items-center gap-3">
                    {caracteristica.incluido ? (
                      <Check className="w-5 h-5 text-primary flex-shrink-0" />
                    ) : (
                      <X className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                    )}
                    <span className={caracteristica.incluido ? "text-foreground" : "text-muted-foreground"}>
                      {language === "es" ? caracteristica.es : caracteristica.en}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Plan Profesional */}
            <div className="relative bg-card border-2 border-accent/50 rounded-2xl p-6 sm:p-8 shadow-lg shadow-accent/10">
              {/* Badge Recomendado */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="bg-gradient-to-r from-accent to-accent/80 text-accent-foreground text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full shadow-md">
                  {t("products_recommended")}
                </span>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-accent/20 to-accent/5 rounded-lg flex items-center justify-center">
                  <Building2 className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-foreground">{t("products_pro_name")}</h3>
                  <p className="text-sm text-muted-foreground">{t("products_pro_desc")}</p>
                </div>
              </div>

              <div className="mb-6">
                <span className="text-4xl sm:text-5xl font-bold text-foreground">
                  ${facturacionAnual ? planesConfig.profesional.precioAnual : planesConfig.profesional.precioMensual}
                </span>
                <span className="text-muted-foreground">{facturacionAnual ? t("products_per_year") : t("products_per_month")}</span>
                {facturacionAnual && (
                  <p className="text-sm text-primary mt-1">
                    {t("products_equals")} ${(planesConfig.profesional.precioAnual / 12).toFixed(2)}{t("products_per_month")}
                  </p>
                )}
              </div>

              <Button
                onClick={() => handleSeleccionarPlan("profesional")}
                className="w-full mb-6 h-11 bg-gradient-to-r from-accent to-accent/80 text-accent-foreground hover:from-accent/90 hover:to-accent/70 font-semibold shadow-md"
              >
                {user?.plan === "profesional" ? t("products_license_active") : t("products_buy_license")}
              </Button>

              <ul className="space-y-3">
                {planesConfig.profesional.caracteristicas.map((caracteristica, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="text-foreground">
                      {language === "es" ? caracteristica.es : caracteristica.en}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* FAQ o Contacto */}
          <div className="mt-16 text-center">
            <p className="text-muted-foreground">
              {t("products_questions")}{" "}
              <Link href="/sobre-nosotros" className="text-primary hover:underline">
                {t("products_contact")}
              </Link>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
