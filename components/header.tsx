"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Gem } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center group-hover:bg-accent/20 transition-colors">
              <Gem className="h-6 w-6 text-accent" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-foreground">Ptigalet Création</span>
              <span className="text-xs text-muted-foreground font-medium">Artisan Créateur</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-foreground hover:text-accent transition-colors font-medium relative group">
              Accueil
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all group-hover:w-full"></span>
            </Link>
            <Link
              href="/about"
              className="text-foreground hover:text-accent transition-colors font-medium relative group"
            >
              À propos
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all group-hover:w-full"></span>
            </Link>
            <Link
              href="/collections"
              className="text-foreground hover:text-accent transition-colors font-medium relative group"
            >
              Collections
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all group-hover:w-full"></span>
            </Link>
            <Link
              href="/contact"
              className="text-foreground hover:text-accent transition-colors font-medium relative group"
            >
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all group-hover:w-full"></span>
            </Link>
            <Button asChild className="bg-accent hover:bg-accent/90 px-6 py-2 font-semibold shadow-sm">
              <Link href="/commander">Commander sur Mesure</Link>
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-6 space-y-4 border-t bg-background/95 backdrop-blur">
            <Link
              href="/"
              className="block text-foreground hover:text-accent transition-colors font-medium py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Accueil
            </Link>
            <Link
              href="/about"
              className="block text-foreground hover:text-accent transition-colors font-medium py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              À propos
            </Link>
            <Link
              href="/collections"
              className="block text-foreground hover:text-accent transition-colors font-medium py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Collections
            </Link>
            <Link
              href="/contact"
              className="block text-foreground hover:text-accent transition-colors font-medium py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
            <Button asChild className="w-full bg-accent hover:bg-accent/90 mt-4 font-semibold">
              <Link href="/commander" onClick={() => setIsMenuOpen(false)}>
                Commander sur Mesure
              </Link>
            </Button>
          </nav>
        )}
      </div>
    </header>
  )
}
