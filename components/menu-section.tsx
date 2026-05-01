"use client"

import { useState } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

const categories = ["Starters", "Mains", "Desserts", "Drinks"]

const menuItems = {
  Starters: [
    {
      name: "Burrata Caprese",
      description: "Fresh burrata, heirloom tomatoes, basil oil, aged balsamic",
      price: "$18",
      image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=400&q=80",
    },
    {
      name: "Tuna Tartare",
      description: "Yellowfin tuna, avocado, sesame, crispy wonton",
      price: "$24",
      image: "https://images.unsplash.com/photo-1579631542720-3a87824fff86?w=400&q=80",
    },
    {
      name: "French Onion Soup",
      description: "Caramelized onions, gruyère crouton, beef broth",
      price: "$14",
      image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80",
    },
    {
      name: "Wagyu Carpaccio",
      description: "Thinly sliced wagyu, truffle aioli, microgreens",
      price: "$28",
      image: "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=400&q=80",
    },
  ],
  Mains: [
    {
      name: "Filet Mignon",
      description: "8oz prime beef, truffle butter, seasonal vegetables",
      price: "$56",
      image: "https://images.unsplash.com/photo-1558030006-450675393462?w=400&q=80",
    },
    {
      name: "Pan-Seared Salmon",
      description: "Atlantic salmon, lemon beurre blanc, asparagus",
      price: "$38",
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&q=80",
    },
    {
      name: "Duck Confit",
      description: "Slow-cooked duck leg, cherry reduction, potato gratin",
      price: "$42",
      image: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400&q=80",
    },
    {
      name: "Lobster Risotto",
      description: "Maine lobster, saffron arborio, parmesan foam",
      price: "$48",
      image: "https://images.unsplash.com/photo-1633337474564-1d9478ca4e2e?w=400&q=80",
    },
  ],
  Desserts: [
    {
      name: "Chocolate Fondant",
      description: "Warm chocolate cake, vanilla ice cream, raspberry coulis",
      price: "$14",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&q=80",
    },
    {
      name: "Crème Brûlée",
      description: "Classic vanilla custard, caramelized sugar",
      price: "$12",
      image: "https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=400&q=80",
    },
    {
      name: "Tiramisu",
      description: "Espresso-soaked ladyfingers, mascarpone, cocoa",
      price: "$13",
      image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=80",
    },
    {
      name: "Seasonal Tart",
      description: "Fresh fruit tart, pastry cream, almond crust",
      price: "$12",
      image: "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=400&q=80",
    },
  ],
  Drinks: [
    {
      name: "Signature Martini",
      description: "Premium vodka, dry vermouth, olive or twist",
      price: "$16",
      image: "https://images.unsplash.com/photo-1575023782549-62ca0d244b39?w=400&q=80",
    },
    {
      name: "Aged Negroni",
      description: "Barrel-aged gin, campari, sweet vermouth",
      price: "$18",
      image: "https://images.unsplash.com/photo-1551751299-1b51cab2694c?w=400&q=80",
    },
    {
      name: "Wine Selection",
      description: "Curated selection of premium wines by the glass",
      price: "From $14",
      image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&q=80",
    },
    {
      name: "Espresso",
      description: "House-roasted single origin, served traditional style",
      price: "$5",
      image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&q=80",
    },
  ],
}

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("Starters")

  return (
    <section id="menu" className="py-24 md:py-32 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 motion-fade-up">
          <p className="text-accent uppercase tracking-[0.3em] text-sm mb-4">
            Our Menu
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">
            Culinary Masterpieces
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Each dish is crafted with passion and precision, using only the finest
            seasonal ingredients sourced from local farms and trusted purveyors.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 motion-fade-up">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-6 py-3 text-sm uppercase tracking-widest transition-all duration-300 hover-lift",
                activeCategory === category
                  ? "bg-foreground text-background"
                  : "bg-background text-foreground hover:bg-foreground/10"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {menuItems[activeCategory as keyof typeof menuItems].map((item, index) => (
            <div
              key={item.name}
              className="group bg-background flex gap-6 p-4 transition-all duration-300 hover-lift motion-fade-up"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <div className="relative w-28 h-28 flex-shrink-0 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-serif text-xl font-semibold">{item.name}</h3>
                  <span className="text-accent font-medium">{item.price}</span>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
