"use client"

import Image from "next/image"
import { Award, Clock, Users, Leaf } from "lucide-react"

const features = [
  {
    icon: Award,
    title: "Award Winning",
    description: "Recognized for culinary excellence",
  },
  {
    icon: Clock,
    title: "Open Daily",
    description: "Lunch & Dinner service",
  },
  {
    icon: Users,
    title: "Expert Chefs",
    description: "World-class culinary team",
  },
  {
    icon: Leaf,
    title: "Fresh & Local",
    description: "Farm-to-table ingredients",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Grid */}
          <div className="grid grid-cols-2 gap-4 motion-fade-up">
            <div className="space-y-4">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=800&q=80"
                  alt="Restaurant interior"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80"
                  alt="Fine dining ambiance"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80"
                  alt="Chef preparing dish"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=80"
                  alt="Signature cocktail"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:pl-8 motion-fade-up">
            <p className="text-accent uppercase tracking-[0.3em] text-sm mb-4">
              Our Story
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight text-balance">
              A Passion for Culinary Excellence
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Since 2010, Savoria has been a destination for those seeking an
                extraordinary dining experience. Our philosophy is simple: source the
                finest ingredients, prepare them with skill and creativity, and serve
                them in an atmosphere of warmth and elegance.
              </p>
              <p>
                Our team of award-winning chefs brings together diverse culinary
                traditions, creating dishes that honor classic techniques while
                embracing modern innovation. Every plate that leaves our kitchen is a
                testament to our commitment to excellence.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-6 mt-10 reveal-stagger">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-4 hover-lift">
                  <div className="flex-shrink-0 w-12 h-12 bg-secondary flex items-center justify-center">
                    <feature.icon className="h-5 w-5 text-foreground" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
