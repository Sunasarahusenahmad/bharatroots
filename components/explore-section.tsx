"use client"

import { Card, CardContent } from "@/components/ui/card"
import { useState } from "react"

const stateData = {
  Rajasthan: {
    monument: "Hawa Mahal",
    dance: "Ghoomar Dance",
    food: "Rajasthani Thali",
    color: "from-red-500 to-orange-500",
  },
  Kerala: {
    monument: "Backwaters",
    dance: "Kathakali",
    food: "Sadya",
    color: "from-green-500 to-teal-500",
  },
  Punjab: {
    monument: "Golden Temple",
    dance: "Bhangra",
    food: "Makki di Roti",
    color: "from-yellow-500 to-amber-500",
  },
  "Tamil Nadu": {
    monument: "Meenakshi Temple",
    dance: "Bharatanatyam",
    food: "Dosa & Sambar",
    color: "from-blue-500 to-indigo-500",
  },
}

export function ExploreSection() {
  const [selectedState, setSelectedState] = useState<string | null>(null)

  return (
    <section id="explore" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Explore <span className="text-saffron">India's</span> Rich Heritage
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Click on any state to discover its unique monuments, traditional dances, cuisine, and cultural treasures
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Interactive India Map */}
          <div className="relative">
            <div className="bg-gradient-to-br from-saffron/10 to-green/10 rounded-2xl p-8 text-center">
              <h3 className="text-2xl font-bold mb-6">Interactive India Map</h3>
              <div className="grid grid-cols-2 gap-4">
                {Object.keys(stateData).map((state) => (
                  <Card
                    key={state}
                    className={`cursor-pointer transition-all duration-300 hover:scale-105 ${
                      selectedState === state ? "ring-2 ring-saffron" : ""
                    }`}
                    onClick={() => setSelectedState(state)}
                  >
                    <CardContent className="p-6 text-center">
                      <div
                        className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${stateData[state as keyof typeof stateData].color} flex items-center justify-center`}
                      >
                        <span className="text-white font-bold text-lg">{state.charAt(0)}</span>
                      </div>
                      <h4 className="font-semibold">{state}</h4>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* State Details */}
          <div className="space-y-6">
            {selectedState ? (
              <div className="space-y-6">
                <h3 className="text-3xl font-bold text-saffron">{selectedState}</h3>

                <Card>
                  <CardContent className="p-6">
                    <h4 className="text-xl font-semibold mb-4 flex items-center">🏛️ Monument</h4>
                    <p className="text-lg">{stateData[selectedState as keyof typeof stateData].monument}</p>
                    <img
                      src={`/.jpg?height=200&width=300&query=${stateData[selectedState as keyof typeof stateData].monument}`}
                      alt={stateData[selectedState as keyof typeof stateData].monument}
                      className="w-full h-48 object-cover rounded-lg mt-4"
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h4 className="text-xl font-semibold mb-4 flex items-center">💃 Traditional Dance</h4>
                    <p className="text-lg">{stateData[selectedState as keyof typeof stateData].dance}</p>
                    <img
                      src={`/.jpg?height=200&width=300&query=${stateData[selectedState as keyof typeof stateData].dance}`}
                      alt={stateData[selectedState as keyof typeof stateData].dance}
                      className="w-full h-48 object-cover rounded-lg mt-4"
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h4 className="text-xl font-semibold mb-4 flex items-center">🍽️ Traditional Food</h4>
                    <p className="text-lg">{stateData[selectedState as keyof typeof stateData].food}</p>
                    <img
                      src={`/.jpg?height=200&width=300&query=${stateData[selectedState as keyof typeof stateData].food}`}
                      alt={stateData[selectedState as keyof typeof stateData].food}
                      className="w-full h-48 object-cover rounded-lg mt-4"
                    />
                  </CardContent>
                </Card>
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🗺️</div>
                <h3 className="text-2xl font-bold mb-4">Select a State</h3>
                <p className="text-muted-foreground">
                  Click on any state from the map to explore its rich cultural heritage
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
