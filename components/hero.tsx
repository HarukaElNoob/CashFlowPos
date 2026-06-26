"use client"

import Link from "next/link"
import { ArrowRight, Download, Shield, Monitor, BarChart3, Cloud, Smartphone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/language-context"

export function Hero() {
  const { t } = useLanguage()

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16">
      {/* Background Effect */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-accent/10 border border-accent/30 rounded-full mb-6 sm:mb-8">
            <Monitor className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent" />
            <span className="text-xs sm:text-sm text-accent font-medium">{t("hero_badge")}</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold text-foreground mb-4 sm:mb-6 text-balance">
            {t("hero_title_1")}{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{t("hero_title_2")}</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 sm:mb-10 px-2 text-pretty">
            {t("hero_subtitle")}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/productos">
              <Button size="lg" className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground hover:from-primary/90 hover:to-primary/70 px-8 shadow-lg shadow-primary/25">
                <Download className="w-4 h-4 mr-2" />
                {t("hero_cta_download")}
              </Button>
            </Link>
            <Link href="/productos">
              <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent/10 hover:border-accent px-8">
                {t("hero_cta_pricing")}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 mt-8 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-accent" />
              {t("hero_trust_secure")}
            </span>
            <span className="flex items-center gap-2">
              <Cloud className="w-4 h-4 text-primary" />
              {t("hero_trust_cloud")}
            </span>
            <span className="flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-accent" />
              {t("hero_trust_multi")}
            </span>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-12 sm:mt-20">
          <div className="p-5 sm:p-6 bg-card border border-border hover:border-primary/50 rounded-xl transition-colors group">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg flex items-center justify-center mb-3 sm:mb-4 group-hover:from-primary/30 group-hover:to-primary/10 transition-colors">
              <Monitor className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
            </div>
            <h3 className="text-foreground font-semibold text-base sm:text-lg mb-2">{t("hero_feature_1_title")}</h3>
            <p className="text-muted-foreground text-sm sm:text-base">
              {t("hero_feature_1_desc")}
            </p>
          </div>

          <div className="p-5 sm:p-6 bg-card border border-border hover:border-accent/50 rounded-xl transition-colors group">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-accent/20 to-accent/5 rounded-lg flex items-center justify-center mb-3 sm:mb-4 group-hover:from-accent/30 group-hover:to-accent/10 transition-colors">
              <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
            </div>
            <h3 className="text-foreground font-semibold text-base sm:text-lg mb-2">{t("hero_feature_2_title")}</h3>
            <p className="text-muted-foreground text-sm sm:text-base">
              {t("hero_feature_2_desc")}
            </p>
          </div>

          <div className="p-5 sm:p-6 bg-card border border-border hover:border-primary/50 rounded-xl transition-colors group sm:col-span-2 lg:col-span-1">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-primary/20 to-accent/10 rounded-lg flex items-center justify-center mb-3 sm:mb-4 group-hover:from-primary/30 group-hover:to-accent/20 transition-colors">
              <Cloud className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
            </div>
            <h3 className="text-foreground font-semibold text-base sm:text-lg mb-2">{t("hero_feature_3_title")}</h3>
            <p className="text-muted-foreground text-sm sm:text-base">
              {t("hero_feature_3_desc")}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
