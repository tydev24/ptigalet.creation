import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Clock, Award } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <main className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">À propos de Ptigalet Création</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              L'histoire d'un artisan passionné qui transforme les pierres naturelles en bijoux d'exception depuis La
              Réunion.
            </p>
          </div>

          {/* Bernard's Story */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Bernard Lassémillante</h2>
              <p className="text-lg text-muted-foreground">
                Artisan bijoutier passionné, Bernard Lassémillante a fondé Ptigalet Création avec une vision simple :
                créer des bijoux uniques qui révèlent la beauté naturelle des pierres précieuses.
              </p>
              <p className="text-lg text-muted-foreground">
                Installé à L'Entre-Deux, dans le sud de La Réunion, Bernard puise son inspiration dans la richesse
                géologique de l'île et dans les traditions artisanales transmises de génération en génération.
              </p>
              <p className="text-lg text-muted-foreground">
                Chaque création est le fruit d'un travail minutieux, alliant techniques traditionnelles et finitions
                modernes en gold filled pour garantir une qualité exceptionnelle et une durabilité optimale.
              </p>
            </div>

            <div className="relative">
              <div className="aspect-[4/5] relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/peach-moonstone-bracelet.webp"
                  alt="Atelier de création Bernard Lassémillante"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-center mb-12">Nos valeurs</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="text-center p-8">
                <CardContent className="space-y-4">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                    <Award className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold">Authenticité</h3>
                  <p className="text-muted-foreground">
                    Chaque pierre est sélectionnée avec soin pour sa beauté naturelle et ses propriétés uniques. Aucun
                    traitement artificiel.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center p-8">
                <CardContent className="space-y-4">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                    <MapPin className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold">Artisanat local</h3>
                  <p className="text-muted-foreground">
                    Création entièrement réalisée à La Réunion, soutenant l'économie locale et préservant les
                    savoir-faire traditionnels.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center p-8">
                <CardContent className="space-y-4">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                    <Clock className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold">Durabilité</h3>
                  <p className="text-muted-foreground">
                    Finitions en gold filled garantissant une résistance exceptionnelle et un éclat durable dans le
                    temps.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Process */}
          <div className="bg-muted/30 rounded-2xl p-8 lg:p-12">
            <h2 className="text-3xl font-bold text-center mb-12">Le processus de création</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center space-y-4">
                <div className="w-12 h-12 bg-accent text-accent-foreground rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                  1
                </div>
                <h3 className="text-lg font-semibold">Sélection</h3>
                <p className="text-sm text-muted-foreground">
                  Choix minutieux des pierres naturelles selon leur qualité et leur beauté
                </p>
              </div>

              <div className="text-center space-y-4">
                <div className="w-12 h-12 bg-accent text-accent-foreground rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                  2
                </div>
                <h3 className="text-lg font-semibold">Conception</h3>
                <p className="text-sm text-muted-foreground">
                  Création du design en harmonie avec les caractéristiques de chaque pierre
                </p>
              </div>

              <div className="text-center space-y-4">
                <div className="w-12 h-12 bg-accent text-accent-foreground rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                  3
                </div>
                <h3 className="text-lg font-semibold">Façonnage</h3>
                <p className="text-sm text-muted-foreground">
                  Travail artisanal minutieux avec des outils traditionnels et modernes
                </p>
              </div>

              <div className="text-center space-y-4">
                <div className="w-12 h-12 bg-accent text-accent-foreground rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                  4
                </div>
                <h3 className="text-lg font-semibold">Finition</h3>
                <p className="text-sm text-muted-foreground">
                  Application des finitions gold filled pour un éclat et une durabilité optimaux
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
