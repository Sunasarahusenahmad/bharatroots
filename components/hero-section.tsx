"use client"

import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"

export function HeroSection() {
  const [currentImage, setCurrentImage] = useState(0)

  const heritageImages = ["Taj Mahal", "Classical Dance", "Traditional Art", "Ancient Monuments"]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heritageImages.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-saffron/5">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-saffron/10 rounded-full blur-xl float"></div>
        <div
          className="absolute bottom-20 right-10 w-40 h-40 bg-green/10 rounded-full blur-xl float"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/4 w-24 h-24 bg-gold/10 rounded-full blur-xl float"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      {/* Ashoka Chakra Animation */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 opacity-10">
        <div className="w-full h-full chakra-spin">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="2" />
            {Array.from({ length: 24 }, (_, i) => (
              <line
                key={i}
                x1="50"
                y1="5"
                x2="50"
                y2="15"
                stroke="currentColor"
                strokeWidth="1"
                transform={`rotate(${i * 15} 50 50)`}
              />
            ))}
          </svg>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
            <span className="bg-gradient-to-r from-saffron via-gold to-green bg-clip-text text-transparent">
              BharatRoots
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-4 text-balance">
            Preserving India's Soul in the Digital Age
          </p>

          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto text-pretty">
            Discover the rich tapestry of Indian culture, heritage, and traditions through immersive digital
            experiences. From ancient monuments to vibrant folk dances, explore India like never before.
          </p>

          {/* Morphing Heritage Display */}
          <div className="mb-12">
            <div className="text-lg text-muted-foreground mb-4">
              Currently showcasing: <span className="text-saffron font-semibold">{heritageImages[currentImage]}</span>
            </div>
            <div className="w-full h-64 bg-gradient-to-r from-saffron/20 to-green/20 rounded-xl flex items-center justify-center">
              <img
                src={`/.jpg?height=200&width=300&query=${heritageImages[currentImage]}`}
                alt={heritageImages[currentImage]}
                className="rounded-lg shadow-lg transition-all duration-1000"
              />
            </div>
          </div>

          {/* Call-to-Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="bg-saffron hover:bg-saffron/90 text-white px-8 py-3 text-lg">
              Explore Heritage
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-green text-green hover:bg-green hover:text-white px-8 py-3 text-lg bg-transparent"
            >
              Experience in AR/VR
            </Button>
            <Button size="lg" className="bg-gold hover:bg-gold/90 text-white px-8 py-3 text-lg">
              Join the Movement
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
