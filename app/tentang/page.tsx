import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import HeroTentang from "@/components/tentang/hero-tentang"
import CountdownTentang from "@/components/tentang/countdown-tentang"
import AboutTentang from "@/components/tentang/about-tentang"
import VisionMission from "@/components/tentang/vision-mission"
import CompetitionsOverview from "@/components/tentang/competitions-overview"
import TotalPrize from "@/components/tentang/total-prize"
import TestimonialCarousel from "@/components/tentang/testimonial-carousel"

export default function TentangPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <HeroTentang />
        <CountdownTentang />
        <AboutTentang />
        <VisionMission />
        <CompetitionsOverview />
        <TotalPrize />
        <TestimonialCarousel />
      </main>

      <Footer />
    </div>
  )
}
