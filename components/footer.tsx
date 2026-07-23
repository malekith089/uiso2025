import { SiTiktok, SiInstagram, SiLinkedin, SiX } from "react-icons/si"
import { Phone, MapPin } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-purple-dark to-purple-dark/95 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12">
          {/* Logo and Description */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <Image
                src="/placeholder.svg?height=48&width=48"
                alt="UISO 2026 Logo"
                width={48}
                height={48}
                className="w-12 h-12 object-contain"
              />
              <span className="bg-gradient-to-r from-yellow to-orange bg-clip-text text-transparent font-bold text-2xl">
                UISO
              </span>
            </div>
            <p className="text-beige mb-6 leading-relaxed text-sm">
              UI Science Olympiad adalah kompetisi sains tingkat nasional yang diselenggarakan oleh
              Universitas Indonesia untuk mengembangkan minat dan bakat siswa.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/uiso2026"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-orange/20 hover:bg-orange/40 rounded-full flex items-center justify-center transition-all duration-300"
              >
                <SiInstagram className="w-5 h-5 text-orange" />
              </a>
              <a
                href="https://tiktok.com/@uiso2026"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-orange/20 hover:bg-orange/40 rounded-full flex items-center justify-center transition-all duration-300"
              >
                <SiTiktok className="w-5 h-5 text-orange" />
              </a>
              <a
                href="https://linkedin.com/company/uiso2026"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-orange/20 hover:bg-orange/40 rounded-full flex items-center justify-center transition-all duration-300"
              >
                <SiLinkedin className="w-5 h-5 text-orange" />
              </a>
              <a
                href="https://x.com/uiso2026"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-orange/20 hover:bg-orange/40 rounded-full flex items-center justify-center transition-all duration-300"
              >
                <SiX className="w-5 h-5 text-orange" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-yellow">Navigasi</h3>
            <ul className="space-y-3">
              {[
                { name: "Tentang", href: "/tentang" },
                { name: "Lomba", href: "/lomba" },
                { name: "Timeline", href: "/timeline" },
                { name: "FAQ", href: "/faq" },
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-beige hover:text-white transition-colors text-sm">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-yellow">Kontak</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-orange flex-shrink-0 mt-0.5" />
                <span className="text-beige text-sm">Universitas Indonesia, Depok</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-orange" />
                <span className="text-beige text-sm">+62 (TBD)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-12 pt-8 text-center">
          <p className="text-beige text-sm">© 2026 UI Science Olympiad. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
