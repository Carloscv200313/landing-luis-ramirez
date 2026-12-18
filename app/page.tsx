"use client"

import { useEffect, useState } from "react"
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

type Language = "es" | "en"

const LANGUAGE_STORAGE_KEY = "lr-language"

function isLanguage(value: string | null): value is Language {
  return value === "es" || value === "en"
}

export default function Home() {
  const [language, setLanguage] = useState<Language>("es")

  // Initial language: ?lang=en|es in the URL wins, then the visitor's last choice.
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("lang")
    if (isLanguage(fromUrl)) {
      setLanguage(fromUrl)
      return
    }
    try {
      const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY)
      if (isLanguage(saved)) setLanguage(saved)
    } catch {
      // Storage can be blocked (private mode); keep the default.
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const handleLanguageChange = (next: Language) => {
    setLanguage(next)
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next)
    } catch {
      // Ignore storage errors; the switch still works for this visit.
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation language={language} onLanguageChange={handleLanguageChange} />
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