"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Menu, X } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { name: "Tentang", href: "/tentang" },
    { name: "Lomba", href: "/lomba" },
    { name: "Timeline", href: "/timeline" },
    { name: "FAQ", href: "/faq" },
  ]

  const isActive = (href: string) => pathname === href

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-white/50 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <Image
              src="/placeholder.svg?height=40&width=40"
              alt="UISO 2026 Logo"
              width={40}
              height={40}
              className="w-8 sm:w-10 h-8 sm:h-10 object-contain"
            />
            <span className="bg-gradient-to-r from-purple-dark via-purple to-orange bg-clip-text text-transparent font-bold text-lg sm:text-2xl">
              UISO 2026
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`font-medium transition-colors relative group ${
                  isActive(item.href) ? "text-orange" : "text-gray-700 hover:text-orange"
                }`}
              >
                {item.name}
                <span
                  className={`absolute bottom-0 left-0 h-0.5 bg-orange transition-all duration-300 ${
                    isActive(item.href) ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                ></span>
              </Link>
            ))}
          </nav>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              variant="ghost"
              className="text-gray-700 hover:text-orange font-medium"
              asChild
            >
              <Link href="/login">Masuk</Link>
            </Button>
            <Button className="btn-primary">
              <Link href="/register">Daftar Sekarang</Link>
            </Button>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="h-10 w-10">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full sm:w-80">
                <SheetHeader>
                  <SheetTitle>Menu</SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-4 mt-8">
                  {navItems.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsMobileOpen(false)}
                      className={`font-medium py-2 transition-colors ${
                        isActive(item.href) ? "text-orange" : "text-gray-700 hover:text-orange"
                      }`}
                    >
                      {item.name}
                    </Link>
                  ))}
                  <div className="flex flex-col gap-3 mt-6 pt-6 border-t">
                    <Button variant="outline" className="w-full" asChild>
                      <Link href="/login">Masuk</Link>
                    </Button>
                    <Button className="btn-primary w-full" asChild>
                      <Link href="/register">Daftar Sekarang</Link>
                    </Button>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
