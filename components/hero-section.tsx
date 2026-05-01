"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, ChevronDown } from "lucide-react"

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      title: "Culinary Excellence",
      subtitle: "Where every dish tells a story",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80",
    },
    {
      title: "Farm to Table",
      subtitle: "Fresh ingredients, unforgettable flavors",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920&q=80",
    },
    {
      title: "Art on a Plate",
      subtitle: "Experience the masterpiece",
      image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=1920&q=80",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [slides.length])

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Background Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{
            opacity: currentSlide === index ? 1 : 0,
          }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          <div className="absolute inset-0 bg-foreground/60" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <p className="text-background/80 uppercase tracking-[0.3em] text-sm mb-4 motion-fade-up">
          Welcome to Savoria
        </p>
        <h1
          key={`title-${currentSlide}`}
          className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-background mb-6 max-w-4xl leading-tight text-balance motion-fade-up"
        >
          {slides[currentSlide].title}
        </h1>
        <p
          key={`subtitle-${currentSlide}`}
          className="text-background/90 text-lg md:text-xl mb-10 max-w-2xl motion-fade-up"
        >
          {slides[currentSlide].subtitle}
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            asChild
            size="lg"
            className="rounded-none px-8 py-6 text-base bg-background text-foreground hover:bg-background/90 hover-lift"
          >
            <Link href="#reservation">
              Reserve Your Table
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-none px-8 py-6 text-base border-background text-background hover:bg-background/10 bg-transparent hover-lift"
          >
            <Link href="#menu">View Our Menu</Link>
          </Button>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-32 left-1/2 -translate-x-1/2 flex gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                currentSlide === index
                  ? "bg-background w-8"
                  : "bg-background/50 hover:bg-background/70"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Scroll Indicator */}
        <a
          href="#about"
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-background/80 hover:text-background transition-colors motion-float"
          aria-label="Scroll down"
        >
          <ChevronDown className="h-8 w-8" />
        </a>
      </div>
    </section>
  )
}
