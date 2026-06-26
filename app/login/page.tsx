"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, ArrowLeft, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/contexts/auth-context"
import { useLanguage } from "@/contexts/language-context"
import { LanguageSwitcher } from "@/components/language-switcher"

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  )
}

function MicrosoftIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.4 11.4H2V2h9.4v9.4z" fill="#F25022"/>
      <path d="M22 11.4h-9.4V2H22v9.4z" fill="#7FBA00"/>
      <path d="M11.4 22H2v-9.4h9.4V22z" fill="#00A4EF"/>
      <path d="M22 22h-9.4v-9.4H22V22z" fill="#FFB900"/>
    </svg>
  )
}

export default function LoginPage() {
  const router = useRouter()
  const { login, register, user } = useAuth()
  const { t, language } = useLanguage()
  
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [isLogin, setIsLogin] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  if (user) {
    router.push("/dashboard")
    return null
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      if (isLogin) {
        const result = await login(email, password)
        if (result.success) {
          router.push("/dashboard")
        } else {
          setError(result.error || (language === "es" ? "Error al iniciar sesion" : "Error signing in"))
        }
      } else {
        if (!name.trim()) {
          setError(language === "es" ? "El nombre es requerido" : "Name is required")
          setIsLoading(false)
          return
        }
        const result = await register(name, email, password)
        if (result.success) {
          router.push("/dashboard")
        } else {
          setError(result.error || (language === "es" ? "Error al crear la cuenta" : "Error creating account"))
        }
      }
    } catch {
      setError(language === "es" ? "Ocurrio un error inesperado" : "An unexpected error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  const handleSocialLogin = (provider: string) => {
    alert(language === "es" 
      ? `La autenticacion con ${provider} requiere configuracion adicional. Por favor usa email y contrasena por ahora.`
      : `Authentication with ${provider} requires additional configuration. Please use email and password for now.`
    )
  }

  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-4">
      {/* Background Effect */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-6 sm:mb-8">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm sm:text-base"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t("login_back")}</span>
          </Link>
          <LanguageSwitcher />
        </div>

        {/* Login Card */}
        <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-xl">
          {/* Logo */}
          <div className="flex items-center justify-center gap-2 mb-6 sm:mb-8">
            <Image 
              src="/images/logo.png" 
              alt="Cash Flow POS" 
              width={48} 
              height={48}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg object-contain"
            />
            <span className="text-foreground font-bold text-xl sm:text-2xl">Cash Flow POS</span>
          </div>

          {/* Title */}
          <div className="text-center mb-6 sm:mb-8">
            <h1 className="text-xl sm:text-2xl font-bold text-foreground mb-2">
              {isLogin ? t("login_welcome") : t("login_create")}
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base">
              {isLogin ? t("login_subtitle") : t("login_register_subtitle")}
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm text-center">
              {error}
            </div>
          )}

          {/* Social Login Buttons */}
          <div className="space-y-3 mb-6">
            <Button
              type="button"
              variant="outline"
              className="w-full border-border hover:bg-secondary flex items-center justify-center gap-3 h-11"
              onClick={() => handleSocialLogin("Google")}
            >
              <GoogleIcon className="w-5 h-5" />
              <span className="text-sm sm:text-base">{t("login_google")}</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              className="w-full border-border hover:bg-secondary flex items-center justify-center gap-3 h-11"
              onClick={() => handleSocialLogin("Microsoft")}
            >
              <MicrosoftIcon className="w-5 h-5" />
              <span className="text-sm sm:text-base">{t("login_microsoft")}</span>
            </Button>
          </div>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-card text-muted-foreground">
                {t("login_or")}
              </span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            {/* Name field (only for register) */}
            {!isLogin && (
              <div className="space-y-2">
                <Label htmlFor="name" className="text-foreground text-sm sm:text-base">
                  {t("login_name")}
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder={language === "es" ? "Tu nombre" : "Your name"}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-input border-border text-foreground placeholder:text-muted-foreground h-11"
                  required={!isLogin}
                  disabled={isLoading}
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground text-sm sm:text-base">
                {t("login_email")}
              </Label>
              <Input
                id="email"
                type="email"
                placeholder={language === "es" ? "tu@email.com" : "you@email.com"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-input border-border text-foreground placeholder:text-muted-foreground h-11"
                required
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-foreground text-sm sm:text-base">
                {t("login_password")}
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="********"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-input border-border text-foreground placeholder:text-muted-foreground pr-10 h-11"
                  required
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={showPassword ? (language === "es" ? "Ocultar contrasena" : "Hide password") : (language === "es" ? "Mostrar contrasena" : "Show password")}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              {!isLogin && (
                <p className="text-xs text-muted-foreground">
                  {t("login_min_chars")}
                </p>
              )}
            </div>

            {isLogin && (
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-muted-foreground">
                  <input type="checkbox" className="rounded border-border" />
                  <span>{t("login_remember")}</span>
                </label>
                <a href="#" className="text-primary hover:underline">
                  {t("login_forgot")}
                </a>
              </div>
            )}

            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-11"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  {isLogin ? t("login_loading_signin") : t("login_loading_register")}
                </>
              ) : (
                isLogin ? t("login_submit") : t("login_submit_register")
              )}
            </Button>
          </form>

          {/* Toggle Login/Register */}
          <div className="mt-6 text-center">
            <p className="text-muted-foreground text-sm">
              {isLogin ? t("login_no_account") : t("login_has_account")}{" "}
              <button
                type="button"
                onClick={() => {
                  setIsLogin(!isLogin)
                  setError("")
                }}
                className="text-primary hover:underline font-medium"
                disabled={isLoading}
              >
                {isLogin ? t("login_register") : t("login_signin")}
              </button>
            </p>
          </div>
        </div>

        {/* Footer Text */}
        <p className="text-center text-muted-foreground text-xs sm:text-sm mt-6 sm:mt-8 px-4">
          {t("login_terms")}{" "}
          <a href="#" className="text-primary hover:underline">
            {t("login_terms_link")}
          </a>{" "}
          {language === "es" ? "y" : "and"}{" "}
          <a href="#" className="text-primary hover:underline">
            {t("login_privacy")}
          </a>
        </p>
      </div>
    </main>
  )
}
