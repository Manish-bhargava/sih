"use client"

import { Routes, Route } from "react-router-dom"
import "../index.css"
import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import FeaturesSection from "@/components/features-section"
import SafetyScoreSection from "@/components/safety-score-section"
import UpcomingFeatures from "@/components/upcoming-features"
import CTASection from "@/components/cta-section"
import Footer from "@/components/footer"

export default function HomePage() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="min-h-screen bg-background">
            <Header />
            <main>
              <HeroSection />
              <FeaturesSection />
              <SafetyScoreSection />
              <UpcomingFeatures />
              <CTASection />
            </main>
            <Footer />
          </div>
        }
      />
    </Routes>
  )
}