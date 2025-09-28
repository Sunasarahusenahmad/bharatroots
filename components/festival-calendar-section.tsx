"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"

const festivals = [
  {
    name: "Diwali",
    date: "November 12, 2024",
    month: "November",
    description: "Festival of Lights celebrating the victory of light over darkness",
    states: ["All India"],
    rituals: ["Lighting diyas", "Rangoli making", "Fireworks", "Sweet distribution"],
    significance: "Celebrates Lord Rama's return to Ayodhya and Goddess Lakshmi's blessings",
    duration: "5 days",
    color: "from-yellow-500 to-orange-500",
  },
  {
    name: "Holi",
    date: "March 13, 2025",
    month: "March",
    description: "Festival of Colors celebrating the arrival of spring",
    states: ["North India", "Maharashtra", "Gujarat"],
    rituals: ["Playing with colors", "Holika Dahan", "Traditional sweets", "Folk songs"],
    significance: "Celebrates the victory of good over evil and the arrival of spring",
    duration: "2 days",
    color: "from-pink-500 to-purple-500",
  },
  {
    name: "Durga Puja",
    date: "October 9-13, 2024",
    month: "October",
    description: "Worship of Goddess Durga, especially celebrated in Bengal",
    states: ["West Bengal", "Assam", "Odisha"],
    rituals: ["Pandal hopping", "Cultural programs", "Dhunuchi dance", "Sindoor khela"],
    significance: "Celebrates the victory of Goddess Durga over demon Mahishasura",
    duration: "10 days",
    color: "from-red-500 to-pink-500",
  },
  {
    name: "Onam",
    date: "September 15, 2024",
    month: "September",
    description: "Harvest festival of Kerala celebrating King Mahabali's return",
    states: ["Kerala"],
    rituals: ["Pookalam making", "Onam Sadhya", "Kathakali performances", "Boat races"],
    significance: "Welcomes the mythical King Mahabali and celebrates the harvest season",
    duration: "10 days",
    color: "from-green-500 to-teal-500",
  },
  {
    name: "Baisakhi",
    date: "April 13, 2025",
    month: "April",
    description: "Harvest festival and Sikh New Year",
    states: ["Punjab", "Haryana", "Himachal Pradesh"],
    rituals: ["Bhangra dancing", "Gurdwara visits", "Community feasts", "Kirtans"],
    significance: "Marks the harvest season and the formation of Khalsa",
    duration: "1 day",
    color: "from-orange-500 to-yellow-500",
  },
  {
    name: "Ganesh Chaturthi",
    date: "August 31, 2024",
    month: "August",
    description: "Celebration of Lord Ganesha's birth",
    states: ["Maharashtra", "Karnataka", "Andhra Pradesh"],
    rituals: ["Ganesh idol installation", "Modak offerings", "Cultural programs", "Visarjan procession"],
    significance: "Celebrates the birth of Lord Ganesha, the remover of obstacles",
    duration: "11 days",
    color: "from-saffron to-red-500",
  },
]

const months = ["All", "August", "September", "October", "November", "March", "April"]

export function FestivalCalendarSection() {
  const [selectedMonth, setSelectedMonth] = useState("All")
  const [selectedFestival, setSelectedFestival] = useState<number | null>(null)

  const filteredFestivals = festivals.filter((festival) => selectedMonth === "All" || festival.month === selectedMonth)

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Festival & Tradition <span className="text-saffron">Calendar</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Explore India's vibrant festival calendar. Learn about upcoming celebrations, their significance, and how
            they're celebrated across different states.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Calendar Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Filter by Month</h3>
                <div className="space-y-2">
                  {months.map((month) => (
                    <Button
                      key={month}
                      variant="ghost"
                      className={`w-full justify-start ${selectedMonth === month ? "bg-saffron/20 text-saffron" : ""}`}
                      onClick={() => setSelectedMonth(month)}
                    >
                      {month}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h4 className="font-semibold mb-4">Upcoming Festivals</h4>
                <div className="space-y-3">
                  {festivals.slice(0, 3).map((festival, index) => (
                    <div key={index} className="text-sm">
                      <div className="font-medium">{festival.name}</div>
                      <div className="text-muted-foreground">{festival.date}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h4 className="font-semibold mb-4">Festival Categories</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-saffron rounded-full"></div>
                    <span>Religious Festivals</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green rounded-full"></div>
                    <span>Harvest Festivals</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-gold rounded-full"></div>
                    <span>Regional Celebrations</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    <span>Seasonal Festivals</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Festival Grid */}
          <div className="lg:col-span-3">
            <div className="grid md:grid-cols-2 gap-6">
              {filteredFestivals.map((festival, index) => (
                <Card
                  key={index}
                  className={`overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 ${
                    selectedFestival === index ? "ring-2 ring-saffron" : ""
                  }`}
                  onClick={() => setSelectedFestival(selectedFestival === index ? null : index)}
                >
                  <CardContent className="p-0">
                    <div className={`h-32 bg-gradient-to-r ${festival.color} flex items-center justify-center`}>
                      <div className="text-center text-white">
                        <h3 className="text-2xl font-bold">{festival.name}</h3>
                        <p className="text-sm opacity-90">{festival.date}</p>
                      </div>
                    </div>

                    <div className="p-6">
                      <p className="text-muted-foreground mb-4">{festival.description}</p>

                      <div className="space-y-3">
                        <div>
                          <span className="text-sm font-medium">Duration: </span>
                          <span className="text-sm text-muted-foreground">{festival.duration}</span>
                        </div>

                        <div>
                          <span className="text-sm font-medium">Celebrated in: </span>
                          <span className="text-sm text-muted-foreground">{festival.states.join(", ")}</span>
                        </div>

                        {selectedFestival === index && (
                          <div className="space-y-4 pt-4 border-t border-border">
                            <div>
                              <h4 className="font-medium mb-2">Key Rituals</h4>
                              <div className="grid grid-cols-2 gap-2">
                                {festival.rituals.map((ritual, ritualIndex) => (
                                  <div key={ritualIndex} className="text-xs bg-muted px-2 py-1 rounded text-center">
                                    {ritual}
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div>
                              <h4 className="font-medium mb-2">Significance</h4>
                              <p className="text-sm text-muted-foreground">{festival.significance}</p>
                            </div>

                            <div className="flex space-x-2">
                              <Button size="sm" className="bg-saffron hover:bg-saffron/90 text-white">
                                Learn More
                              </Button>
                              <Button size="sm" variant="outline" className="bg-transparent">
                                Add to Calendar
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
