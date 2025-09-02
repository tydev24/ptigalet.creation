import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const collections = {
  earrings: [
    {
      id: 1,
      name: "Boucles d'oreilles Lapis Lazuli",
      image: "/images/lapis-lazuli-earrings.webp",
      description:
        "Élégantes boucles d'oreilles en lapis lazuli avec finitions gold filled. Pierre de sagesse et de vérité.",
      materials: ["Lapis Lazuli", "Gold Filled"],
    },
    {
      id: 2,
      name: "Boucles d'oreilles Améthyste",
      image: "/images/amethyst-earrings.jpeg",
      description: "Boucles d'oreilles raffinées en améthyste naturelle. Pierre de sérénité et d'équilibre spirituel.",
      materials: ["Améthyste", "Gold Filled"],
    },
  ],
  bracelets: [
    {
      id: 3,
      name: "Bracelet Pierre de Lune",
      image: "/images/moonstone-bracelet.jpeg",
      description: "Bracelet délicat en pierre de lune aux reflets irisés. Symbole de féminité et d'intuition.",
      materials: ["Pierre de Lune", "Gold Filled"],
    },
    {
      id: 4,
      name: "Bracelet Œil de Tigre Bleu & Aigue-marine",
      image: "/images/tiger-eye-bracelet.webp",
      description: "Bracelet harmonieux alliant œil de tigre bleu et aigue-marine. Protection et clarté d'esprit.",
      materials: ["Œil de Tigre Bleu", "Aigue-marine", "Gold Filled"],
    },
    {
      id: 5,
      name: "Bracelet Pierres Mixtes",
      image: "/images/mixed-gemstone-bracelet.webp",
      description: "Création unique mêlant différentes pierres naturelles pour un effet harmonieux et coloré.",
      materials: ["Pierres Mixtes", "Gold Filled"],
    },
    {
      id: 6,
      name: "Bracelet Tourmaline Melon d'Eau",
      image: "/images/tourmaline-bracelet.jpeg",
      description: "Bracelet exceptionnel en tourmaline melon d'eau et diopside. Équilibre et harmonie du cœur.",
      materials: ["Tourmaline Melon d'Eau", "Diopside", "Gold Filled"],
    },
    {
      id: 7,
      name: "Bracelet Pierre de Lune Pêche",
      image: "/images/peach-moonstone-bracelet.webp",
      description: "Bracelet raffiné en pierre de lune pêche aux tons chaleureux. Douceur et créativité.",
      materials: ["Pierre de Lune Pêche", "Gold Filled"],
    },
  ],
}

export default function CollectionsPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <main className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Nos Collections</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Découvrez nos créations uniques, chaque bijou raconte une histoire et révèle la beauté naturelle des
              pierres précieuses.
            </p>
          </div>

          {/* Earrings Collection */}
          <section id="earrings" className="mb-20">
            <div className="flex items-center gap-4 mb-8">
              <h2 className="text-3xl font-bold">Boucles d'oreilles</h2>
              <Badge variant="secondary" className="text-sm">
                {collections.earrings.length} créations
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {collections.earrings.map((item) => (
                <Card key={item.id} className="group overflow-hidden">
                  <div className="aspect-square relative overflow-hidden">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
                    <p className="text-muted-foreground mb-4 text-sm">{item.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {item.materials.map((material) => (
                        <Badge key={material} variant="outline" className="text-xs">
                          {material}
                        </Badge>
                      ))}
                    </div>
                    <div className="space-y-2">
                      <Badge className="w-full justify-center bg-accent/10 text-accent hover:bg-accent/20">
                        Pièce unique • Fait main • Matériaux naturels
                      </Badge>
                      <Button asChild variant="outline" className="w-full bg-transparent">
                        <Link href="/commander">Commander cette pièce</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Bracelets Collection */}
          <section id="bracelets" className="mb-20">
            <div className="flex items-center gap-4 mb-8">
              <h2 className="text-3xl font-bold">Bracelets</h2>
              <Badge variant="secondary" className="text-sm">
                {collections.bracelets.length} créations
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {collections.bracelets.map((item) => (
                <Card key={item.id} className="group overflow-hidden">
                  <div className="aspect-square relative overflow-hidden">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
                    <p className="text-muted-foreground mb-4 text-sm">{item.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {item.materials.map((material) => (
                        <Badge key={material} variant="outline" className="text-xs">
                          {material}
                        </Badge>
                      ))}
                    </div>
                    <div className="space-y-2">
                      <Badge className="w-full justify-center bg-accent/10 text-accent hover:bg-accent/20">
                        Pièce unique • Fait main • Matériaux naturels
                      </Badge>
                      <Button asChild variant="outline" className="w-full bg-transparent">
                        <Link href="/commander">Commander cette pièce</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Unique Pieces */}
          <section id="unique" className="bg-muted/30 rounded-2xl p-8 lg:p-12">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">Pièces sur mesure</h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Vous avez une vision particulière ? Bernard peut créer une pièce unique selon vos désirs, en
                sélectionnant les pierres et le design qui vous correspondent.
              </p>
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
                <Link href="/contact">Discuter de votre projet</Link>
              </Button>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
