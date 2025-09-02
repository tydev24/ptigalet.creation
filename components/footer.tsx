import Link from "next/link"
import { Instagram, Facebook, Mail, MapPin, Clock, Gem } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                <Gem className="h-7 w-7 text-accent" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Ptigalet Création</h3>
                <Badge variant="secondary" className="mt-1">
                  Artisan Créateur
                </Badge>
              </div>
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed max-w-md">
              Bijoux d'exception faits main en pierres naturelles authentiques et finitions gold filled. Chaque création
              raconte une histoire unique, née de la passion artisanale de Bernard Lassémillante.
            </p>

            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm">
                <MapPin className="h-4 w-4 text-accent flex-shrink-0" />
                <span className="text-muted-foreground">L'Entre-Deux, La Réunion (97414)</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Clock className="h-4 w-4 text-accent flex-shrink-0" />
                <span className="text-muted-foreground">Disponible de 9h à 16h30</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Mail className="h-4 w-4 text-accent flex-shrink-0" />
                <a
                  href="mailto:ptigalet97414@gmail.com"
                  className="text-muted-foreground hover:text-accent transition-colors"
                >
                  ptigalet97414@gmail.com
                </a>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">Navigation</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-accent transition-colors font-medium">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-accent transition-colors font-medium">
                  À propos de Bernard
                </Link>
              </li>
              <li>
                <Link
                  href="/collections"
                  className="text-muted-foreground hover:text-accent transition-colors font-medium"
                >
                  Collections
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-accent transition-colors font-medium">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/commander" className="text-accent hover:text-accent/80 transition-colors font-semibold">
                  Commander sur Mesure
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">Suivez-nous</h3>
            <div className="space-y-4 mb-6">
              <a
                href="https://instagram.com/ptigalet.creation"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-muted-foreground hover:text-accent transition-colors group"
              >
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <Instagram className="h-5 w-5" />
                </div>
                <span className="font-medium">Instagram</span>
              </a>
              <a
                href="https://facebook.com/bernard.lassemillante"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-muted-foreground hover:text-accent transition-colors group"
              >
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <Facebook className="h-5 w-5" />
                </div>
                <span className="font-medium">Facebook</span>
              </a>
            </div>

            <div className="space-y-2">
              <Badge variant="outline" className="text-xs">
                Garantie Qualité
              </Badge>
              <Badge variant="outline" className="text-xs">
                Livraison Sécurisée
              </Badge>
            </div>
          </div>
        </div>

        <div className="border-t mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-muted-foreground">
              &copy; 2024 Ptigalet Création - Bernard Lassémillante. Tous droits réservés.
            </p>
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <span>Fait avec passion à La Réunion</span>
              <div className="flex items-center space-x-1">
                <Gem className="h-3 w-3 text-accent" />
                <span className="text-accent font-medium">Artisan Créateur</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
