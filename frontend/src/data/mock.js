import { Music, Users, Mic, Volume2, Calendar, Star } from "lucide-react";

export const mockData = {
  djInfo: {
    name: "DJ Bajranji",
    experience: "8",
    eventsCompleted: "500",
    speciality: "Weddings & Festivals",
    location: "Mumbai, India",
    contact: {
      phone: "+91 98765 43210",
      email: "djbajranji@gmail.com",
      address: "Mumbai, Maharashtra, India"
    }
  },

  services: [
    {
      id: 1,
      name: "Wedding DJ",
      icon: Music,
      description: "Complete wedding entertainment with traditional and modern music",
      price: "₹25,000 - ₹75,000",
      features: [
        "Pre-wedding consultation",
        "Ceremony & reception music",
        "Professional sound system",
        "Wireless microphones",
        "Basic lighting setup",
        "8-12 hours coverage"
      ]
    },
    {
      id: 2,
      name: "Festival Events",
      icon: Users,
      description: "High-energy festival performances with crowd engagement",
      price: "₹50,000 - ₹1,50,000",
      features: [
        "Festival-grade sound system",
        "Stage lighting effects",
        "Crowd interaction",
        "Multiple music genres",
        "Special effects",
        "Extended playtime"
      ]
    },
    {
      id: 3,
      name: "Private Parties",
      icon: Mic,
      description: "Intimate party entertainment tailored to your preferences",
      price: "₹15,000 - ₹40,000",
      features: [
        "Customized playlist",
        "Interactive DJ hosting",
        "Party games & activities",
        "Sound system setup",
        "Mood lighting",
        "4-8 hours coverage"
      ]
    }
  ],

  featuredMixes: [
    {
      id: 1,
      title: "Bollywood Wedding Mix 2025",
      genre: "Bollywood",
      duration: "45:30",
      artwork: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
      description: "Perfect blend of classic and modern Bollywood hits for weddings",
      audioUrl: "#"
    },
    {
      id: 2,
      title: "Festival Thumri",
      genre: "EDM/Punjabi",
      duration: "38:15",
      artwork: "https://images.unsplash.com/photo-1571974599782-87624638275b?w=300&h=300&fit=crop",
      description: "High-energy festival mix with Punjabi and EDM fusion",
      audioUrl: "#"
    },
    {
      id: 3,
      title: "Romantic Evening",
      genre: "Romantic",
      duration: "52:20",
      artwork: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=300&h=300&fit=crop",
      description: "Smooth romantic tracks for intimate celebrations",
      audioUrl: "#"
    },
    {
      id: 4,
      title: "Garba Nights",
      genre: "Traditional",
      duration: "41:45",
      artwork: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=300&fit=crop",
      description: "Traditional Garba and Dandiya music for festivals",
      audioUrl: "#"
    },
    {
      id: 5,
      title: "Hip-Hop Beats",
      genre: "Hip-Hop",
      duration: "35:10",
      artwork: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
      description: "Latest hip-hop and rap hits for party crowds",
      audioUrl: "#"
    },
    {
      id: 6,
      title: "Retro Remix",
      genre: "Retro",
      duration: "48:30",
      artwork: "https://images.unsplash.com/photo-1571974599782-87624638275b?w=300&h=300&fit=crop",
      description: "Classic retro hits with modern remix touch",
      audioUrl: "#"
    }
  ],

  testimonials: [
    {
      id: 1,
      name: "Priya & Rahul Sharma",
      event: "Wedding Reception",
      review: "DJ Bajranji made our wedding unforgettable! The music selection was perfect, and he kept everyone dancing all night long. Highly recommended!",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
    },
    {
      id: 2,
      name: "Amit Patel",
      event: "Birthday Party",
      review: "Amazing energy and great music selection. Bajranji understood exactly what we wanted and delivered beyond expectations.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
    },
    {
      id: 3,
      name: "Meera Singh",
      event: "Corporate Event",
      review: "Professional service and excellent music curation. The event was a huge success thanks to DJ Bajranji's expertise.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b332c77c?w=100&h=100&fit=crop"
    }
  ],

  bookingSlots: [
    { date: "2025-01-15", time: "18:00", available: true },
    { date: "2025-01-16", time: "19:00", available: false },
    { date: "2025-01-17", time: "17:00", available: true },
    { date: "2025-01-18", time: "20:00", available: true },
    { date: "2025-01-20", time: "18:30", available: true },
    { date: "2025-01-22", time: "19:30", available: false },
    { date: "2025-01-25", time: "18:00", available: true },
    { date: "2025-01-28", time: "17:30", available: true }
  ],

  packages: [
    {
      id: "basic",
      name: "Basic Package",
      price: "₹25,000",
      duration: "6 hours",
      features: [
        "Professional DJ setup",
        "Basic sound system",
        "Wireless microphones (2)",
        "Basic lighting",
        "Music consultation",
        "Setup & breakdown"
      ]
    },
    {
      id: "premium",
      name: "Premium Package",
      price: "₹45,000",
      duration: "8 hours",
      features: [
        "Professional DJ setup",
        "Premium sound system",
        "Wireless microphones (4)",
        "LED lighting effects",
        "Live mixing & MC services",
        "Custom playlist creation",
        "Setup & breakdown",
        "Photo booth music sync"
      ],
      popular: true
    },
    {
      id: "luxury",
      name: "Luxury Package",
      price: "₹75,000",
      duration: "10+ hours",
      features: [
        "Professional DJ setup",
        "Premium sound system",
        "Wireless microphones (6)",
        "Full lighting production",
        "Live mixing & MC services",
        "Custom playlist creation",
        "Multiple venue setup",
        "Photo booth music sync",
        "Special effects & fog machine",
        "Backup equipment"
      ]
    }
  ]
};