"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  MapPin,
  BookOpen,
  Mic,
  ShoppingBag,
  ArrowRight,
  Play,
  QrCode,
  Upload,
  X,
  Download,
  Camera,
  FileAudio,
  MapPinIcon,
  Check,
  Copy,
  Smartphone,
  Menu,
  Home,
  Plus,
  Pause,
  FileText,
  Heart,
  Share2,
  Search,
  Volume2,
  MessageCircle,
} from "lucide-react"

// Sample data for Indian states with major cities
const statesData = [
  {
    id: "rajasthan",
    name: "Rajasthan",
    cities: ["Jaipur", "Udaipur", "Jodhpur", "Pushkar"],
    position: { top: "35%", left: "25%" },
  },
  {
    id: "maharashtra",
    name: "Maharashtra",
    cities: ["Mumbai", "Pune", "Nashik", "Aurangabad"],
    position: { top: "50%", left: "30%" },
  },
  {
    id: "kerala",
    name: "Kerala",
    cities: ["Kochi", "Thiruvananthapuram", "Kozhikode", "Thrissur"],
    position: { top: "70%", left: "28%" },
  },
  {
    id: "rajasthan-2",
    name: "Gujarat",
    cities: ["Ahmedabad", "Surat", "Vadodara", "Rajkot"],
    position: { top: "42%", left: "22%" },
  },
  {
    id: "west-bengal",
    name: "West Bengal",
    cities: ["Kolkata", "Darjeeling", "Siliguri", "Howrah"],
    position: { top: "45%", left: "65%" },
  },
  {
    id: "tamil-nadu",
    name: "Tamil Nadu",
    cities: ["Chennai", "Madurai", "Coimbatore", "Tiruchirappalli"],
    position: { top: "68%", left: "40%" },
  },
]

const cityContent = {
  Jaipur: {
    description: "The Pink City, known for its magnificent palaces, vibrant culture, and rich Rajasthani heritage.",
    backgroundImage: "/jaipur-palace-blur.jpg",
    stories: [
      {
        id: 1,
        title: "The Legend of Hawa Mahal",
        author: "Rajesh Sharma",
        duration: "5 min",
        plays: 1200,
        content:
          "Long ago, in the heart of Jaipur, Maharaja Sawai Pratap Singh built the magnificent Hawa Mahal in 1799. This five-story palace, with its 953 small windows called jharokhas, was designed to allow the royal ladies to observe street festivals and daily life without being seen by the public. The palace gets its name from the cool breeze that flows through its windows, creating a natural air conditioning system. Legend says that the palace was built in the shape of Lord Krishna's crown, and on moonlit nights, you can still hear the whispers of the royal ladies who once lived there.",
        audioUrl: "/audio/hawa-mahal-story.mp3",
        tags: ["Architecture", "Royal History", "Legends"],
        likes: 89,
        region: "Jaipur, Rajasthan",
      },
      {
        id: 2,
        title: "Tales of Amber Fort",
        author: "Priya Gupta",
        duration: "8 min",
        plays: 890,
        content:
          "The majestic Amber Fort stands as a testament to Rajput grandeur and architectural brilliance. Built by Raja Man Singh I in 1592, this fort has witnessed centuries of royal ceremonies, battles, and celebrations. The most famous tale speaks of the Sheesh Mahal (Mirror Palace), where a single candle could illuminate the entire hall with thousands of reflections. Local folklore tells of secret passages that connected the fort to other palaces, used by royalty during times of danger.",
        audioUrl: "/audio/amber-fort-tales.mp3",
        tags: ["Forts", "Rajput History", "Architecture"],
        likes: 67,
        region: "Jaipur, Rajasthan",
      },
      {
        id: 3,
        title: "Jaipur's Royal Cuisine Stories",
        author: "Meera Singh",
        duration: "6 min",
        plays: 1500,
        content:
          "The kitchens of Jaipur's palaces were once filled with the aromas of exotic spices and royal delicacies. The famous Dal Baati Churma was said to be a favorite of the Maharajas, while the sweet Ghevar was specially prepared during festivals. Each dish tells a story of trade routes, royal preferences, and cultural exchanges that shaped Rajasthani cuisine over centuries.",
        audioUrl: "/audio/royal-cuisine-stories.mp3",
        tags: ["Food Culture", "Royal Traditions", "Festivals"],
        likes: 124,
        region: "Jaipur, Rajasthan",
      },
    ],
    dialects: [
      {
        id: 1,
        title: "Traditional Rajasthani Greetings",
        speaker: "Gopal Ji",
        duration: "3 min",
        language: "Rajasthani",
        content:
          "Learn the traditional way of greeting in Rajasthani culture. 'Ram Ram Sa' is more than just a greeting - it's a blessing and a way of showing respect to elders and peers alike.",
        audioUrl: "/audio/rajasthani-greetings.mp3",
        transcription: "Ram Ram Sa, Khamma Ghani Sa, Padharo Mhare Desh...",
        tags: ["Greetings", "Social Customs", "Daily Life"],
        likes: 45,
        region: "Jaipur, Rajasthan",
      },
      {
        id: 2,
        title: "Folk Songs of Jaipur",
        speaker: "Kamala Devi",
        duration: "7 min",
        language: "Rajasthani",
        content:
          "Traditional folk songs that celebrate the changing seasons, festivals, and daily life in Rajasthan. These songs have been passed down through generations of women.",
        audioUrl: "/audio/jaipur-folk-songs.mp3",
        transcription: "Kesariya Balam Aavo Ni, Padharo Mhare Desh...",
        tags: ["Folk Music", "Festivals", "Women's Traditions"],
        likes: 78,
        region: "Jaipur, Rajasthan",
      },
      {
        id: 3,
        title: "Market Conversations",
        speaker: "Ram Singh",
        duration: "4 min",
        language: "Rajasthani",
        content:
          "Authentic conversations from Jaipur's bustling markets, showcasing how locals bargain, discuss daily affairs, and maintain social connections through commerce.",
        audioUrl: "/audio/market-conversations.mp3",
        transcription: "Bhaiya, ye kya bhav hai? Thoda kam karo na...",
        tags: ["Commerce", "Daily Life", "Social Interactions"],
        likes: 56,
        region: "Jaipur, Rajasthan",
      },
    ],
    artisans: [
      {
        id: 1,
        name: "Mohan Lal",
        craft: "Block Printing",
        product: "Hand-printed Textiles",
        price: "₹1,200",
        rating: 4.8,
        qrCode: true,
        description:
          "Master craftsman specializing in traditional Rajasthani block printing techniques passed down through five generations. Each piece is hand-carved and printed using natural dyes.",
        images: ["/artisan-products/block-print-1.jpg", "/artisan-products/block-print-2.jpg"],
        story:
          "Mohan Lal learned this ancient art from his grandfather at the age of 12. Today, he continues the family tradition while training young artisans in his workshop.",
        contact: "+91 98765 43210",
        location: "Sanganer, Jaipur",
        tags: ["Textiles", "Traditional Craft", "Natural Dyes"],
        reviews: 156,
      },
      {
        id: 2,
        name: "Sunita Devi",
        craft: "Jewelry Making",
        product: "Silver Kundan Jewelry",
        price: "₹3,500",
        rating: 4.9,
        qrCode: true,
        description:
          "Exquisite handcrafted silver jewelry with traditional Kundan work. Each piece is unique and reflects the rich heritage of Rajasthani jewelry making.",
        images: ["/artisan-products/kundan-jewelry-1.jpg", "/artisan-products/kundan-jewelry-2.jpg"],
        story:
          "Sunita Devi is one of the few women master jewelers in Jaipur, breaking traditional barriers while preserving ancient techniques.",
        contact: "+91 87654 32109",
        location: "Johari Bazaar, Jaipur",
        tags: ["Jewelry", "Silver Work", "Kundan"],
        reviews: 203,
      },
      {
        id: 3,
        name: "Ravi Kumar",
        craft: "Blue Pottery",
        product: "Ceramic Vases",
        price: "₹800",
        rating: 4.7,
        qrCode: true,
        description:
          "Beautiful blue pottery vases featuring traditional Jaipur designs. Made using the ancient technique that gives Jaipur's blue pottery its distinctive color and finish.",
        images: ["/artisan-products/blue-pottery-1.jpg", "/artisan-products/blue-pottery-2.jpg"],
        story:
          "Ravi Kumar revived the dying art of blue pottery in Jaipur, establishing a workshop that now employs over 20 local artisans.",
        contact: "+91 76543 21098",
        location: "Krishan Nagar, Jaipur",
        tags: ["Pottery", "Ceramics", "Traditional Art"],
        reviews: 89,
      },
    ],
  },
}

export default function HomePage() {
  const [selectedState, setSelectedState] = useState<string | null>(null)
  const [selectedCity, setSelectedCity] = useState<string | null>(null)
  const [selectedBranch, setSelectedBranch] = useState<string | null>(null)
  const [hoveredState, setHoveredState] = useState<string | null>(null)
  const [viewingContent, setViewingContent] = useState<any>(null)
  const [contentType, setContentType] = useState<string | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [showUploadModal, setShowUploadModal] = useState<string | null>(null)
  const [uploadType, setUploadType] = useState<string | null>(null)
  const [showQRModal, setShowQRModal] = useState(false)
  const [qrContent, setQRContent] = useState<any>(null)
  const [uploadForm, setUploadForm] = useState({
    title: "",
    description: "",
    author: "",
    speaker: "",
    language: "",
    craft: "",
    product: "",
    price: "",
    contact: "",
    location: "",
    tags: "",
    audioFile: null as File | null,
    imageFiles: [] as File[],
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [uploadSuccess, setUploadSuccess] = useState(false)
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [selectedContent, setSelectedContent] = useState<{ type: string; data: any } | null>(null)
  const [showTranscript, setShowTranscript] = useState(false)

  useEffect(() => {
    setIsLoading(true)
    const timer = setTimeout(() => setIsLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  const handleStateClick = (stateId: string) => {
    setSelectedState(stateId)
    setSelectedCity(null)
    setSelectedBranch(null)
    setShowMobileMenu(false)
  }

  const handleCityClick = (cityName: string) => {
    setSelectedCity(cityName)
    setSelectedBranch(null)
    setShowMobileMenu(false)
  }

  const handleBranchClick = (branchName: string) => {
    setSelectedBranch(branchName)
    setShowMobileMenu(false)
    setShowMobileMenu(false)
  }

  const handleContentView = (content: any, type: string) => {
    setViewingContent(content)
    setContentType(type)
  }

  const closeContentView = () => {
    setViewingContent(null)
    setContentType(null)
    setIsPlaying(false)
  }

  const togglePlayback = () => {
    setIsPlaying(!isPlaying)
    // In a real app, this would control actual audio playback
  }

  const handleUploadClick = (type: string) => {
    setUploadType(type)
    setShowUploadModal(type)
    setShowMobileMenu(false)
    setUploadForm({
      title: "",
      description: "",
      author: "",
      speaker: "",
      language: "",
      craft: "",
      product: "",
      price: "",
      contact: "",
      location: "",
      tags: "",
      audioFile: null,
      imageFiles: [],
    })
  }

  const handleQRShow = (content: any) => {
    setQRContent(content)
    setShowQRModal(true)
  }

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate upload process
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitting(false)
    setUploadSuccess(true)

    // Auto-close after success
    setTimeout(() => {
      setShowUploadModal(null)
      setUploadSuccess(false)
    }, 2000)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: "audio" | "image") => {
    const files = e.target.files
    if (!files) return

    if (type === "audio") {
      setUploadForm((prev) => ({ ...prev, audioFile: files[0] }))
    } else {
      setUploadForm((prev) => ({ ...prev, imageFiles: Array.from(files) }))
    }
  }

  const copyQRLink = () => {
    const link = `https://codetocreatehackathon.com/content/${qrContent?.id || "sample"}`
    navigator.clipboard.writeText(link)
  }

  const goHome = () => {
    setSelectedState(null)
    setSelectedCity(null)
    setSelectedBranch(null)
    setShowMobileMenu(false)
  }

  const currentCityData = selectedCity ? cityContent[selectedCity as keyof typeof cityContent] : null

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-input to-muted/30 flex items-center justify-center">
        <Card className="backdrop-blur-md bg-card/60 border-border/20 shadow-xl p-8">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <h2 className="text-xl font-semibold text-foreground mb-2">Loading Cultural Heritage</h2>
            <p className="text-muted-foreground">Preparing your journey through India's rich traditions...</p>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-input to-muted/30 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-[url('/subtle-indian-cultural-pattern.jpg')] opacity-5 bg-cover bg-center" />

      <nav className="fixed top-0 left-0 right-0 z-40 md:hidden">
        <Card className="backdrop-blur-md bg-card/95 border-b border-border/20 shadow-lg rounded-none">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <Button variant="ghost" size="sm" onClick={goHome}>
                <Home className="w-5 h-5" />
              </Button>
              <h1 className="text-lg font-bold text-foreground">Code to Create</h1>
              <Button variant="ghost" size="sm" onClick={() => setShowMobileMenu(!showMobileMenu)}>
                <Menu className="w-5 h-5" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </nav>

      {showMobileMenu && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowMobileMenu(false)} />
          <Card className="absolute top-0 right-0 w-80 h-full backdrop-blur-md bg-card/95 border-l border-border/20 shadow-2xl rounded-none">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-foreground">Navigation</h2>
                <Button variant="ghost" size="sm" onClick={() => setShowMobileMenu(false)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <div className="space-y-4">
                <Button variant="ghost" className="w-full justify-start" onClick={goHome}>
                  <Home className="w-5 h-5 mr-3" />
                  Home
                </Button>

                {selectedState && (
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    onClick={() => {
                      setSelectedCity(null)
                      setSelectedBranch(null)
                      setShowMobileMenu(false)
                    }}
                  >
                    <MapPin className="w-5 h-5 mr-3" />
                    {statesData.find((s) => s.id === selectedState)?.name}
                  </Button>
                )}

                {selectedCity && (
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    onClick={() => {
                      setSelectedBranch(null)
                      setShowMobileMenu(false)
                    }}
                  >
                    <MapPin className="w-5 h-5 mr-3" />
                    {selectedCity}
                  </Button>
                )}

                <div className="border-t border-border/20 pt-4">
                  <p className="text-sm text-muted-foreground mb-3">Quick Actions</p>
                  <Button
                    variant="outline"
                    className="w-full justify-start mb-2 bg-transparent"
                    onClick={() => handleUploadClick("stories")}
                  >
                    <Upload className="w-4 h-4 mr-3" />
                    Upload Story
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start mb-2 bg-transparent"
                    onClick={() => handleUploadClick("dialects")}
                  >
                    <Upload className="w-4 h-4 mr-3" />
                    Upload Dialect
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start bg-transparent"
                    onClick={() => handleUploadClick("artisans")}
                  >
                    <Upload className="w-4 h-4 mr-3" />
                    Upload Product
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {selectedBranch && (
        <Button
          className="fixed bottom-6 right-6 z-30 w-14 h-14 rounded-full shadow-2xl hover:scale-110 transition-all duration-300"
          onClick={() => handleUploadClick(selectedBranch)}
        >
          <Plus className="w-6 h-6" />
        </Button>
      )}

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto backdrop-blur-md bg-card/95 border-border/20 shadow-2xl">
            <CardContent className="p-0">
              {/* Modal Header */}
              <div className="sticky top-0 bg-card/95 backdrop-blur-md border-b border-border/20 p-6 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">
                    Upload{" "}
                    {uploadType === "stories"
                      ? "Cultural Story"
                      : uploadType === "dialects"
                        ? "Dialect Recording"
                        : "Artisan Product"}
                  </h2>
                  <p className="text-muted-foreground">Share your heritage with the community</p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setShowUploadModal(null)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>

              {/* Upload Form */}
              <form onSubmit={handleUploadSubmit} className="p-6 space-y-6">
                {uploadSuccess ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
                      <Check className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Upload Successful!</h3>
                    <p className="text-muted-foreground mb-4">Your content has been submitted for verification.</p>
                    <div className="bg-muted/30 rounded-lg p-4">
                      <p className="text-sm text-muted-foreground mb-2">QR Code will be generated after verification</p>
                      <div className="w-24 h-24 mx-auto bg-white rounded-lg flex items-center justify-center border-2 border-dashed border-muted-foreground">
                        <QrCode className="w-8 h-8 text-muted-foreground" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    {/* Basic Information */}
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="title">Title *</Label>
                        <Input
                          id="title"
                          value={uploadForm.title}
                          onChange={(e) => setUploadForm((prev) => ({ ...prev, title: e.target.value }))}
                          placeholder={
                            uploadType === "stories"
                              ? "Story title"
                              : uploadType === "dialects"
                                ? "Recording title"
                                : "Product name"
                          }
                          required
                        />
                      </div>

                      <div>
                        <Label htmlFor="description">Description *</Label>
                        <Textarea
                          id="description"
                          value={uploadForm.description}
                          onChange={(e) => setUploadForm((prev) => ({ ...prev, description: e.target.value }))}
                          placeholder="Describe your content..."
                          rows={4}
                          required
                        />
                      </div>

                      {/* Content-specific fields */}
                      {uploadType === "stories" && (
                        <div>
                          <Label htmlFor="author">Author Name *</Label>
                          <Input
                            id="author"
                            value={uploadForm.author}
                            onChange={(e) => setUploadForm((prev) => ({ ...prev, author: e.target.value }))}
                            placeholder="Your name"
                            required
                          />
                        </div>
                      )}

                      {uploadType === "dialects" && (
                        <>
                          <div>
                            <Label htmlFor="speaker">Speaker Name *</Label>
                            <Input
                              id="speaker"
                              value={uploadForm.speaker}
                              onChange={(e) => setUploadForm((prev) => ({ ...prev, speaker: e.target.value }))}
                              placeholder="Speaker's name"
                              required
                            />
                          </div>
                          <div>
                            <Label htmlFor="language">Language/Dialect *</Label>
                            <Input
                              id="language"
                              value={uploadForm.language}
                              onChange={(e) => setUploadForm((prev) => ({ ...prev, language: e.target.value }))}
                              placeholder="e.g., Rajasthani, Hindi, etc."
                              required
                            />
                          </div>
                        </>
                      )}

                      {uploadType === "artisans" && (
                        <>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="craft">Craft Type *</Label>
                              <Input
                                id="craft"
                                value={uploadForm.craft}
                                onChange={(e) => setUploadForm((prev) => ({ ...prev, craft: e.target.value }))}
                                placeholder="e.g., Block Printing"
                                required
                              />
                            </div>
                            <div>
                              <Label htmlFor="price">Price *</Label>
                              <Input
                                id="price"
                                value={uploadForm.price}
                                onChange={(e) => setUploadForm((prev) => ({ ...prev, price: e.target.value }))}
                                placeholder="₹1,200"
                                required
                              />
                            </div>
                          </div>
                          <div>
                            <Label htmlFor="contact">Contact Number *</Label>
                            <Input
                              id="contact"
                              value={uploadForm.contact}
                              onChange={(e) => setUploadForm((prev) => ({ ...prev, contact: e.target.value }))}
                              placeholder="+91 98765 43210"
                              required
                            />
                          </div>
                        </>
                      )}

                      <div>
                        <Label htmlFor="location">Location *</Label>
                        <div className="flex gap-2">
                          <Input
                            id="location"
                            value={uploadForm.location}
                            onChange={(e) => setUploadForm((prev) => ({ ...prev, location: e.target.value }))}
                            placeholder="City, State"
                            required
                          />
                          <Button type="button" variant="outline" size="sm">
                            <MapPinIcon className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="tags">Tags</Label>
                        <Input
                          id="tags"
                          value={uploadForm.tags}
                          onChange={(e) => setUploadForm((prev) => ({ ...prev, tags: e.target.value }))}
                          placeholder="Separate tags with commas"
                        />
                      </div>
                    </div>

                    {/* File Uploads */}
                    <div className="space-y-4">
                      {(uploadType === "stories" || uploadType === "dialects") && (
                        <div>
                          <Label>Audio File *</Label>
                          <div className="mt-2">
                            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-lg cursor-pointer bg-muted/30 hover:bg-muted/50 transition-colors">
                              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                <FileAudio className="w-8 h-8 mb-2 text-muted-foreground" />
                                <p className="text-sm text-muted-foreground">
                                  {uploadForm.audioFile ? uploadForm.audioFile.name : "Click to upload audio file"}
                                </p>
                                <p className="text-xs text-muted-foreground">MP3, WAV up to 50MB</p>
                              </div>
                              <input
                                type="file"
                                className="hidden"
                                accept="audio/*"
                                onChange={(e) => handleFileChange(e, "audio")}
                                required
                              />
                            </label>
                          </div>
                        </div>
                      )}

                      {uploadType === "artisans" && (
                        <div>
                          <Label>Product Images *</Label>
                          <div className="mt-2">
                            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-lg cursor-pointer bg-muted/30 hover:bg-muted/50 transition-colors">
                              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                <Camera className="w-8 h-8 mb-2 text-muted-foreground" />
                                <p className="text-sm text-muted-foreground">
                                  {uploadForm.imageFiles.length > 0
                                    ? `${uploadForm.imageFiles.length} files selected`
                                    : "Click to upload images"}
                                </p>
                                <p className="text-xs text-muted-foreground">JPG, PNG up to 10MB each</p>
                              </div>
                              <input
                                type="file"
                                className="hidden"
                                accept="image/*"
                                multiple
                                onChange={(e) => handleFileChange(e, "image")}
                                required
                              />
                            </label>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Verification Notice */}
                    <Card className="bg-primary/5 border-primary/20">
                      <CardContent className="p-4">
                        <h4 className="font-semibold text-foreground mb-2">Verification Process</h4>
                        <p className="text-sm text-muted-foreground mb-2">
                          Your content will be reviewed by our community moderators to ensure authenticity and quality.
                        </p>
                        <ul className="text-xs text-muted-foreground space-y-1">
                          <li>• Review typically takes 24-48 hours</li>
                          <li>• QR code will be generated after approval</li>
                          <li>• You'll receive email notification when approved</li>
                        </ul>
                      </CardContent>
                    </Card>

                    {/* Submit Button */}
                    <Button type="submit" className="w-full" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Uploading...
                        </>
                      ) : (
                        <>
                          <Upload className="w-4 h-4 mr-2" />
                          Submit for Verification
                        </>
                      )}
                    </Button>
                  </>
                )}
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* QR Code Modal */}
      {showQRModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-md backdrop-blur-md bg-card/95 border-border/20 shadow-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-foreground">QR Code</h3>
                <Button variant="ghost" size="sm" onClick={() => setShowQRModal(false)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <div className="text-center space-y-4">
                {/* QR Code Display */}
                <div className="w-48 h-48 mx-auto bg-white rounded-lg p-4 shadow-lg">
                  <div className="w-full h-full bg-black rounded grid grid-cols-8 gap-1">
                    {Array.from({ length: 64 }).map((_, i) => (
                      <div key={i} className={`rounded-sm ${Math.random() > 0.5 ? "bg-black" : "bg-white"}`} />
                    ))}
                  </div>
                </div>

                {/* Content Info */}
                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground">
                    {qrContent?.title || qrContent?.name || "Content Title"}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {qrContent?.author || qrContent?.speaker || qrContent?.craft || "Content Creator"}
                  </p>
                  <p className="text-xs text-muted-foreground">Scan to access this cultural heritage content</p>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1 bg-transparent" onClick={copyQRLink}>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy Link
                  </Button>
                  <Button variant="outline" className="flex-1 bg-transparent">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>

                {/* Usage Instructions */}
                <Card className="bg-muted/30 border-border/20">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <Smartphone className="w-5 h-5 text-primary" />
                      <span className="text-sm font-medium text-foreground">How to use</span>
                    </div>
                    <p className="text-xs text-muted-foreground text-left">
                      Print this QR code and display it at your shop, event, or cultural site. Visitors can scan it to
                      instantly access your content and learn about your heritage.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <header className="relative z-10 p-4 md:p-6 pt-20 md:pt-6">
        <div className="max-w-7xl mx-auto">
          <Card className="backdrop-blur-md bg-card/60 border-border/20 shadow-xl">
            <CardContent className="p-4 md:p-6">
              <div className="text-center">
                <h1 className="text-2xl md:text-4xl lg:text-6xl font-bold text-foreground mb-2 md:mb-4 text-balance">
                  Code to Create
                </h1>
                <p className="text-sm md:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
                  Preserving India's rich cultural heritage through digital storytelling, dialect preservation, and
                  artisan empowerment
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </header>

      <main className="relative z-10 p-4 md:p-6">
        <div className="max-w-7xl mx-auto">
          {!selectedState ? (
            /* India Map View */
            <div className="grid lg:grid-cols-3 gap-4 md:gap-8">
              {/* Map Section */}
              <div className="lg:col-span-2">
                <Card className="backdrop-blur-md bg-card/60 border-border/20 shadow-xl h-[400px] md:h-[600px] relative overflow-hidden">
                  <CardContent className="p-0 h-full relative">
                    {/* India Map Background */}
                    <div className="absolute inset-0 bg-[url('/india-map-outline-minimal.jpg')] bg-contain bg-center bg-no-repeat opacity-20" />

                    {/* Interactive State Pins */}
                    {statesData.map((state) => (
                      <button
                        key={state.id}
                        className="absolute transform -translate-x-1/2 -translate-y-1/2 group touch-manipulation"
                        style={state.position}
                        onClick={() => handleStateClick(state.id)}
                        onMouseEnter={() => setHoveredState(state.id)}
                        onMouseLeave={() => setHoveredState(null)}
                      >
                        <div className="relative">
                          <MapPin
                            className={`w-6 h-6 md:w-8 md:h-8 transition-all duration-300 ${
                              hoveredState === state.id
                                ? "text-primary scale-125 drop-shadow-lg"
                                : "text-secondary hover:text-primary"
                            }`}
                          />
                          {hoveredState === state.id && (
                            <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-popover/95 backdrop-blur-sm text-popover-foreground px-3 py-1 rounded-lg text-sm font-medium shadow-lg border border-border/20 animate-in fade-in-0 zoom-in-95 whitespace-nowrap">
                              {state.name}
                            </div>
                          )}
                        </div>
                      </button>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* Info Panel */}
              <div className="space-y-4 md:space-y-6">
                <Card className="backdrop-blur-md bg-card/60 border-border/20 shadow-xl">
                  <CardContent className="p-4 md:p-6">
                    <h2 className="text-xl md:text-2xl font-bold text-foreground mb-4">Explore Cultural Heritage</h2>
                    <p className="text-muted-foreground mb-4 md:mb-6 text-pretty text-sm md:text-base">
                      Click on any state to discover its unique stories, dialects, and artisan traditions.
                    </p>

                    <div className="space-y-3 md:space-y-4">
                      <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                        <BookOpen className="w-4 h-4 md:w-5 md:h-5 text-primary flex-shrink-0" />
                        <div>
                          <h3 className="font-medium text-foreground text-sm md:text-base">Cultural Stories</h3>
                          <p className="text-xs md:text-sm text-muted-foreground">Legends and folklore</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                        <Mic className="w-4 h-4 md:w-5 md:h-5 text-secondary flex-shrink-0" />
                        <div>
                          <h3 className="font-medium text-foreground text-sm md:text-base">Local Dialects</h3>
                          <p className="text-xs md:text-sm text-muted-foreground">Audio recordings</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                        <ShoppingBag className="w-4 h-4 md:w-5 md:h-5 text-accent flex-shrink-0" />
                        <div>
                          <h3 className="font-medium text-foreground text-sm md:text-base">Rural Artisans</h3>
                          <p className="text-xs md:text-sm text-muted-foreground">Handcrafted products</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="backdrop-blur-md bg-card/60 border-border/20 shadow-xl">
                  <CardContent className="p-4 md:p-6">
                    <h3 className="text-base md:text-lg font-semibold text-foreground mb-3">Quick Stats</h3>
                    <div className="grid grid-cols-2 gap-3 md:gap-4 text-center">
                      <div className="p-2 md:p-3 rounded-lg bg-primary/10">
                        <div className="text-xl md:text-2xl font-bold text-primary">500+</div>
                        <div className="text-xs md:text-sm text-muted-foreground">Stories</div>
                      </div>
                      <div className="p-2 md:p-3 rounded-lg bg-secondary/10">
                        <div className="text-xl md:text-2xl font-bold text-secondary">200+</div>
                        <div className="text-xs md:text-sm text-muted-foreground">Dialects</div>
                      </div>
                      <div className="p-2 md:p-3 rounded-lg bg-accent/10">
                        <div className="text-xl md:text-2xl font-bold text-accent">300+</div>
                        <div className="text-xs md:text-sm text-muted-foreground">Artisans</div>
                      </div>
                      <div className="p-2 md:p-3 rounded-lg bg-muted/30">
                        <div className="text-xl md:text-2xl font-bold text-foreground">28</div>
                        <div className="text-xs md:text-sm text-muted-foreground">States</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          ) : !selectedCity ? (
            /* State Detail View */
            <div className="space-y-4 md:space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
                <Button
                  variant="outline"
                  onClick={() => setSelectedState(null)}
                  className="backdrop-blur-sm bg-card/60 w-fit"
                >
                  ← Back to Map
                </Button>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                  {statesData.find((s) => s.id === selectedState)?.name}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {statesData
                  .find((s) => s.id === selectedState)
                  ?.cities.map((city) => (
                    <Card
                      key={city}
                      className="backdrop-blur-md bg-card/60 border-border/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer group touch-manipulation"
                      onClick={() => handleCityClick(city)}
                    >
                      <CardContent className="p-4 md:p-6">
                        <div className="text-center">
                          <div className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center group-hover:from-primary/30 group-hover:to-secondary/30 transition-all duration-300">
                            <MapPin className="w-6 h-6 md:w-8 md:h-8 text-primary" />
                          </div>
                          <h3 className="text-base md:text-lg font-semibold text-foreground mb-2">{city}</h3>
                          <p className="text-xs md:text-sm text-muted-foreground mb-4">Explore cultural heritage</p>
                          <Button size="sm" className="w-full">
                            Discover
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </div>
          ) : (
            /* City Detail View with Three Branches */
            <div className="space-y-4 md:space-y-6">
              {/* Navigation Breadcrumb */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
                <Button
                  variant="outline"
                  onClick={() => setSelectedCity(null)}
                  className="backdrop-blur-sm bg-card/60 w-fit"
                >
                  ← Back to {statesData.find((s) => s.id === selectedState)?.name}
                </Button>
                <div className="flex items-center gap-2 text-muted-foreground text-sm md:text-base">
                  <span>{statesData.find((s) => s.id === selectedState)?.name}</span>
                  <ArrowRight className="w-3 h-3 md:w-4 md:h-4" />
                  <span className="text-foreground font-semibold">{selectedCity}</span>
                </div>
              </div>

              {/* City Header */}
              <Card className="backdrop-blur-md bg-card/60 border-border/20 shadow-xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10" />
                <CardContent className="p-6 md:p-8 relative">
                  <div className="text-center">
                    <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">{selectedCity}</h1>
                    <p className="text-sm md:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
                      {currentCityData?.description || "Discover the rich cultural heritage of this beautiful city."}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {!selectedBranch ? (
                /* Three Branches Overview */
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
                  {/* Cultural Stories Branch */}
                  <Card
                    className="backdrop-blur-md bg-card/60 border-border/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer group touch-manipulation"
                    onClick={() => handleBranchClick("stories")}
                  >
                    <CardContent className="p-6 md:p-8">
                      <div className="text-center">
                        <div className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-4 md:mb-6 rounded-full bg-gradient-to-br from-primary/20 to-primary/30 flex items-center justify-center group-hover:from-primary/30 group-hover:to-primary/40 transition-all duration-300">
                          <BookOpen className="w-8 h-8 md:w-10 md:h-10 text-primary" />
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold text-foreground mb-4">Cultural Stories</h3>
                        <p className="text-muted-foreground mb-4 md:mb-6 text-pretty text-sm md:text-base">
                          Listen to ancient legends, folklore, and traditional knowledge passed down through
                          generations.
                        </p>
                        <div className="space-y-2 mb-4 md:mb-6">
                          <div className="text-2xl md:text-3xl font-bold text-primary">
                            {currentCityData?.stories.length || 12}
                          </div>
                          <div className="text-xs md:text-sm text-muted-foreground">Stories Available</div>
                        </div>
                        <Button className="w-full group-hover:bg-primary/90">
                          Explore Stories <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Dialects Branch */}
                  <Card
                    className="backdrop-blur-md bg-card/60 border-border/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer group touch-manipulation"
                    onClick={() => handleBranchClick("dialects")}
                  >
                    <CardContent className="p-6 md:p-8">
                      <div className="text-center">
                        <div className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-4 md:mb-6 rounded-full bg-gradient-to-br from-secondary/20 to-secondary/30 flex items-center justify-center group-hover:from-secondary/30 group-hover:to-secondary/40 transition-all duration-300">
                          <Mic className="w-8 h-8 md:w-10 md:h-10 text-secondary" />
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold text-foreground mb-4">Local Dialects</h3>
                        <p className="text-muted-foreground mb-4 md:mb-6 text-pretty text-sm md:text-base">
                          Experience authentic local dialects through audio recordings and traditional conversations.
                        </p>
                        <div className="space-y-2 mb-4 md:mb-6">
                          <div className="text-2xl md:text-3xl font-bold text-secondary">
                            {currentCityData?.dialects.length || 8}
                          </div>
                          <div className="text-xs md:text-sm text-muted-foreground">Audio Recordings</div>
                        </div>
                        <Button className="w-full group-hover:bg-secondary/90">
                          Listen Now <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Rural Artisans Branch */}
                  <Card
                    className="backdrop-blur-md bg-card/60 border-border/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer group touch-manipulation"
                    onClick={() => handleBranchClick("artisans")}
                  >
                    <CardContent className="p-6 md:p-8">
                      <div className="text-center">
                        <div className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-4 md:mb-6 rounded-full bg-gradient-to-br from-accent/20 to-accent/30 flex items-center justify-center group-hover:from-accent/30 group-hover:to-accent/40 transition-all duration-300">
                          <ShoppingBag className="w-8 h-8 md:w-10 md:h-10 text-accent" />
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold text-foreground mb-4">Rural Artisans</h3>
                        <p className="text-muted-foreground mb-4 md:mb-6 text-pretty text-sm md:text-base">
                          Support local craftspeople and discover authentic handmade products with QR verification.
                        </p>
                        <div className="space-y-2 mb-4 md:mb-6">
                          <div className="text-2xl md:text-3xl font-bold text-accent">
                            {currentCityData?.artisans.length || 15}
                          </div>
                          <div className="text-xs md:text-sm text-muted-foreground">Verified Artisans</div>
                        </div>
                        <Button className="w-full group-hover:bg-accent/90">
                          Shop Now <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                /* Branch Detail Views */
                <div className="space-y-4 md:space-y-6">
                  {/* Branch Navigation */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
                    <Button
                      variant="outline"
                      onClick={() => setSelectedBranch(null)}
                      className="backdrop-blur-sm bg-card/60 w-fit"
                    >
                      ← Back to {selectedCity}
                    </Button>
                    <h2 className="text-xl md:text-2xl font-bold text-foreground capitalize">
                      {selectedBranch === "stories"
                        ? "Cultural Stories"
                        : selectedBranch === "dialects"
                          ? "Local Dialects"
                          : "Rural Artisans"}
                    </h2>
                  </div>

                  {/* Branch Content */}
                  {selectedBranch === "stories" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                      {currentCityData?.stories.map((story) => (
                        <Card
                          key={story.id}
                          className="backdrop-blur-md bg-card/60 border-border/20 shadow-xl hover:shadow-lg transition-all duration-300 group"
                        >
                          <CardContent className="p-4 md:p-6">
                            <div className="flex items-start gap-3 md:gap-4">
                              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                                <Play className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors text-sm md:text-base line-clamp-2">
                                  {story.title}
                                </h3>
                                <p className="text-xs md:text-sm text-muted-foreground mb-3">by {story.author}</p>
                                <div className="flex items-center justify-between text-xs md:text-sm text-muted-foreground mb-4">
                                  <span>{story.duration}</span>
                                  <span>{story.plays} plays</span>
                                </div>
                                <div className="flex gap-2">
                                  <Button
                                    size="sm"
                                    className="flex-1 text-xs md:text-sm"
                                    onClick={() => handleContentView(story, "story")}
                                  >
                                    <Play className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2" />
                                    Listen
                                  </Button>
                                  <Button size="sm" variant="outline" onClick={() => handleQRShow(story)}>
                                    <QrCode className="w-3 h-3 md:w-4 md:h-4" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}

                  {selectedBranch === "dialects" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                      {currentCityData?.dialects.map((dialect) => (
                        <Card
                          key={dialect.id}
                          className="backdrop-blur-md bg-card/60 border-border/20 shadow-xl hover:shadow-lg transition-all duration-300 group"
                        >
                          <CardContent className="p-4 md:p-6">
                            <div className="flex items-center gap-3 mb-3">
                              <div className="p-2 rounded-full bg-primary/10">
                                <Volume2 className="h-4 w-4 text-primary" />
                              </div>
                              <div>
                                <h3 className="font-semibold text-foreground">{dialect.title}</h3>
                                <p className="text-sm text-muted-foreground">{dialect.speaker}</p>
                              </div>
                            </div>
                            <p className="text-sm text-muted-foreground mb-4">{dialect.description}</p>
                            <div className="flex items-center justify-between">
                              <span className="text-xs bg-secondary/50 px-2 py-1 rounded-full">{dialect.duration}</span>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => setSelectedContent({ type: "dialect", data: dialect })}
                                className="hover:bg-primary/10"
                              >
                                Listen
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}

                  {selectedBranch === "artisans" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                      {currentCityData?.artisans.map((artisan) => (
                        <Card
                          key={artisan.id}
                          className="backdrop-blur-md bg-card/60 border-border/20 shadow-xl hover:shadow-lg transition-all duration-300 group"
                        >
                          <CardContent className="p-4 md:p-6">
                            <div className="aspect-square rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 mb-4 overflow-hidden">
                              <img
                                src={artisan.image || "/placeholder.svg"}
                                alt={artisan.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-semibold text-foreground">{artisan.name}</h3>
                              {artisan.verified && (
                                <div className="p-1 rounded-full bg-green-500/20">
                                  <QrCode className="h-3 w-3 text-green-600" />
                                </div>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">{artisan.craft}</p>
                            <p className="text-sm font-medium text-primary mb-4">₹{artisan.price}</p>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => setSelectedContent({ type: "artisan", data: artisan })}
                              className="w-full hover:bg-primary/10"
                            >
                              View Details
                            </Button>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Upload Section */}
              {selectedBranch && (
                <div className="mt-8 md:mt-12">
                  <Card className="backdrop-blur-md bg-card/40 border-border/20">
                    <CardContent className="p-6 md:p-8 text-center">
                      <h3 className="text-xl font-semibold mb-4">Share Your {selectedBranch.slice(0, -1)}</h3>
                      <p className="text-muted-foreground mb-6">
                        Help preserve our cultural heritage by contributing your own {selectedBranch.toLowerCase()}
                      </p>
                      <Button
                        onClick={() =>
                          setShowUploadModal(selectedBranch.slice(0, -1) as "story" | "dialect" | "artisan")
                        }
                        className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
                      >
                        <Upload className="h-4 w-4 mr-2" />
                        Upload {selectedBranch.slice(0, -1)}
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          )}

          {/* Floating Action Button */}
          <div className="fixed bottom-6 right-6 z-50">
            <Button
              size="lg"
              className="rounded-full w-14 h-14 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg hover:shadow-xl transition-all duration-300"
              onClick={() => setShowUploadModal("story")}
            >
              <Plus className="h-6 w-6" />
            </Button>
          </div>

          {/* Mobile Navigation */}
          <div className="fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur-md border-t border-border/20 p-4 md:hidden">
            <div className="flex justify-around">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSelectedState(null)
                  setSelectedCity(null)
                  setSelectedBranch(null)
                }}
                className="flex flex-col items-center gap-1"
              >
                <Home className="h-4 w-4" />
                <span className="text-xs">Home</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowUploadModal("story")}
                className="flex flex-col items-center gap-1"
              >
                <Upload className="h-4 w-4" />
                <span className="text-xs">Upload</span>
              </Button>
              <Button variant="ghost" size="sm" className="flex flex-col items-center gap-1">
                <Search className="h-4 w-4" />
                <span className="text-xs">Search</span>
              </Button>
            </div>
          </div>

          {/* Content Detail Modals */}
          {selectedContent && <ContentDetailModal content={selectedContent} onClose={() => setSelectedContent(null)} />}

          {/* Upload Modals */}
          {showUploadModal && (
            <UploadModal
              type={showUploadModal}
              onClose={() => setShowUploadModal(null)}
              onSuccess={() => {
                setShowUploadModal(null)
                // Refresh content or show success message
              }}
            />
          )}
        </div>
      </main>
    </div>
  )
}

// Content Detail Modal Component
function ContentDetailModal({
  content,
  onClose,
}: {
  content: { type: string; data: any }
  onClose: () => void
}) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [showTranscript, setShowTranscript] = useState(false)

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto backdrop-blur-md bg-card/90 border-border/20">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">{content.data.title || content.data.name}</h2>
            <Button variant="ghost" size="sm" onClick={onClose} className="hover:bg-destructive/10">
              <X className="h-4 w-4" />
            </Button>
          </div>

          {content.type === "story" && (
            <div className="space-y-6">
              <div className="aspect-video rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 overflow-hidden">
                <img
                  src={content.data.image || "/placeholder.svg"}
                  alt={content.data.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-muted-foreground mb-4">By {content.data.narrator}</p>
                <p className="text-foreground leading-relaxed">{content.data.fullContent}</p>
              </div>
              <div className="flex items-center gap-4">
                <Button variant="outline" size="sm" onClick={() => setIsPlaying(!isPlaying)}>
                  {isPlaying ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
                  {isPlaying ? "Pause" : "Listen"}
                </Button>
                <div className="flex items-center gap-2">
                  <Heart className="h-4 w-4 text-red-500" />
                  <span className="text-sm">{content.data.likes || 0}</span>
                </div>
              </div>
            </div>
          )}

          {content.type === "dialect" && (
            <div className="space-y-6">
              <div className="p-6 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10">
                <div className="flex items-center gap-4 mb-4">
                  <Button variant="outline" size="lg" onClick={() => setIsPlaying(!isPlaying)}>
                    {isPlaying ? <Pause className="h-5 w-5 mr-2" /> : <Play className="h-5 w-5 mr-2" />}
                    {isPlaying ? "Pause" : "Play"}
                  </Button>
                  <div className="flex-1 h-2 bg-secondary/30 rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-1/3 transition-all duration-300"></div>
                  </div>
                  <span className="text-sm text-muted-foreground">{content.data.duration}</span>
                </div>
                <p className="text-sm text-muted-foreground">Speaker: {content.data.speaker}</p>
              </div>

              <div>
                <Button variant="ghost" onClick={() => setShowTranscript(!showTranscript)} className="mb-4">
                  <FileText className="h-4 w-4 mr-2" />
                  {showTranscript ? "Hide" : "Show"} Transcript
                </Button>
                {showTranscript && (
                  <div className="p-4 rounded-lg bg-secondary/20">
                    <p className="text-sm leading-relaxed">{content.data.transcript}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {content.type === "artisan" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="aspect-square rounded-lg overflow-hidden">
                  <img
                    src={content.data.image || "/placeholder.svg"}
                    alt={content.data.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg">{content.data.craft}</h3>
                    <p className="text-2xl font-bold text-primary">₹{content.data.price}</p>
                  </div>
                  <p className="text-muted-foreground">{content.data.description}</p>
                  <div className="space-y-2">
                    <p className="text-sm">
                      <strong>Contact:</strong> {content.data.contact}
                    </p>
                    <p className="text-sm">
                      <strong>Location:</strong> {content.data.location}
                    </p>
                  </div>
                  {content.data.verified && (
                    <div className="flex items-center gap-2 p-3 rounded-lg bg-green-500/10">
                      <QrCode className="h-5 w-5 text-green-600" />
                      <span className="text-sm text-green-700">QR Verified Artisan</span>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex gap-4">
                <Button className="flex-1">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Contact Artisan
                </Button>
                <Button variant="outline">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

// Upload Modal Component
function UploadModal({
  type,
  onClose,
  onSuccess,
}: {
  type: "story" | "dialect" | "artisan"
  onClose: () => void
  onSuccess: () => void
}) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    file: null as File | null,
    location: "",
    language: "",
    price: "",
    contact: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showQRCode, setShowQRCode] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate upload process
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitting(false)
    setShowQRCode(true)
  }

  if (showQRCode) {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md backdrop-blur-md bg-card/90 border-border/20">
          <CardContent className="p-6 text-center">
            <div className="w-32 h-32 mx-auto mb-4 bg-white rounded-lg flex items-center justify-center">
              <QrCode className="h-16 w-16 text-black" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Upload Successful!</h3>
            <p className="text-muted-foreground mb-4">
              Your {type} has been uploaded and verified. Use this QR code to share it.
            </p>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1 bg-transparent">
                <Download className="h-4 w-4 mr-2" />
                Download QR
              </Button>
              <Button variant="outline" className="flex-1 bg-transparent">
                <Share2 className="h-4 w-4 mr-2" />
                Share Link
              </Button>
            </div>
            <Button onClick={onSuccess} className="w-full mt-4">
              Done
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto backdrop-blur-md bg-card/90 border-border/20">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Upload {type.charAt(0).toUpperCase() + type.slice(1)}</h2>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder={`Enter ${type} title`}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder={`Describe your ${type}`}
                rows={4}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="file">
                {type === "dialect" ? "Audio File" : type === "story" ? "Image/Audio" : "Product Images"} *
              </Label>
              <Input
                id="file"
                type="file"
                accept={type === "dialect" ? "audio/*" : type === "story" ? "image/*,audio/*" : "image/*"}
                onChange={(e) => setFormData({ ...formData, file: e.target.files?.[0] || null })}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="Auto-detected: Jaipur, Rajasthan"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="language">Language</Label>
                <Input
                  id="language"
                  value={formData.language}
                  onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                  placeholder="e.g., Hindi, Rajasthani"
                />
              </div>
            </div>

            {type === "artisan" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="price">Price (₹)</Label>
                  <Input
                    id="price"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="Enter price"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact">Contact Information</Label>
                  <Input
                    id="contact"
                    value={formData.contact}
                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    placeholder="Phone or email"
                  />
                </div>
              </div>
            )}

            <div className="flex gap-4">
              <Button type="button" variant="outline" onClick={onClose} className="flex-1 bg-transparent">
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-gradient-to-r from-primary to-primary/80"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload className="h-4 w-4 mr-2" />
                    Upload {type.charAt(0).toUpperCase() + type.slice(1)}
                  </>
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
