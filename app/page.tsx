"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import Services from "@/components/services"
import Biography from "@/components/biography"
import Concerts from "@/components/concerts"
import Gallery from "@/components/gallery"
import Testimonials from "@/components/testimonials"
import PinterestGallery from "@/components/pinterest-gallery"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

export default function Home() {
  const [language, setLanguage] = useState<"es" | "en">("es")

  return (
    <div className="min-h-screen bg-background">
      <Navigation language={language} onLanguageChange={setLanguage} />
      <Hero language={language} />
      <Services language={language} />
      <Biography language={language} />
      <Concerts language={language} />
      <Gallery language={language} />
      <Testimonials language={language} />
      <PinterestGallery language={language} />
      <Contact language={language} />
      <Footer language={language} />
    </div>
  )
}