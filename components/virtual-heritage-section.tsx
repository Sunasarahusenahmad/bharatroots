"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"

const monuments = [
  {
    name: "Taj Mahal",
    location: "Agra, Uttar Pradesh",
    description: "A UNESCO World Heritage Site and symbol of eternal love",
    year: "1653",
  },
  {
    name: "Red Fort",
    location: "Delhi",
    description: "Mughal architectural masterpiece and symbol of India's rich history",
    year: "1648",
  },
  {
    name: "Hawa Mahal",
    location: "Jaipur, Rajasthan",
    description: "Palace of Winds with intricate lattice work",
    year: "1799",
  },
]

export function VirtualHeritageSection() {
  const [selectedMonument, setSelectedMonument] = useState(0)
  const [showQR, setShowQR] = useState(false)

  const currentMonument = monuments[selectedMonument]

  return (
    <section id="heritage" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Virtual <span className="text-saffron">Heritage</span> Experience
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Step into history with immersive AR/VR experiences. Explore India's monuments in stunning 3D detail from
            anywhere in the world.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 3D Model Display */}
          <div className="relative">
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <div className="relative h-96 bg-gradient-to-br from-saffron/20 via-gold/20 to-green/20 flex items-center justify-center">
                  {/* 3D Model Placeholder */}
                  <div className="relative w-80 h-80">
                    <img
                      src={`/.jpg?height=320&width=320&query=3D model of ${currentMonument.name} monument`}
                      alt={`3D model of ${currentMonument.name}`}
                      className="w-full h-full object-cover rounded-lg shadow-2xl float"
                    />

                    {/* 3D Indicators */}
                    <div className="absolute top-4 left-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                      3D Model
                    </div>
                    <div className="absolute bottom-4 right-4 bg-saffron text-white px-3 py-1 rounded-full text-sm">
                      Interactive
                    </div>
                  </div>

                  {/* Floating UI Elements */}
                  <div className="absolute top-8 right-8 space-y-2">
                    <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                      <div className="text-sm text-muted-foreground">Built in</div>
                      <div className="font-semibold">{currentMonument.year}</div>
                    </div>
                  </div>

                  <div className="absolute bottom-8 left-8">
                    <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                      <div className="text-sm text-muted-foreground">Location</div>
                      <div className="font-semibold">{currentMonument.location}</div>
                    </div>
                  </div>
                </div>

                {/* Monument Info */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{currentMonument.name}</h3>
                  <p className="text-muted-foreground mb-4">{currentMonument.description}</p>

                  <div className="flex gap-3">
                    <Button
                      className="bg-saffron hover:bg-saffron/90 text-white flex-1"
                      onClick={() => setShowQR(true)}
                    >
                      View in AR
                    </Button>
                    <Button
                      variant="outline"
                      className="border-green text-green hover:bg-green hover:text-white flex-1 bg-transparent"
                    >
                      VR Experience
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Monument Selection & QR Code */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold mb-6">Choose a Monument</h3>
              <div className="space-y-3">
                {monuments.map((monument, index) => (
                  <Card
                    key={index}
                    className={`cursor-pointer transition-all duration-300 hover:scale-105 ${
                      selectedMonument === index ? "ring-2 ring-saffron bg-saffron/5" : ""
                    }`}
                    onClick={() => setSelectedMonument(index)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 bg-gradient-to-r from-saffron to-gold rounded-lg flex items-center justify-center">
                          <span className="text-white font-bold text-lg">{monument.name.charAt(0)}</span>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold">{monument.name}</h4>
                          <p className="text-sm text-muted-foreground">{monument.location}</p>
                        </div>
                        {selectedMonument === index && <div className="w-3 h-3 bg-saffron rounded-full"></div>}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* QR Code Section */}
            {showQR && (
              <Card className="border-saffron">
                <CardContent className="p-6 text-center">
                  <h4 className="text-xl font-bold mb-4">Scan for AR Experience</h4>
                  <div className="w-48 h-48 mx-auto mb-4 bg-white rounded-lg p-4 shadow-lg">
                    <img
                      src="/.svg?height=180&width=180&query=QR code for AR experience"
                      alt="QR Code for AR Experience"
                      className="w-full h-full"
                    />
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    Scan this QR code with your mobile device to experience {currentMonument.name} in Augmented Reality
                  </p>
                  <div className="flex gap-2 justify-center">
                    <Button size="sm" variant="outline" onClick={() => setShowQR(false)}>
                      Close
                    </Button>
                    <Button size="sm" className="bg-green hover:bg-green/90 text-white">
                      Share QR Code
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* AR/VR Features */}
            <Card>
              <CardContent className="p-6">
                <h4 className="text-xl font-bold mb-4">AR/VR Features</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-saffron rounded-full"></div>
                    <span>360° Monument Exploration</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green rounded-full"></div>
                    <span>Historical Timeline Overlay</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-gold rounded-full"></div>
                    <span>Interactive Hotspots</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-saffron rounded-full"></div>
                    <span>Audio Narration</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green rounded-full"></div>
                    <span>Virtual Guided Tours</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
