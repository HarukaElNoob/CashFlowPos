"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Target, Eye, Flag, Users, Award, Globe } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

// Contenido multilenguaje
const companyInfo = {
  es: {
    mision: "Simplificar la gestion de negocios mediante un sistema de punto de venta intuitivo y poderoso que permita a emprendedores y empresas optimizar sus ventas, inventario y finanzas.",
    vision: "Ser el sistema de punto de venta preferido por negocios de todos los tamanos en Latinoamerica, reconocido por su facilidad de uso, confiabilidad y soporte excepcional.",
    objetivos: [
      {
        titulo: "Facilidad de Uso",
        descripcion: "Crear una experiencia de usuario intuitiva que cualquier persona pueda dominar rapidamente.",
      },
      {
        titulo: "Confiabilidad Total",
        descripcion: "Garantizar un sistema estable y seguro disponible 24/7 para tu negocio.",
      },
      {
        titulo: "Soporte Excepcional",
        descripcion: "Brindar atencion personalizada y resolver cualquier duda o problema de forma inmediata.",
      },
    ],
  },
  en: {
    mision: "Simplify business management through an intuitive and powerful point of sale system that allows entrepreneurs and companies to optimize their sales, inventory and finances.",
    vision: "To be the preferred point of sale system for businesses of all sizes in Latin America, recognized for its ease of use, reliability and exceptional support.",
    objetivos: [
      {
        titulo: "Ease of Use",
        descripcion: "Create an intuitive user experience that anyone can master quickly.",
      },
      {
        titulo: "Total Reliability",
        descripcion: "Guarantee a stable and secure system available 24/7 for your business.",
      },
      {
        titulo: "Exceptional Support",
        descripcion: "Provide personalized attention and resolve any question or problem immediately.",
      },
    ],
  },
}

export default function SobreNosotrosPage() {
  const { t, language } = useLanguage()
  const info = companyInfo[language]

  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6 text-balance">
            {t("about_title")} <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{t("about_highlight")}</span>
          </h1>
          <p className="text-base sm:text-xl text-muted-foreground max-w-3xl mx-auto px-2 text-pretty">
            {t("about_subtitle")}
          </p>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Mision */}
            <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 hover:border-primary/50 transition-colors group">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-primary/20 to-primary/5 rounded-xl flex items-center justify-center mb-6 group-hover:from-primary/30 group-hover:to-primary/10 transition-colors">
                <Target className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4">{t("about_mission")}</h2>
              <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
                {info.mision}
              </p>
            </div>

            {/* Vision */}
            <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 hover:border-accent/50 transition-colors group">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-accent/20 to-accent/5 rounded-xl flex items-center justify-center mb-6 group-hover:from-accent/30 group-hover:to-accent/10 transition-colors">
                <Eye className="w-6 h-6 sm:w-7 sm:h-7 text-accent" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4">{t("about_vision")}</h2>
              <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
                {info.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Objectives Section */}
      <section className="py-16 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/30 rounded-full mb-6">
              <Flag className="w-4 h-4 text-accent" />
              <span className="text-sm text-accent font-medium">{t("about_objectives_badge")}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4">
              {t("about_objectives_title")}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t("about_objectives_subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {info.objetivos.map((objetivo, index) => (
              <div 
                key={index}
                className="bg-background border border-border rounded-xl p-6 hover:border-primary/50 transition-colors"
              >
                <div className="w-10 h-10 bg-primary text-primary-foreground rounded-lg flex items-center justify-center mb-4 font-bold">
                  {index + 1}
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-3">
                  {objetivo.titulo}
                </h3>
                <p className="text-muted-foreground">
                  {objetivo.descripcion}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4">
              {t("about_values_title")}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t("about_values_subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="text-center p-6 group">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:from-primary/30 group-hover:to-primary/10 transition-colors">
                <Users className="w-7 h-7 sm:w-8 sm:h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{t("about_value_1")}</h3>
              <p className="text-muted-foreground text-sm">
                {t("about_value_1_desc")}
              </p>
            </div>

            <div className="text-center p-6 group">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-accent/20 to-accent/5 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:from-accent/30 group-hover:to-accent/10 transition-colors">
                <Award className="w-7 h-7 sm:w-8 sm:h-8 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{t("about_value_2")}</h3>
              <p className="text-muted-foreground text-sm">
                {t("about_value_2_desc")}
              </p>
            </div>

            <div className="text-center p-6 group sm:col-span-2 lg:col-span-1">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-primary/20 to-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:from-primary/30 group-hover:to-accent/20 transition-colors">
                <Globe className="w-7 h-7 sm:w-8 sm:h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{t("about_value_3")}</h3>
              <p className="text-muted-foreground text-sm">
                {t("about_value_3_desc")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
