'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  MapPin,
  Phone,
  Clock,
  Instagram,
  ExternalLink,
  Menu as MenuIcon,
  X,
  Star,
  ChefHat,
  Utensils,
  Truck,
  MessageCircle
} from 'lucide-react'
import { motion } from 'framer-motion'

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' as const } }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
}

const menuCategories = {
  breakfast: {
    name: "All Day Breakfast",
    description: "Start your day the Jamaican way",
    items: [
      { name: "Porridge of the Day", description: "Cornmeal, oats, peanut, banana, or hominy corn", price: "£6.00", image: "/ackee-saltfish.jpg" },
      { name: "Ackee & Saltfish", description: "Traditional Jamaican ackee sautéed with salted cod, peppers, and onions", price: "£12.00", image: "/ackee-saltfish.jpg", popular: true },
      { name: "Salt Mackerel", description: "Salted mackerel cooked with onions and peppers", price: "£11.00", image: "/jerk-chicken.jpg" },
      { name: "Cabbage & Saltfish", description: "Sautéed cabbage with flaked saltfish, garlic, and thyme", price: "£10.50", image: "/ackee-saltfish.jpg" },
      { name: "Kidney / Liver", description: "Tender and flavorful liver/kidney cooked with onions", price: "£10.00", image: "/curry-goat.jpg" },
    ]
  },
  patties: {
    name: "Patties",
    description: "Flaky golden pastry with authentic fillings",
    items: [
      { name: "Beef Patty", description: "Classic spicy beef filling", price: "£3.50", image: "/beef-patty.jpg", popular: true },
      { name: "Cheesy Beef", description: "Beef patty with melted cheese", price: "£4.00", image: "/beef-patty.jpg" },
      { name: "Jerk Chicken", description: "Spicy jerk chicken filling", price: "£3.50", image: "/beef-patty.jpg", popular: true },
      { name: "Vegetable Patty", description: "Seasoned mixed vegetables", price: "£3.50", image: "/beef-patty.jpg" },
      { name: "Lamb Patty", description: "Slow-cooked savory lamb filling", price: "£4.00", image: "/beef-patty.jpg" },
      { name: "Saltfish Patty", description: "Flaked saltfish with spices", price: "£4.00", image: "/beef-patty.jpg" },
    ]
  },
  mains: {
    name: "Main Dishes",
    description: "Served with Rice & Peas, Hard Food, or Plain Rice",
    items: [
      { name: "Jerk Chicken", description: "Our famous mouth-watering jerk chicken, marinated and grilled to perfection", price: "£13.50", image: "/jerk-chicken.jpg", popular: true },
      { name: "Curry Goat", description: "Tender goat meat in aromatic curry sauce - a Jamaican classic", price: "£14.50", image: "/curry-goat.jpg", popular: true },
      { name: "Oxtail", description: "Slow-cooked oxtail in rich gravy", price: "£16.00", image: "/oxtail.jpg", popular: true },
      { name: "Fry Chicken", description: "Crispy fried Jamaican-style chicken", price: "£12.50", image: "/jerk-chicken.jpg" },
    ]
  },
  vegan: {
    name: "Vegan & Veg",
    description: "Plant-based Caribbean flavours",
    items: [
      { name: "Callaloo", description: "Steamed Jamaican greens", price: "£10.00", image: "/ackee-saltfish.jpg" },
      { name: "Jerk Chickpeas", description: "Spicy and smoky chickpeas", price: "£11.00", image: "/curry-goat.jpg", popular: true },
      { name: "Curried Lentils", description: "Rich lentil curry", price: "£11.00", image: "/curry-goat.jpg" },
      { name: "Vegetable Rasta Pasta", description: "Creamy pasta with peppers and jerk spice", price: "£12.50", image: "/ackee-saltfish.jpg" },
    ]
  },
  sides: {
    name: "Sides & Bites",
    description: "Perfect accompaniments",
    items: [
      { name: "Fried Plantain", description: "Sweet fried plantains", price: "£3.50", image: "/beef-patty.jpg" },
      { name: "Festival", description: "Sweet fried dumplings", price: "£2.50", image: "/beef-patty.jpg" },
      { name: "Fried Dumpling", description: "Crisp on the outside, fluffy inside", price: "£2.00", image: "/beef-patty.jpg" },
      { name: "Coleslaw", description: "Fresh creamy coleslaw", price: "£3.00", image: "/beef-patty.jpg" },
      { name: "Chicken Wings", description: "Crispy fried or grilled", price: "£6.00", image: "/jerk-chicken.jpg", popular: true },
    ]
  },
}

const deliveryPartners = [
  { name: "Uber Eats", url: "https://www.ubereats.com/gb/store/14-parish/GPR8OcQxSOCuenr_nIt3SQ", color: "#06C167", iconUrl: "/uber-eats.svg" },
  { name: "Deliveroo", url: "https://deliveroo.co.uk/menu/london/brixton/14-parish-424-coldharbour-lane", color: "#00CCBC", iconUrl: "/deliveroo.svg" },
  { name: "Just Eat", url: "https://www.just-eat.co.uk/restaurants-14-parish-nine-elms/menu", color: "#F36C00", iconUrl: "/just-eat.svg" },
]

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 sm:h-24">
            {/* Logo */}
            <a href="#" className="flex items-center group relative w-48 sm:w-64 h-16 sm:h-20">
              <img src="/logo.svg" alt="14 Parish" className="absolute inset-0 w-full h-full object-contain filter drop-shadow-lg group-hover:scale-105 transition-transform duration-500" />
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#menu" className="text-white hover:text-[#FFD100] transition-colors font-medium">Menu</a>
              <a href="#order" className="text-white hover:text-[#FFD100] transition-colors font-medium">Order Online</a>
              <a href="#about" className="text-white hover:text-[#FFD100] transition-colors font-medium">About</a>
              <a href="#contact" className="text-white hover:text-[#FFD100] transition-colors font-medium">Contact</a>
              <a href="tel:+442072742742" className="bg-[#009B3A] hover:bg-[#009B3A]/90 text-white px-4 py-2 rounded-full font-medium transition-all hover:scale-105">
                Order Now
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white p-2"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-black/95 border-t border-[#009B3A]/30">
            <div className="px-4 py-4 space-y-3">
              <a href="#menu" onClick={() => setMobileMenuOpen(false)} className="block text-white hover:text-[#FFD100] py-2 font-medium">Menu</a>
              <a href="#order" onClick={() => setMobileMenuOpen(false)} className="block text-white hover:text-[#FFD100] py-2 font-medium">Order Online</a>
              <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block text-white hover:text-[#FFD100] py-2 font-medium">About</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block text-white hover:text-[#FFD100] py-2 font-medium">Contact</a>
              <a href="tel:+442072742742" className="block bg-[#009B3A] text-white text-center px-4 py-3 rounded-full font-medium mt-4">
                Call to Order
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/jerk-chicken.jpg)' }}
        />
        <div className="absolute inset-0 hero-overlay" />

        {/* Decorative Elements */}
        <div className="absolute top-20 left-4 sm:left-10 w-16 sm:w-24 h-16 sm:h-24 border-4 border-[#FFD100] rounded-full opacity-50 animate-pulse-slow" />
        <div className="absolute bottom-20 right-4 sm:right-10 w-24 sm:w-32 h-24 sm:h-32 border-4 border-[#009B3A] rounded-full opacity-50 animate-pulse-slow" />

        {/* Content */}
        <motion.div
          className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-20"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.div variants={fadeIn}>
            <Badge className="bg-[#FFD100] text-black mb-4 sm:mb-6 text-xs sm:text-sm px-3 sm:px-4 py-1 sm:py-2">
              🇯🇲 Authentic Jamaican Cuisine
            </Badge>
          </motion.div>

          <motion.h1 variants={fadeIn} className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-4 sm:mb-6 font-serif text-shadow leading-tight">
            14 <span className="text-[#FFD100]">Parish</span>
          </motion.h1>

          <motion.p variants={fadeIn} className="text-lg sm:text-xl md:text-2xl text-white/90 mb-2 font-light">
            A Modern Taste of Jamaica
          </motion.p>
          <motion.p variants={fadeIn} className="text-base sm:text-lg md:text-xl text-[#FFD100] mb-6 sm:mb-8 font-medium tracking-wide">
            From the Heart of Brixton
          </motion.p>

          <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-8 sm:mb-12">
            <a href="#menu">
              <Button size="lg" className="bg-[#009B3A] hover:bg-[#009B3A]/90 text-white px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg rounded-full w-full sm:w-auto shadow-lg shadow-[#009B3A]/20 transition-all hover:-translate-y-1">
                <Utensils className="mr-2 h-4 sm:h-5 w-4 sm:w-5" />
                View Our Menu
              </Button>
            </a>
            <a href="#order">
              <Button size="lg" className="bg-[#FFD100] hover:bg-[#FFD100]/90 text-black px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg rounded-full w-full sm:w-auto shadow-lg shadow-[#FFD100]/20 transition-all hover:-translate-y-1">
                <Truck className="mr-2 h-4 sm:h-5 w-4 sm:w-5" />
                Order Online
              </Button>
            </a>
          </motion.div>

          <motion.div variants={fadeIn} className="flex flex-wrap justify-center gap-4 sm:gap-6 text-white/90 text-xs sm:text-sm font-medium">
            <div className="flex items-center gap-2 bg-black/40 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">
              <Star className="h-3 sm:h-4 w-3 sm:w-4 text-[#FFD100]" fill="#FFD100" />
              <span>Halal Certified</span>
            </div>
            <div className="flex items-center gap-2 bg-black/40 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">
              <MapPin className="h-3 sm:h-4 w-3 sm:w-4 text-[#FFD100]" />
              <span>Brixton, London</span>
            </div>
            <div className="flex items-center gap-2 bg-black/40 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">
              <Clock className="h-3 sm:h-4 w-3 sm:w-4 text-[#FFD100]" />
              <span>Open 7 Days</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-5 sm:w-6 h-8 sm:h-10 border-2 border-white/50 rounded-full flex justify-center pt-1 sm:pt-2">
            <div className="w-1 sm:w-1.5 h-2 sm:h-3 bg-[#FFD100] rounded-full" />
          </div>
        </div>
      </section>

      {/* Features Strip */}
      <section className="jamaica-gradient py-8 sm:py-12 relative z-20 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 text-center text-white"
          >
            <motion.div variants={fadeIn} className="flex flex-col items-center p-4 hover:bg-white/5 rounded-xl transition-colors">
              <ChefHat className="h-8 sm:h-10 w-8 sm:w-10 mb-3 text-[#FFD100]" />
              <span className="font-bold text-sm sm:text-base tracking-wide">Authentic Recipes</span>
              <span className="text-xs sm:text-sm opacity-90 mt-1 font-light">Traditional Jamaican</span>
            </motion.div>
            <motion.div variants={fadeIn} className="flex flex-col items-center p-4 hover:bg-white/5 rounded-xl transition-colors">
              <Star className="h-8 sm:h-10 w-8 sm:w-10 mb-3 text-[#FFD100]" fill="#FFD100" />
              <span className="font-bold text-sm sm:text-base tracking-wide">Halal Certified</span>
              <span className="text-xs sm:text-sm opacity-90 mt-1 font-light">Quality Assured</span>
            </motion.div>
            <motion.div variants={fadeIn} className="flex flex-col items-center p-4 hover:bg-white/5 rounded-xl transition-colors">
              <Truck className="h-8 sm:h-10 w-8 sm:w-10 mb-3 text-[#FFD100]" />
              <span className="font-bold text-sm sm:text-base tracking-wide">Fast Delivery</span>
              <span className="text-xs sm:text-sm opacity-90 mt-1 font-light">Across London</span>
            </motion.div>
            <motion.div variants={fadeIn} className="flex flex-col items-center p-4 hover:bg-white/5 rounded-xl transition-colors">
              <MessageCircle className="h-8 sm:h-10 w-8 sm:w-10 mb-3 text-[#FFD100]" />
              <span className="font-bold text-sm sm:text-base tracking-wide">Fresh Daily</span>
              <span className="text-xs sm:text-sm opacity-90 mt-1 font-light">Made to Order</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 sm:py-32 bg-[#050505] overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-[#009B3A]/5 to-black -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid lg:grid-cols-2 gap-12 sm:gap-16 items-center"
          >
            {/* Bento Box Layout for Gallery/About Images */}
            <motion.div variants={fadeIn} className="grid grid-cols-2 gap-4 auto-rows-[200px] sm:auto-rows-[250px] relative">
              <div className="absolute inset-0 bg-[#009B3A]/10 blur-[100px] -z-10 rounded-full" />

              <div className="col-span-2 relative group overflow-hidden rounded-3xl border border-white/10">
                <img
                  src="/restaurant-interior.jpg"
                  alt="14 Parish Restaurant Interior"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="text-4xl sm:text-5xl font-bold font-serif text-[#FFD100] mb-1">14</div>
                  <div className="text-sm sm:text-base font-medium tracking-wider uppercase text-white">Parishes of Jamaica</div>
                </div>
              </div>

              <div className="relative group overflow-hidden rounded-3xl border border-white/10">
                <img src="/jerk-chicken.jpg" alt="Jerk Chicken" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-transparent transition-colors duration-500" />
              </div>

              <div className="relative group overflow-hidden rounded-3xl border border-[#009B3A]/20 bg-gradient-to-br from-[#009B3A]/20 to-black p-6 flex flex-col justify-end">
                <div className="w-12 h-12 rounded-full bg-[#009B3A]/20 flex items-center justify-center mb-4 backdrop-blur-md">
                  <ChefHat className="h-6 w-6 text-[#FFD100]" />
                </div>
                <h3 className="text-white font-bold text-lg">Authentic Recipes</h3>
                <p className="text-white/60 text-sm mt-1">Passed down generations</p>
              </div>
            </motion.div>

            <motion.div variants={fadeIn} className="pl-0 lg:pl-12">
              <Badge className="bg-[#FFD100]/10 text-[#FFD100] border border-[#FFD100]/20 mb-6 px-4 py-1.5 text-xs font-bold uppercase tracking-widest backdrop-blur-md">Our Story</Badge>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6 font-serif leading-tight">
                Authentic Jamaican <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#009B3A] to-[#00D44F]">From Our Kitchen</span>
              </h2>
              <div className="space-y-6 text-white/70 text-lg font-light">
                <p className="leading-relaxed">
                  Welcome to <strong className="text-white font-medium">14 Parish</strong>, where we bring the vibrant flavours of Jamaica to the heart of Brixton.
                  Our name pays homage to the 14 parishes of Jamaica, each with its own unique culinary traditions
                  that inspire our menu.
                </p>
                <p className="leading-relaxed">
                  From our famous mouth-watering Jerk Chicken to our slow-cooked Oxtail with Butter Beans,
                  every dish is prepared with authentic Jamaican spices and techniques passed down through generations.
                  We take pride in serving fresh, halal-certified Jamaican cuisine that captures the true spirit
                  of the Caribbean.
                </p>
              </div>

              <div className="flex flex-wrap gap-4 mt-10">
                <div className="flex items-center gap-3 bg-gray-50 border border-gray-100 px-6 py-3 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <span className="text-2xl">🇯🇲</span>
                  <span className="text-gray-900 font-bold text-sm sm:text-base">Authentic Recipes</span>
                </div>
                <div className="flex items-center gap-3 bg-gray-50 border border-gray-100 px-6 py-3 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <span className="text-2xl">📍</span>
                  <span className="text-gray-900 font-bold text-sm sm:text-base">Brixton Location</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 sm:py-32 bg-black relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FFD100]/5 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#009B3A]/5 rounded-full blur-[120px] -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-20">
            <Badge className="bg-[#009B3A]/10 text-[#00D44F] border border-[#009B3A]/20 mb-4 px-4 py-1.5 text-xs font-bold uppercase tracking-widest backdrop-blur-md">Our Menu</Badge>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-4 font-serif">
              Taste the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD100] to-[#FFEA70]">Caribbean</span>
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto font-light">
              From traditional breakfast to our signature mains, every dish is crafted with love and authentic Jamaican spices
            </p>
          </div>

          <Tabs defaultValue="mains" className="w-full">
            <TabsList className="flex flex-wrap justify-center mb-12 sm:mb-16 h-auto gap-2 sm:gap-4 bg-transparent p-0">
              {Object.entries(menuCategories).map(([key, category]) => (
                <TabsTrigger
                  key={key}
                  value={key}
                  className="px-6 py-3 text-sm font-bold uppercase tracking-wide bg-white/5 text-white/60 border border-white/10 rounded-full data-[state=active]:bg-[#009B3A] data-[state=active]:text-white data-[state=active]:border-[#00D44F] transition-all duration-300 hover:bg-white/10 backdrop-blur-md"
                >
                  {category.name}
                </TabsTrigger>
              ))}
            </TabsList>

            {Object.entries(menuCategories).map(([key, category]) => (
              <TabsContent key={key} value={key} className="mt-8">
                <p className="text-center text-white/50 mb-10 text-sm sm:text-base italic">{category.description}</p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
                  {category.items.map((item, index) => (
                    <Card key={index} className="overflow-hidden bg-white/5 border border-white/10 hover:border-[#009B3A]/50 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-20px_rgba(0,155,58,0.3)] group rounded-3xl">
                      <div className="relative h-48 sm:h-56 overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-1 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                        {item.popular && (
                          <Badge className="absolute top-4 right-4 bg-[#FFD100] text-black text-xs font-bold border-none shadow-lg shadow-black/50">
                            Popular
                          </Badge>
                        )}
                        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                          <h3 className="font-bold text-white text-lg sm:text-xl leading-tight text-shadow-sm">{item.name}</h3>
                          <span className="text-[#FFD100] font-black text-lg sm:text-xl drop-shadow-md">{item.price}</span>
                        </div>
                      </div>
                      <CardContent className="p-5 sm:p-6 bg-black/40">
                        <p className="text-white/60 text-xs sm:text-sm leading-relaxed">{item.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Order Online Section */}
      <section id="order" className="py-16 sm:py-24 bg-[#009B3A] relative overflow-hidden">
        {/* Decorative Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-10 sm:mb-16">
            <Badge className="bg-[#FFD100] text-black mb-3 sm:mb-4 text-xs sm:text-sm">Order Online</Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 sm:mb-4 font-serif">
              Get 14 Parish <span className="text-[#FFD100]">Delivered</span>
            </h2>
            <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto">
              Order from your favourite delivery platform and enjoy authentic Jamaican food at home
            </p>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="grid sm:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto"
          >
            {deliveryPartners.map((partner, index) => (
              <motion.a
                variants={fadeIn}
                key={index}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <Card className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl cursor-pointer overflow-hidden rounded-2xl h-full">
                  <CardContent className="p-8 sm:p-10 text-center flex flex-col items-center justify-center h-full group-hover:text-gray-900 text-white">
                    <div
                      className="w-20 sm:w-24 h-20 sm:h-24 rounded-2xl mx-auto mb-6 flex items-center justify-center p-4 bg-white shadow-inner transition-transform duration-500 group-hover:scale-110"
                    >
                      <img src={partner.iconUrl} alt={`${partner.name} logo`} className="w-full h-full object-contain" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold mb-3">{partner.name}</h3>
                    <div className="flex items-center justify-center gap-2 text-[#009B3A] font-medium bg-[#009B3A]/10 px-4 py-2 rounded-full group-hover:bg-[#009B3A] group-hover:text-white transition-colors">
                      <span>Order Now</span>
                      <ExternalLink className="h-4 w-4" />
                    </div>
                  </CardContent>
                </Card>
              </motion.a>
            ))}
          </motion.div>

          <div className="mt-10 sm:mt-16 text-center">
            <p className="text-white/60 text-xs sm:text-sm mb-3 sm:mb-4">Or call us directly</p>
            <a
              href="tel:+442072742742"
              className="inline-flex items-center gap-2 sm:gap-3 bg-white text-[#009B3A] px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-[#FFD100] hover:text-black transition-all"
            >
              <Phone className="h-4 sm:h-5 w-4 sm:w-5" />
              020 7274 2742
            </a>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 sm:py-24 bg-black overflow-hidden relative">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'url(/jerk-chicken.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', mixBlendMode: 'overlay' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col sm:flex-row justify-between items-end mb-10 sm:mb-16 gap-4">
            <div>
              <Badge className="bg-[#009B3A] text-white mb-3 sm:mb-4">Gallery</Badge>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white font-serif tracking-tight">
                Follow Our <span className="text-[#FFD100]">Flava</span>
              </h2>
            </div>
            <a
              href="https://www.instagram.com/14parishbrixton/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#FFD100] hover:text-white transition-colors border border-[#FFD100]/30 hover:border-white px-4 py-2 rounded-full backdrop-blur-sm"
            >
              <Instagram className="h-4 sm:h-5 w-4 sm:w-5" />
              <span className="font-medium text-sm sm:text-base">@14parishbrixton</span>
            </a>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4"
          >
            {[
              "/jerk-chicken.jpg",
              "/oxtail.jpg",
              "/curry-goat.jpg",
              "/ackee-saltfish.jpg"
            ].map((img, index) => (
              <motion.div variants={fadeIn} key={index} className="relative group aspect-square overflow-hidden rounded-xl border border-white/10">
                <img src={img} alt={`Gallery image ${index + 1}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-[#FFD100] p-3 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-100 shadow-xl">
                    <Instagram className="h-6 w-6 text-black" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-16">
            <Badge className="bg-[#FFD100] text-black mb-3 sm:mb-4">Reviews</Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 font-serif">
              What Our <span className="text-[#009B3A]">Customers</span> Say
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
            {[
              { name: "Sarah M.", rating: 5, text: "Best jerk chicken in London! The flavours are absolutely authentic. Reminds me of my trip to Jamaica.", location: "Brixton" },
              { name: "David K.", rating: 5, text: "The oxtail is incredible! So tender and full of flavour. Will definitely be ordering again.", location: "Clapham" },
              { name: "Aisha T.", rating: 5, text: "Finally found proper Jamaican food in South London. The curry goat is amazing and portions are generous!", location: "Streatham" },
            ].map((review, index) => (
              <Card key={index} className="p-4 sm:p-6 border-none shadow-lg bg-gray-50">
                <div className="flex gap-1 mb-3 sm:mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="h-3 sm:h-4 w-3 sm:w-4 text-[#FFD100]" fill="#FFD100" />
                  ))}
                </div>
                <p className="text-gray-600 mb-3 sm:mb-4 text-sm sm:text-base">"{review.text}"</p>
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-gray-900 text-sm sm:text-base">{review.name}</span>
                  <span className="text-gray-400 text-xs sm:text-sm">{review.location}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Location Section */}
      <section id="contact" className="py-16 sm:py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12">
            {/* Contact Info */}
            <div>
              <Badge className="bg-[#FFD100] text-black mb-3 sm:mb-4 text-xs sm:text-sm">Visit Us</Badge>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 sm:mb-8 font-serif">
                Find Us in <span className="text-[#FFD100]">Brixton</span>
              </h2>

              <div className="space-y-4 sm:space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 sm:w-12 h-10 sm:h-12 bg-[#009B3A] rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-4 sm:h-5 w-4 sm:w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1 text-sm sm:text-base">Address</h3>
                    <p className="text-gray-300 text-sm sm:text-base">424 Coldharbour Lane</p>
                    <p className="text-gray-300 text-sm sm:text-base">Brixton, London SW9 8LF</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 sm:w-12 h-10 sm:h-12 bg-[#009B3A] rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="h-4 sm:h-5 w-4 sm:w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1 text-sm sm:text-base">Phone</h3>
                    <a href="tel:+442072742742" className="text-[#FFD100] hover:underline text-sm sm:text-base">
                      020 7274 2742
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 sm:w-12 h-10 sm:h-12 bg-[#009B3A] rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="h-4 sm:h-5 w-4 sm:w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1 text-sm sm:text-base">Opening Hours</h3>
                    <div className="text-gray-300 space-y-0.5 sm:space-y-1 text-sm sm:text-base">
                      <p>Monday - Saturday: 8:00 AM - 11:00 PM</p>
                      <p className="text-[#FFD100]">Sunday: Closed</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 sm:w-12 h-10 sm:h-12 bg-[#FFD100] rounded-full flex items-center justify-center flex-shrink-0">
                    <Instagram className="h-4 sm:h-5 w-4 sm:w-5 text-black" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1 text-sm sm:text-base">Follow Us</h3>
                    <a
                      href="https://www.instagram.com/14parishbrixton/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#FFD100] hover:underline text-sm sm:text-base"
                    >
                      @14parishbrixton
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden h-64 sm:h-80 lg:h-full min-h-[300px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.4046940857!2d-0.1147!3d51.4653!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604e5e5b5e5e5%3A0x5e5e5e5e5e5e5e5e!2s424%20Coldharbour%20Ln%2C%20London%20SW9%208LF!5e0!3m2!1sen!2suk!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-10 sm:mb-12">
            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                <img src="/logo.png" alt="14 Parish" className="h-10 w-10 sm:h-12 sm:w-12 rounded-full object-cover" />
                <div>
                  <span className="text-xl sm:text-2xl font-bold font-serif">14 Parish</span>
                  <p className="text-[10px] sm:text-xs text-[#FFD100] -mt-1">Authentic Jamaican</p>
                </div>
              </div>
              <p className="text-gray-400 text-xs sm:text-sm">
                A modern taste of Jamaica from the Heart of Brixton. Serving authentic Jamaican cuisine with love.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold mb-3 sm:mb-4 text-[#FFD100] text-sm sm:text-base">Quick Links</h4>
              <ul className="space-y-1 sm:space-y-2 text-gray-400 text-xs sm:text-sm">
                <li><a href="#menu" className="hover:text-white transition-colors">Menu</a></li>
                <li><a href="#order" className="hover:text-white transition-colors">Order Online</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-bold mb-3 sm:mb-4 text-[#FFD100] text-sm sm:text-base">Contact</h4>
              <ul className="space-y-1 sm:space-y-2 text-gray-400 text-xs sm:text-sm">
                <li>424 Coldharbour Lane</li>
                <li>Brixton, London SW9 8LF</li>
                <li className="text-[#FFD100]">
                  <a href="tel:+442072742742">020 7274 2742</a>
                </li>
              </ul>
            </div>

            {/* Social */}
            <div>
              <h4 className="font-bold mb-3 sm:mb-4 text-[#FFD100] text-sm sm:text-base">Follow Us</h4>
              <a
                href="https://www.instagram.com/14parishbrixton/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white px-4 py-2 rounded-full text-xs sm:text-sm hover:opacity-90 transition-opacity mb-4"
              >
                <Instagram className="h-3 sm:h-4 w-3 sm:w-4" />
                @14parishbrixton
              </a>
            </div>

            {/* Newsletter */}
            <div className="sm:col-span-2 lg:col-span-1 border-t sm:border-t-0 border-white/10 pt-6 sm:pt-0">
              <h4 className="font-bold mb-3 sm:mb-4 text-[#FFD100] text-sm sm:text-base">Join the Family</h4>
              <p className="text-gray-400 text-xs sm:text-sm mb-4">
                Subscribe for exclusive offers and Jamaican culinary secrets.
              </p>
              <div className="flex flex-col gap-2">
                <input
                  type="email"
                  placeholder="Email address"
                  className="bg-white/5 border border-white/20 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#009B3A] transition-colors w-full"
                />
                <Button className="bg-[#009B3A] hover:bg-[#009B3A]/90 text-white rounded-xl py-2.5 font-bold shadow-lg shadow-[#009B3A]/20 transition-all hover:-translate-y-0.5 w-full">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-800 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-xs sm:text-sm text-center sm:text-left">
              © {new Date().getFullYear()} 14 Parish. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-[#FFD100] text-xs sm:text-sm">
              <span>🇯🇲</span>
              <span>Proudly Jamaican</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
