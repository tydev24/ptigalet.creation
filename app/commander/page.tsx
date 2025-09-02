import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Instagram, Facebook, MessageCircle } from "lucide-react"

export default function CommanderPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <main className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Commander votre bijou</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Chaque bijou est unique. Contactez-moi pour réserver le vôtre ou discuter d'une création sur mesure.
            </p>
          </div>

          {/* Contact Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="h-8 w-8 text-accent" />
                </div>
                <CardTitle>Email</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">Envoyez-moi un email avec vos préférences et questions</p>
                <Button asChild className="w-full bg-accent hover:bg-accent/90">
                  <a href="mailto:ptigalet97414@gmail.com">ptigalet97414@gmail.com</a>
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Instagram className="h-8 w-8 text-accent" />
                </div>
                <CardTitle>Instagram</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">Suivez mes créations et contactez-moi en message privé</p>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <a href="https://instagram.com/ptigalet.creation" target="_blank" rel="noopener noreferrer">
                    @ptigalet.creation
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Facebook className="h-8 w-8 text-accent" />
                </div>
                <CardTitle>Facebook</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">Retrouvez-moi sur Facebook pour échanger et commander</p>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <a href="https://facebook.com/bernard.lassemillante" target="_blank" rel="noopener noreferrer">
                    Bernard Lassémillante
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Process */}
          <div className="bg-muted/30 rounded-2xl p-8 lg:p-12 mb-16">
            <h2 className="text-3xl font-bold text-center mb-12">Comment ça marche ?</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center space-y-4">
                <div className="w-12 h-12 bg-accent text-accent-foreground rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                  1
                </div>
                <h3 className="text-lg font-semibold">Contact</h3>
                <p className="text-sm text-muted-foreground">
                  Contactez-moi par email, Instagram ou Facebook avec vos préférences
                </p>
              </div>

              <div className="text-center space-y-4">
                <div className="w-12 h-12 bg-accent text-accent-foreground rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                  2
                </div>
                <h3 className="text-lg font-semibold">Discussion</h3>
                <p className="text-sm text-muted-foreground">
                  Nous échangeons sur vos goûts, le type de pierre et le design souhaité
                </p>
              </div>

              <div className="text-center space-y-4">
                <div className="w-12 h-12 bg-accent text-accent-foreground rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                  3
                </div>
                <h3 className="text-lg font-semibold">Création</h3>
                <p className="text-sm text-muted-foreground">
                  Je crée votre bijou unique avec soin et passion dans mon atelier
                </p>
              </div>

              <div className="text-center space-y-4">
                <div className="w-12 h-12 bg-accent text-accent-foreground rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                  4
                </div>
                <h3 className="text-lg font-semibold">Livraison</h3>
                <p className="text-sm text-muted-foreground">
                  Votre bijou vous est livré avec soin, prêt à être porté ou offert
                </p>
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="text-center bg-accent/5 rounded-2xl p-8">
            <MessageCircle className="h-12 w-12 text-accent mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-4">Besoin de conseils ?</h3>
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
              N'hésitez pas à me contacter pour toute question sur les pierres, les finitions ou pour un conseil
              personnalisé. Je suis disponible de 9h à 16h30 pour vous accompagner dans votre choix.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
                <a href="mailto:ptigalet97414@gmail.com">Poser une question</a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="https://instagram.com/ptigalet.creation" target="_blank" rel="noopener noreferrer">
                  Voir mes créations
                </a>
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
