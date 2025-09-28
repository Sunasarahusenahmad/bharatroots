"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"

const communityUploads = [
  {
    id: 1,
    title: "Garba dance clip from Gujarat school students",
    type: "video",
    location: "Ahmedabad, Gujarat",
    uploadedBy: "Priya Patel",
    timeAgo: "2 hours ago",
    likes: 124,
    category: "Dance",
  },
  {
    id: 2,
    title: "Traditional Madhubani painting tutorial",
    type: "image",
    location: "Mithila, Bihar",
    uploadedBy: "Ravi Kumar",
    timeAgo: "5 hours ago",
    likes: 89,
    category: "Art",
  },
  {
    id: 3,
    title: "Authentic Rajasthani Dal Baati recipe",
    type: "recipe",
    location: "Jodhpur, Rajasthan",
    uploadedBy: "Meera Sharma",
    timeAgo: "1 day ago",
    likes: 156,
    category: "Food",
  },
  {
    id: 4,
    title: "Kuchipudi performance by local artists",
    type: "video",
    location: "Vijayawada, Andhra Pradesh",
    uploadedBy: "Lakshmi Devi",
    timeAgo: "2 days ago",
    likes: 203,
    category: "Dance",
  },
  {
    id: 5,
    title: "Handwoven Banarasi silk saree making",
    type: "video",
    location: "Varanasi, Uttar Pradesh",
    uploadedBy: "Suresh Gupta",
    timeAgo: "3 days ago",
    likes: 178,
    category: "Craft",
  },
  {
    id: 6,
    title: "Folk songs from Himachal Pradesh",
    type: "audio",
    location: "Shimla, Himachal Pradesh",
    uploadedBy: "Anjali Thakur",
    timeAgo: "1 week ago",
    likes: 95,
    category: "Music",
  },
]

const categories = ["All", "Dance", "Art", "Food", "Craft", "Music"]

export function CommunitySection() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [showUploadModal, setShowUploadModal] = useState(false)

  const filteredUploads = communityUploads.filter(
    (upload) => selectedCategory === "All" || upload.category === selectedCategory,
  )

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "video":
        return "🎥"
      case "image":
        return "🖼️"
      case "recipe":
        return "🍽️"
      case "audio":
        return "🎵"
      default:
        return "📄"
    }
  }

  const getCategoryColor = (category: string) => {
    const colors = {
      Dance: "bg-saffron/20 text-saffron",
      Art: "bg-green/20 text-green",
      Food: "bg-gold/20 text-gold",
      Craft: "bg-purple-500/20 text-purple-500",
      Music: "bg-blue-500/20 text-blue-500",
    }
    return colors[category as keyof typeof colors] || "bg-muted text-muted-foreground"
  }

  return (
    <section id="community" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Community <span className="text-saffron">Contributions</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Join our vibrant community in preserving and sharing India's cultural heritage. Upload your own content and
            discover authentic traditions from across the nation.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upload Section */}
            <Card className="border-saffron/20">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-saffron to-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">+</span>
                </div>
                <h3 className="font-semibold mb-2">Share Your Heritage</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Upload folk songs, crafts, recipes, and cultural traditions
                </p>
                <Button
                  onClick={() => setShowUploadModal(true)}
                  className="w-full bg-saffron hover:bg-saffron/90 text-white"
                >
                  Upload Content
                </Button>
              </CardContent>
            </Card>

            {/* Categories */}
            <Card>
              <CardContent className="p-6">
                <h4 className="font-semibold mb-4">Categories</h4>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <Button
                      key={category}
                      variant="ghost"
                      className={`w-full justify-start ${
                        selectedCategory === category ? "bg-saffron/20 text-saffron" : ""
                      }`}
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Community Stats */}
            <Card>
              <CardContent className="p-6">
                <h4 className="font-semibold mb-4">Community Impact</h4>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-saffron">2,847</div>
                    <div className="text-sm text-muted-foreground">Total Uploads</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green">1,256</div>
                    <div className="text-sm text-muted-foreground">Active Contributors</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gold">28</div>
                    <div className="text-sm text-muted-foreground">States Represented</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="mb-6">
              <h3 className="text-2xl font-bold mb-2">Latest Uploads</h3>
              <p className="text-muted-foreground">
                Discover authentic cultural content shared by our community members
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {filteredUploads.map((upload) => (
                <Card key={upload.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-0">
                    <div className="relative h-48 bg-gradient-to-br from-saffron/10 to-green/10">
                      <img
                        src={`/.jpg?height=192&width=300&query=${upload.title}`}
                        alt={upload.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="bg-black/50 text-white px-2 py-1 rounded text-sm">
                          {getTypeIcon(upload.type)} {upload.type}
                        </span>
                      </div>
                      <div className="absolute top-3 right-3">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${getCategoryColor(upload.category)}`}>
                          {upload.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-6">
                      <h4 className="font-semibold mb-2 line-clamp-2">{upload.title}</h4>
                      <p className="text-sm text-muted-foreground mb-3">{upload.location}</p>

                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-2">
                          <div className="w-6 h-6 bg-gradient-to-r from-saffron to-gold rounded-full"></div>
                          <span>{upload.uploadedBy}</span>
                        </div>
                        <span className="text-muted-foreground">{upload.timeAgo}</span>
                      </div>

                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                        <div className="flex items-center space-x-1">
                          <span className="text-red-500">❤️</span>
                          <span className="text-sm">{upload.likes}</span>
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline" className="bg-transparent">
                            View
                          </Button>
                          <Button size="sm" variant="outline" className="bg-transparent">
                            Share
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-8">
              <Button variant="outline" className="bg-transparent">
                Load More Content
              </Button>
            </div>
          </div>
        </div>

        {/* Upload Modal Placeholder */}
        {showUploadModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <Card className="w-full max-w-md mx-4">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Upload Your Content</h3>
                <p className="text-muted-foreground mb-6">
                  Share your cultural heritage with the community. Upload videos, images, recipes, or audio content.
                </p>
                <div className="space-y-4">
                  <Button className="w-full bg-saffron hover:bg-saffron/90 text-white">Choose File</Button>
                  <Button variant="outline" className="w-full bg-transparent" onClick={() => setShowUploadModal(false)}>
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </section>
  )
}
