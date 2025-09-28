"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"

const sampleConversations = [
  {
    question: "Tell me about Bharatanatyam",
    answer:
      "Bharatanatyam is one of India's oldest classical dance forms, originating in Tamil Nadu. This sacred dance combines storytelling, music, and spirituality, with intricate hand gestures (mudras) and facial expressions that convey deep emotions and ancient stories from Hindu mythology.",
    audioLength: "2:30",
    hasVideo: true,
  },
  {
    question: "What is the significance of Diwali?",
    answer:
      "Diwali, the Festival of Lights, celebrates the victory of light over darkness and good over evil. Celebrated across India with oil lamps, fireworks, and sweets, it marks Lord Rama's return to Ayodhya and Goddess Lakshmi's blessings of prosperity.",
    audioLength: "3:15",
    hasVideo: true,
  },
  {
    question: "Explain the architecture of Taj Mahal",
    answer:
      "The Taj Mahal showcases Indo-Islamic architecture with its perfect symmetry, white marble inlay work, and four minarets. Built by Shah Jahan as a mausoleum for his wife Mumtaz, it represents the pinnacle of Mughal architectural achievement.",
    audioLength: "4:00",
    hasVideo: true,
  },
]

export function AIStorytellingSection() {
  const [currentConversation, setCurrentConversation] = useState(0)
  const [userInput, setUserInput] = useState("")
  const [isPlaying, setIsPlaying] = useState(false)
  const [showCustomResponse, setShowCustomResponse] = useState(false)

  const handleAskQuestion = () => {
    if (userInput.trim()) {
      setShowCustomResponse(true)
      setUserInput("")
    }
  }

  const toggleAudio = () => {
    setIsPlaying(!isPlaying)
  }

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            AI <span className="text-saffron">Storytelling</span> Guide
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Discover India's rich cultural heritage through our AI-powered storytelling companion. Ask questions and
            receive immersive stories with audio narration and visual content.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* AI Chat Interface */}
          <div className="space-y-6">
            <Card className="border-saffron/20">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-r from-saffron to-gold rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">AI</span>
                  </div>
                  <div>
                    <h3 className="font-semibold">BharatRoots AI Guide</h3>
                    <p className="text-sm text-muted-foreground">Your cultural heritage companion</p>
                  </div>
                  <div className="ml-auto">
                    <div className="w-3 h-3 bg-green rounded-full animate-pulse"></div>
                  </div>
                </div>

                {/* Chat Messages */}
                <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                  {/* Sample Conversation */}
                  <div className="space-y-4">
                    <div className="flex justify-end">
                      <div className="bg-saffron text-white rounded-lg px-4 py-2 max-w-xs">
                        {sampleConversations[currentConversation].question}
                      </div>
                    </div>

                    <div className="flex space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-saffron to-gold rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-sm font-bold">AI</span>
                      </div>
                      <div className="bg-white rounded-lg px-4 py-3 shadow-sm flex-1">
                        <p className="text-sm leading-relaxed">{sampleConversations[currentConversation].answer}</p>

                        {/* Audio Controls */}
                        <div className="flex items-center space-x-3 mt-4 pt-3 border-t border-gray-100">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={toggleAudio}
                            className="flex items-center space-x-2 bg-transparent"
                          >
                            <div className="w-4 h-4">
                              {isPlaying ? (
                                <div className="flex space-x-1">
                                  <div className="w-1 h-4 bg-saffron animate-pulse"></div>
                                  <div
                                    className="w-1 h-4 bg-saffron animate-pulse"
                                    style={{ animationDelay: "0.1s" }}
                                  ></div>
                                  <div
                                    className="w-1 h-4 bg-saffron animate-pulse"
                                    style={{ animationDelay: "0.2s" }}
                                  ></div>
                                </div>
                              ) : (
                                <div className="w-0 h-0 border-l-4 border-l-saffron border-t-2 border-t-transparent border-b-2 border-b-transparent"></div>
                              )}
                            </div>
                            <span className="text-xs">
                              {isPlaying ? "Playing" : "Play"} ({sampleConversations[currentConversation].audioLength})
                            </span>
                          </Button>

                          {sampleConversations[currentConversation].hasVideo && (
                            <Button size="sm" variant="outline" className="text-xs bg-transparent">
                              Watch Video
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Custom Response */}
                  {showCustomResponse && (
                    <div className="flex space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-saffron to-gold rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-sm font-bold">AI</span>
                      </div>
                      <div className="bg-white rounded-lg px-4 py-3 shadow-sm flex-1">
                        <p className="text-sm leading-relaxed">
                          Thank you for your question! I'd love to share the fascinating story behind that aspect of
                          Indian culture. Let me provide you with detailed insights, historical context, and cultural
                          significance...
                        </p>
                        <div className="flex items-center space-x-3 mt-4 pt-3 border-t border-gray-100">
                          <Button size="sm" variant="outline" className="flex items-center space-x-2 bg-transparent">
                            <div className="w-0 h-0 border-l-4 border-l-saffron border-t-2 border-t-transparent border-b-2 border-b-transparent"></div>
                            <span className="text-xs">Play (3:45)</span>
                          </Button>
                          <Button size="sm" variant="outline" className="text-xs bg-transparent">
                            Watch Video
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Input Area */}
                <div className="flex space-x-2">
                  <Input
                    placeholder="Ask about Indian culture, traditions, festivals..."
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleAskQuestion()}
                    className="flex-1"
                  />
                  <Button onClick={handleAskQuestion} className="bg-saffron hover:bg-saffron/90 text-white">
                    Ask
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Questions */}
            <Card>
              <CardContent className="p-6">
                <h4 className="font-semibold mb-4">Popular Questions</h4>
                <div className="space-y-2">
                  {sampleConversations.map((conv, index) => (
                    <Button
                      key={index}
                      variant="ghost"
                      className={`w-full justify-start text-left h-auto py-3 px-4 ${
                        currentConversation === index ? "bg-saffron/10 text-saffron" : ""
                      }`}
                      onClick={() => setCurrentConversation(index)}
                    >
                      <span className="text-sm">{conv.question}</span>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Visual Content */}
          <div className="space-y-6">
            {/* Featured Content */}
            <Card>
              <CardContent className="p-0">
                <div className="relative h-64 bg-gradient-to-br from-saffron/20 to-green/20 rounded-t-lg overflow-hidden">
                  <img
                    src={`/.jpg?height=256&width=400&query=${sampleConversations[currentConversation].question.replace("Tell me about ", "").replace("What is ", "").replace("Explain ", "")}`}
                    alt="Cultural content"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <Button className="bg-white/90 text-black hover:bg-white">
                      <div className="w-0 h-0 border-l-8 border-l-black border-t-4 border-t-transparent border-b-4 border-b-transparent mr-2"></div>
                      Play Video
                    </Button>
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="font-semibold mb-2">Featured Story</h4>
                  <p className="text-sm text-muted-foreground">{sampleConversations[currentConversation].question}</p>
                </div>
              </CardContent>
            </Card>

            {/* AI Features */}
            <Card>
              <CardContent className="p-6">
                <h4 className="font-semibold mb-4">AI Storytelling Features</h4>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-saffron rounded-full mt-2"></div>
                    <div>
                      <h5 className="font-medium">Multi-language Support</h5>
                      <p className="text-sm text-muted-foreground">Stories in Hindi, English, and regional languages</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green rounded-full mt-2"></div>
                    <div>
                      <h5 className="font-medium">Audio Narration</h5>
                      <p className="text-sm text-muted-foreground">
                        Professional voice-over with cultural authenticity
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-gold rounded-full mt-2"></div>
                    <div>
                      <h5 className="font-medium">Visual Storytelling</h5>
                      <p className="text-sm text-muted-foreground">Images, videos, and interactive content</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-saffron rounded-full mt-2"></div>
                    <div>
                      <h5 className="font-medium">Personalized Learning</h5>
                      <p className="text-sm text-muted-foreground">Adapts to your interests and learning pace</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Cultural Categories */}
            <Card>
              <CardContent className="p-6">
                <h4 className="font-semibold mb-4">Explore Categories</h4>
                <div className="grid grid-cols-2 gap-3">
                  {["Festivals", "Dance Forms", "Architecture", "Cuisine", "Traditions", "Mythology"].map(
                    (category) => (
                      <Button
                        key={category}
                        variant="outline"
                        className="h-auto py-3 text-sm hover:bg-saffron/10 hover:border-saffron hover:text-saffron bg-transparent"
                      >
                        {category}
                      </Button>
                    ),
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
