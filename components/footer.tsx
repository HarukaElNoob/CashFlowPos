"use client"

import Link from "next/link"
import Image from "next/image"
import { Instagram, Youtube } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

// ============================================
// CONFIGURACION DE REDES SOCIALES
// Modifica los enlaces aqui para actualizar todas las redes sociales
// Archivo: /components/footer.tsx
// ============================================
const socialLinks = {
  instagram: "https://www.instagram.com/cashflowpos_802/", // URL de Instagram
  youtube: "https://www.youtube.com/@CASHFLOWPOS-g8u", // URL de YouTube
}

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Image 
                src="/images/logo.png" 
                alt="Cash Flow POS" 
                width={40} 
                height={40}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg object-contain"
              />
              <span className="text-foreground font-bold text-lg sm:text-xl">Cash Flow POS</span>
            </Link>
            <p className="text-muted-foreground max-w-md text-sm sm:text-base">
              {t("footer_description")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-foreground font-semibold mb-4">{t("footer_links")}</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
                  {t("nav_home")}
                </Link>
              </li>
              <li>
                <Link href="/productos" className="text-muted-foreground hover:text-primary transition-colors">
                  {t("nav_pricing")}
                </Link>
              </li>
              <li>
                <Link href="/sobre-nosotros" className="text-muted-foreground hover:text-primary transition-colors">
                  {t("nav_about")}
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-muted-foreground hover:text-primary transition-colors">
                  {t("nav_login")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-foreground font-semibold mb-4">{t("footer_social")}</h3>
            <div className="flex gap-4">
              <a 
                href={socialLinks.instagram} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href={socialLinks.youtube} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-border text-center">
          <p className="text-muted-foreground text-xs sm:text-sm">
            © {new Date().getFullYear()} Cash Flow POS. {t("footer_copyright")}
          </p>
        </div>
      </div>
    </footer>
  )
}
