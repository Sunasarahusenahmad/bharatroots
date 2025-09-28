"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"

const impactStats = [
  { label: "Monuments Digitized", value: 50, suffix: "+", color: "text-saffron" },
  { label: "States Covered", value: 28, suffix: "/28", color: "text-green" },
  { label: "Cultural Traditions Preserved", value: 500, suffix: "+", color: "text-gold" },
  { label: "Community Contributors", value: 1256, suffix: "", color: "text-saffron" },
  { label: "AR/VR Experiences", value: 25, suffix: "+", color: "text-green" },
  { label: "Languages Supported", value: 12, suffix: "", color: "text-gold" },
]

const stateData = [
  { name: "Rajasthan", monuments: 8, traditions: 45, color: "bg-red-500" },
  { name: "Kerala", monuments: 6, traditions: 38, color: "bg-green-500" },
  { name: "Tamil Nadu", monuments: 7, traditions: 42, color: "bg-blue-500" },
  { name: "Maharashtra", monuments: 5, traditions: 35, color: "bg-orange-500" },
  { name: "Gujarat", monuments: 4, traditions: 28, color: "bg-yellow-500" },
  { name: "West Bengal", monuments: 6, traditions: 40, color: "bg-purple-500" },
  { name: "Uttar Pradesh", monuments: 9, traditions: 52, color: "bg-indigo-500" },
  { name: "Karnataka", monuments: 5, traditions: 33, color: "bg-pink-500" },
]

const milestones = [
  {
    year: "2024",
    month: "January",
    title: "Platform Launch",
    description: "BharatRoots officially launched with 10 monuments and 5 states",
  },
  {
    year: "2024",
    month: "March",
    title: "Community Milestone",
    description: "Reached 500 community contributors and 100 cultural traditions",
  },
  {
    year: "2024",
    month: "June",
    title: "AR/VR Integration",
    description: "Launched immersive AR/VR experiences for major monuments",
  },
  {
    year: "2024",
    month: "September",
    title: "National Coverage",
    description: "Expanded to all 28 states with comprehensive cultural mapping",
  },
  {
    year: "2024",
    month: "December",
    title: "AI Storytelling",
    description: "Introduced AI-powered cultural storytelling in 12 languages",
  },
]

function AnimatedCounter({ value, duration = 2000 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTime: number
    let animationFrame: number

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)

      setCount(Math.floor(progress * value))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(animationFrame)
  }, [value, duration])

  return <span>{count}</span>
}

export function ImpactSection() {
  const [selectedState, setSelectedState] = useState<string | null>(null)

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Our <span className="text-saffron">Impact</span> & Reach
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Discover how BharatRoots is making a difference in preserving and promoting India's rich cultural heritage
            across the nation.
          </p>
        </div>

        {/* Key Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-16">
          {impactStats.map((stat, index) => (
            <Card key={index} className="text-center">
              <CardContent className="p-6">
                <div className={`text-3xl md:text-4xl font-bold mb-2 ${stat.color}`}>
                  <AnimatedCounter value={stat.value} />
                  {stat.suffix}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* India Map Visualization */}
          <div>
            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-center">Platform Reach Across India</h3>

                {/* Simplified India Map Representation */}
                <div className="relative bg-gradient-to-br from-saffron/10 to-green/10 rounded-xl p-8 mb-6">
                  <div className="text-center mb-6">
                    <div className="text-4xl mb-2">🗺️</div>
                    <p className="text-muted-foreground">Interactive coverage map</p>
                  </div>

                  {/* State Grid */}
                  <div className="grid grid-cols-4 gap-2">
                    {stateData.map((state, index) => (
                      <div
                        key={index}
                        className={`p-3 rounded-lg cursor-pointer transition-all duration-300 hover:scale-105 ${
                          selectedState === state.name
                            ? "ring-2 ring-saffron bg-saffron/20"
                            : "bg-white/50 hover:bg-white/70"
                        }`}
                        onClick={() => setSelectedState(selectedState === state.name ? null : state.name)}
                      >
                        <div className={`w-4 h-4 ${state.color} rounded-full mx-auto mb-1`}></div>
                        <div className="text-xs text-center font-medium">{state.name.split(" ")[0]}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* State Details */}
                {selectedState && (
                  <Card className="border-saffron/20">
                    <CardContent className="p-6">
                      <h4 className="text-xl font-bold mb-4">{selectedState}</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-saffron">
                            {stateData.find((s) => s.name === selectedState)?.monuments}
                          </div>
                          <div className="text-sm text-muted-foreground">Monuments</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-green">
                            {stateData.find((s) => s.name === selectedState)?.traditions}
                          </div>
                          <div className="text-sm text-muted-foreground">Traditions</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Legend */}
                <div className="mt-6">
                  <h4 className="font-semibold mb-3">Coverage Legend</h4>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span>Full Coverage</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <span>Partial Coverage</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <span>High Priority</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span>Heritage Rich</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Timeline & Achievements */}
          <div className="space-y-6">
            {/* Platform Milestones */}
            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">Platform Milestones</h3>
                <div className="space-y-6">
                  {milestones.map((milestone, index) => (
                    <div key={index} className="flex space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-gradient-to-r from-saffron to-gold rounded-full flex items-center justify-center">
                          <span className="text-white font-bold text-sm">{milestone.year.slice(-2)}</span>
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className="font-semibold">{milestone.title}</h4>
                          <span className="text-xs bg-muted px-2 py-1 rounded">{milestone.month}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{milestone.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Impact Categories */}
            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">Impact Categories</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-saffron/10 rounded-lg">
                    <div>
                      <h4 className="font-semibold">Digital Preservation</h4>
                      <p className="text-sm text-muted-foreground">Monuments & Artifacts</p>
                    </div>
                    <div className="text-2xl font-bold text-saffron">50+</div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-green/10 rounded-lg">
                    <div>
                      <h4 className="font-semibold">Cultural Education</h4>
                      <p className="text-sm text-muted-foreground">Learning Experiences</p>
                    </div>
                    <div className="text-2xl font-bold text-green">25+</div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gold/10 rounded-lg">
                    <div>
                      <h4 className="font-semibold">Community Engagement</h4>
                      <p className="text-sm text-muted-foreground">Active Contributors</p>
                    </div>
                    <div className="text-2xl font-bold text-gold">1.2K+</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Future Goals */}
            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">Future Goals</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-saffron rounded-full"></div>
                    <span className="text-sm">Digitize 100+ monuments by 2025</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green rounded-full"></div>
                    <span className="text-sm">Expand to 1000+ cultural traditions</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-gold rounded-full"></div>
                    <span className="text-sm">Launch mobile AR app</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-saffron rounded-full"></div>
                    <span className="text-sm">Partner with 50+ cultural institutions</span>
                  </div>
                </div>

                <div className="mt-6">
                  <Button className="w-full bg-gradient-to-r from-saffron to-gold hover:from-saffron/90 hover:to-gold/90 text-white">
                    Join Our Mission
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
