import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Gem, Heart, Star, Award, Shield, Sparkles } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative py-24 lg:py-40 bg-gradient-to-b from-background via-background to-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-10">
              <div className="space-y-6">
                <Badge variant="secondary" className="w-fit text-sm font-medium px-4 py-2">
                  Artisan Créateur • La Réunion
                </Badge>
                <h1 className="text-5xl lg:text-7xl font-bold text-balance leading-tight">
                  Ptigalet <span className="text-accent">Création</span>
                </h1>
                <p className="text-2xl lg:text-3xl text-accent font-light italic">Élégance naturelle et éclat subtil</p>
                <p className="text-xl text-muted-foreground text-pretty leading-relaxed max-w-lg">
                  Découvrez l'univers raffiné de Bernard Lassémillante : bijoux d'exception faits main en pierres
                  naturelles authentiques et finitions gold filled, créés avec passion depuis La Réunion.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-lg px-8 py-6">
                  <Link href="/collections">Découvrir la Collection</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6 border-2 bg-transparent">
                  <Link href="/commander">Commander sur Mesure</Link>
                </Button>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Shield className="h-4 w-4 text-accent" />
                  <span>Garantie Qualité</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Award className="h-4 w-4 text-accent" />
                  <span>Fait Main</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Sparkles className="h-4 w-4 text-accent" />
                  <span>Pièces Uniques</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square relative rounded-3xl overflow-hidden shadow-2xl ring-1 ring-border/20">
                <Image
                  src="/images/lapis-lazuli-earrings.webp"
                  alt="Boucles d'oreilles en lapis lazuli - Création artisanale Bernard Lassémillante"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground px-6 py-3 rounded-2xl shadow-lg">
                <p className="text-sm font-semibold">Création Exclusive</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <Badge variant="outline" className="mb-4">
              Savoir-Faire Artisanal
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">L'Excellence dans Chaque Détail</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Chaque bijou Ptigalet Création est une œuvre d'art unique, née de la passion et du savoir-faire
              exceptionnel de Bernard Lassémillante dans son atelier de La Réunion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <Card className="text-center p-10 border-2 hover:border-accent/50 transition-all duration-300 hover:shadow-lg">
              <CardContent className="space-y-6">
                <div className="w-20 h-20 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto">
                  <Gem className="h-10 w-10 text-accent" />
                </div>
                <h3 className="text-2xl font-bold">Pierres Naturelles Authentiques</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Sélection rigoureuse des plus belles pierres : lapis lazuli, améthyste, pierre de lune, tourmaline
                  melon d'eau et autres gemmes d'exception.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-10 border-2 hover:border-accent/50 transition-all duration-300 hover:shadow-lg">
              <CardContent className="space-y-6">
                <div className="w-20 h-20 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto">
                  <Heart className="h-10 w-10 text-accent" />
                </div>
                <h3 className="text-2xl font-bold">Artisanat d'Excellence</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Chaque bijou est entièrement réalisé à la main avec des finitions gold filled 14 carats pour une
                  durabilité et une beauté exceptionnelles.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-10 border-2 hover:border-accent/50 transition-all duration-300 hover:shadow-lg">
              <CardContent className="space-y-6">
                <div className="w-20 h-20 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto">
                  <Star className="h-10 w-10 text-accent" />
                </div>
                <h3 className="text-2xl font-bold">Créations Sur Mesure</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Aucune création n'est identique. Chaque bijou raconte une histoire unique et reflète la personnalité
                  de celle qui le porte.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-24 bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <Badge variant="outline" className="mb-4">
              Collections Signature
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Nos Créations d'Exception</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Découvrez nos collections les plus prisées, véritables témoignages de notre savoir-faire artisanal
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            <Card className="group overflow-hidden border-2 hover:border-accent/50 transition-all duration-500 hover:shadow-xl">
              <div className="aspect-square relative overflow-hidden">
                <Image
                  src="/images/amethyst-earrings.jpeg"
                  alt="Collection Boucles d'oreilles - Améthyste et pierres précieuses"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <CardContent className="p-8">
                <Badge variant="secondary" className="mb-3">
                  Collection Signature
                </Badge>
                <h3 className="text-2xl font-bold mb-3">Boucles d'Oreilles</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Améthyste, lapis lazuli et autres pierres précieuses sublimées par des finitions gold filled
                </p>
                <Button
                  asChild
                  variant="outline"
                  className="w-full border-2 hover:bg-accent hover:text-accent-foreground bg-transparent"
                >
                  <Link href="/collections#earrings">Découvrir la Collection</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group overflow-hidden border-2 hover:border-accent/50 transition-all duration-500 hover:shadow-xl">
              <div className="aspect-square relative overflow-hidden">
                <Image
                  src="/images/moonstone-bracelet.jpeg"
                  alt="Collection Bracelets - Pierre de lune et gemmes naturelles"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <CardContent className="p-8">
                <Badge variant="secondary" className="mb-3">
                  Collection Signature
                </Badge>
                <h3 className="text-2xl font-bold mb-3">Bracelets</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Pierre de lune, turquoise, œil de tigre bleu, tourmaline dans des créations raffinées
                </p>
                <Button
                  asChild
                  variant="outline"
                  className="w-full border-2 hover:bg-accent hover:text-accent-foreground bg-transparent"
                >
                  <Link href="/collections#bracelets">Découvrir la Collection</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group overflow-hidden border-2 hover:border-accent/50 transition-all duration-500 hover:shadow-xl">
              <div className="aspect-square relative overflow-hidden">
                <Image
                  src="/images/tourmaline-bracelet.jpeg"
                  alt="Créations Uniques - Pièces exclusives sur mesure"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <CardContent className="p-8">
                <Badge variant="secondary" className="mb-3">
                  Exclusivité
                </Badge>
                <h3 className="text-2xl font-bold mb-3">Créations Uniques</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Pièces d'exception et créations sur mesure pour des bijoux absolument uniques
                </p>
                <Button
                  asChild
                  variant="outline"
                  className="w-full border-2 hover:bg-accent hover:text-accent-foreground bg-transparent"
                >
                  <Link href="/collections#unique">Découvrir</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-accent text-accent-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent via-accent to-accent/90" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <Badge
            variant="secondary"
            className="mb-6 bg-accent-foreground/10 text-accent-foreground border-accent-foreground/20"
          >
            Commande Personnalisée
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">Votre Bijou Unique Vous Attend</h2>
          <p className="text-xl mb-10 opacity-90 max-w-2xl mx-auto leading-relaxed">
            Contactez Bernard Lassémillante pour créer ensemble le bijou de vos rêves, une pièce unique qui vous
            ressemble parfaitement.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="text-lg px-8 py-6 bg-accent-foreground text-accent hover:bg-accent-foreground/90"
            >
              <Link href="/commander">Commander sur Mesure</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 border-2 border-accent-foreground/30 text-accent-foreground hover:bg-accent-foreground/10 bg-transparent"
            >
              <Link href="/contact">Prendre Contact</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
