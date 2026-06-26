"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { User, CreditCard, LogOut, Download, Key, HelpCircle, FileText, RefreshCw, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/contexts/auth-context"
import { useLanguage } from "@/contexts/language-context"
import { LanguageSwitcher } from "@/components/language-switcher"

export default function DashboardPage() {
  const { user, isLoading, logout } = useAuth()
  const { t, language } = useLanguage()
  const router = useRouter()
  const [showManualModal, setShowManualModal] = useState(false)

  // Abrir el manual en el idioma seleccionado
  const handleDownloadManual = (lang: "es" | "en") => {
    const url = lang === "es" ? "/manuales/manual-usuario-es.pdf" : "/manuales/user-manual-en.pdf"
    window.open(url, "_blank")
    setShowManualModal(false)
  }

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  const handleDescargar = () => {
    alert(language === "es" 
      ? "Descarga iniciada! El instalador de Cash Flow POS se esta descargando..."
      : "Download started! The Cash Flow POS installer is downloading..."
    )
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full" />
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <img src="/images/logo.png" alt="Cash Flow POS" className="w-8 h-8 rounded-lg object-contain" />
              <span className="text-foreground font-bold text-lg sm:text-xl">Cash Flow POS</span>
            </Link>

            <div className="flex items-center gap-2 sm:gap-4">
              <span className="hidden sm:block text-sm text-muted-foreground">
                {user.name}
              </span>
              <LanguageSwitcher />
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="border-border"
              >
                <LogOut className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">{t("nav_logout")}</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            {t("dashboard_title")}
          </h1>
          <p className="text-muted-foreground">
            {t("dashboard_subtitle")}
          </p>
        </div>

        {/* License Info Card */}
        <div className={`rounded-xl p-6 mb-8 border ${user.plan === "profesional" ? "bg-accent/5 border-accent/30" : "bg-card border-border"}`}>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Key className={`w-5 h-5 ${user.plan === "profesional" ? "text-accent" : "text-primary"}`} />
                <span className="text-sm text-muted-foreground">{t("dashboard_license")}</span>
              </div>
              <h2 className="text-xl font-bold text-foreground">
                {user.plan === "profesional" ? t("dashboard_license_pro") : t("dashboard_license_free")}
              </h2>
              {user.plan === "gratis" && (
                <p className="text-sm text-muted-foreground mt-1">
                  {t("dashboard_upgrade_hint")}
                </p>
              )}
              {user.plan === "profesional" && (
                <p className="text-sm text-accent mt-1 font-medium">
                  {t("dashboard_license_active")}
                </p>
              )}
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <Button 
                onClick={handleDescargar}
                className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground hover:from-primary/90 hover:to-primary/70 shadow-md"
              >
                <Download className="w-4 h-4 mr-2" />
                {t("dashboard_download")}
              </Button>
              {user.plan === "gratis" && (
                <Link href="/productos">
                  <Button variant="outline" className="w-full border-accent text-accent hover:bg-accent/10">
                    {t("dashboard_upgrade")}
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Downloads Section */}
        <div className="bg-card border border-border rounded-xl p-6 mb-8">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Download className="w-5 h-5 text-accent" />
            {t("dashboard_downloads")}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button 
              onClick={handleDescargar}
              className="p-4 bg-secondary rounded-lg text-left hover:bg-secondary/80 transition-colors group"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
                  <span className="text-blue-600 font-bold text-sm">W</span>
                </div>
                <div>
                  <p className="font-medium text-foreground">Windows</p>
                  <p className="text-xs text-muted-foreground">v2.1.0 - 85 MB</p>
                </div>
              </div>
              <p className="text-sm text-primary group-hover:underline">{t("dashboard_download_exe")}</p>
            </button>

            <button 
              onClick={handleDescargar}
              className="p-4 bg-secondary rounded-lg text-left hover:bg-secondary/80 transition-colors group"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-gray-500/10 rounded-lg flex items-center justify-center">
                  <span className="text-gray-600 font-bold text-sm">M</span>
                </div>
                <div>
                  <p className="font-medium text-foreground">macOS</p>
                  <p className="text-xs text-muted-foreground">v2.1.0 - 92 MB</p>
                </div>
              </div>
              <p className="text-sm text-primary group-hover:underline">{t("dashboard_download_dmg")}</p>
            </button>

            <button 
              onClick={handleDescargar}
              className={`p-4 bg-secondary rounded-lg text-left transition-colors group ${user.plan === "gratis" ? "opacity-50 cursor-not-allowed" : "hover:bg-secondary/80"}`}
              disabled={user.plan === "gratis"}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-orange-500/10 rounded-lg flex items-center justify-center">
                  <span className="text-orange-600 font-bold text-sm">L</span>
                </div>
                <div>
                  <p className="font-medium text-foreground">Linux</p>
                  <p className="text-xs text-muted-foreground">v2.1.0 - 78 MB</p>
                </div>
              </div>
              {user.plan === "gratis" ? (
                <p className="text-sm text-muted-foreground">{t("dashboard_pro_only")}</p>
              ) : (
                <p className="text-sm text-primary group-hover:underline">{t("dashboard_download_linux")}</p>
              )}
            </button>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-card border border-border rounded-xl p-6 mb-8">
          <h3 className="text-lg font-semibold text-foreground mb-4">{t("dashboard_resources")}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <button 
              onClick={() => setShowManualModal(true)}
              className="p-4 bg-secondary rounded-lg text-left hover:bg-secondary/80 transition-colors border border-transparent hover:border-primary/30"
            >
              <FileText className="w-6 h-6 text-primary mb-2" />
              <p className="font-medium text-foreground">{t("dashboard_manual")}</p>
              <p className="text-sm text-muted-foreground">{t("dashboard_manual_desc")}</p>
            </button>

            <button className="p-4 bg-secondary rounded-lg text-left hover:bg-secondary/80 transition-colors border border-transparent hover:border-accent/30">
              <HelpCircle className="w-6 h-6 text-accent mb-2" />
              <p className="font-medium text-foreground">{t("dashboard_help")}</p>
              <p className="text-sm text-muted-foreground">{t("dashboard_help_desc")}</p>
            </button>

            <button className="p-4 bg-secondary rounded-lg text-left hover:bg-secondary/80 transition-colors border border-transparent hover:border-primary/30">
              <RefreshCw className="w-6 h-6 text-primary mb-2" />
              <p className="font-medium text-foreground">{t("dashboard_updates")}</p>
              <p className="text-sm text-muted-foreground">{t("dashboard_updates_desc")}</p>
            </button>

            <Link href="/productos" className="p-4 bg-secondary rounded-lg text-left hover:bg-secondary/80 transition-colors border border-transparent hover:border-accent/30">
              <CreditCard className="w-6 h-6 text-accent mb-2" />
              <p className="font-medium text-foreground">{t("dashboard_manage")}</p>
              <p className="text-sm text-muted-foreground">{t("dashboard_manage_desc")}</p>
            </Link>
          </div>
        </div>

        {/* Account Info */}
        <div className="bg-card border border-border rounded-xl p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <User className="w-5 h-5 text-primary" />
            {t("dashboard_account")}
          </h3>
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 border-b border-border gap-1">
              <span className="text-muted-foreground">{t("dashboard_name")}</span>
              <span className="text-foreground">{user.name}</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 border-b border-border gap-1">
              <span className="text-muted-foreground">{t("dashboard_email")}</span>
              <span className="text-foreground">{user.email}</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 border-b border-border gap-1">
              <span className="text-muted-foreground">{t("dashboard_license_type")}</span>
              <span className={`font-medium ${user.plan === "profesional" ? "text-accent" : "text-foreground"}`}>
                {user.plan === "profesional" ? t("dashboard_pro") : t("dashboard_free")}
              </span>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 gap-1">
              <span className="text-muted-foreground">{t("dashboard_member_since")}</span>
              <span className="text-foreground">
                {new Date(user.createdAt).toLocaleDateString(language === "es" ? "es-ES" : "en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>
          </div>
        </div>
      </main>

      {/* Modal de seleccion de idioma del manual */}
      {showManualModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/40 backdrop-blur-sm"
          onClick={() => setShowManualModal(false)}
        >
          <div 
            className="bg-card border border-border rounded-2xl p-6 w-full max-w-md shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground">{t("manual_modal_title")}</h3>
                  <p className="text-sm text-muted-foreground">{t("manual_modal_subtitle")}</p>
                </div>
              </div>
              <button
                onClick={() => setShowManualModal(false)}
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label={t("manual_cancel")}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
              {/* Espanol */}
              <button
                onClick={() => handleDownloadManual("es")}
                className="p-4 bg-secondary rounded-xl text-left hover:bg-primary/10 hover:border-primary border border-transparent transition-colors group"
              >
                <div className="text-3xl mb-2">ES</div>
                <p className="font-semibold text-foreground group-hover:text-primary">{t("manual_spanish")}</p>
                <p className="text-xs text-muted-foreground mt-1">{t("manual_spanish_desc")}</p>
                <div className="flex items-center gap-1 mt-3 text-sm text-primary">
                  <Download className="w-4 h-4" />
                  PDF
                </div>
              </button>

              {/* Ingles */}
              <button
                onClick={() => handleDownloadManual("en")}
                className="p-4 bg-secondary rounded-xl text-left hover:bg-accent/10 hover:border-accent border border-transparent transition-colors group"
              >
                <div className="text-3xl mb-2">EN</div>
                <p className="font-semibold text-foreground group-hover:text-accent">{t("manual_english")}</p>
                <p className="text-xs text-muted-foreground mt-1">{t("manual_english_desc")}</p>
                <div className="flex items-center gap-1 mt-3 text-sm text-accent">
                  <Download className="w-4 h-4" />
                  PDF
                </div>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
