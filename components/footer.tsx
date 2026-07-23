import { SiTiktok, SiInstagram, SiLinkedin, SiX } from "react-icons/si";
import { Mail, Phone, MapPin } from "lucide-react"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-secondary text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-fire rounded-lg flex items-center justify-center">
                <span className="text-white font-bold font-logo text-sm">U</span>
              </div>
              <span className="font-heading text-lg font-bold">UISO 2026</span>
            </div>
            <p className="text-blue-100 text-sm leading-relaxed">
              Unleash Your Science Potential. UI Science Olympiad adalah kompetisi sains tingkat nasional yang diselenggarakan oleh Universitas Indonesia.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-4">Navigasi</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/tentang" className="text-blue-100 hover:text-white transition-colors">
                  Tentang
                </a>
              </li>
              <li>
                <a href="/lomba" className="text-blue-100 hover:text-white transition-colors">
                  Lomba
                </a>
              </li>
              <li>
                <a href="/rangkaian-acara" className="text-blue-100 hover:text-white transition-colors">
                  Rangkaian Acara
                </a>
              </li>
              <li>
                <a href="/faq" className="text-blue-100 hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="font-bold mb-4">Ikuti Kami</h3>
            <div className="flex gap-3">
              <a
                href="https://instagram.com/uiso"
                className="w-10 h-10 bg-fire rounded-full flex items-center justify-center hover:bg-fire-dark transition-colors"
              >
                <SiInstagram className="w-5 h-5" />
              </a>
              <a
                href="https://tiktok.com/@uiso"
                className="w-10 h-10 bg-fire rounded-full flex items-center justify-center hover:bg-fire-dark transition-colors"
              >
                <SiTiktok className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com/company/uiso"
                className="w-10 h-10 bg-fire rounded-full flex items-center justify-center hover:bg-fire-dark transition-colors"
              >
                <SiLinkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold mb-4">Kontak</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span className="text-blue-100">Universitas Indonesia, Depok</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span className="text-blue-100">info@uiso.org</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-blue-400/20 mt-8 pt-6 text-center text-sm text-blue-100">
          <p>© 2026 UI Science Olympiad. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
