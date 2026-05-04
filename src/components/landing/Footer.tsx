import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { FaInstagram, FaFacebookF } from "react-icons/fa";
import { SiThreads } from "react-icons/si";

export function Footer() {
  return (
    <footer id="contact" className="relative z-20 bg-[#5c51d6] text-white">
      <Container>
        <div className="flex flex-col gap-10 py-16 md:flex-row md:items-start md:gap-0">
          {/* Brand Column */}
          <div className="md:flex-1 md:pr-12">
            <Link href="/" className="inline-block transition-transform hover:scale-105">
              <Image
                src="/placeholders/logo.png"
                alt="Mobile Fixed Logo"
                width={400}
                height={120}
                className="h-32 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="mt-8 max-w-sm text-sm leading-relaxed text-white/90">
              Sit back and relax while we bring your phone back to life in
              front of you, letting you focus on what truly matters!
            </p>
          </div>

          {/* Vertical Line */}
          <div
            className="hidden shrink-0 self-stretch md:block md:w-px md:bg-white/20"
            aria-hidden
          />

          {/* Navigation Column */}
          <div className="md:flex-1 md:px-12">
            <div className="flex flex-col gap-3 text-base font-medium">
              <Link className="hover:text-white/80 transition-colors" href="/">
                Home
              </Link>
              <Link className="hover:text-white/80 transition-colors" href="/about">
                About us
              </Link>
              <Link className="hover:text-white/80 transition-colors" href="/contact">
                Contact Us
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-5">
              <a
                href="https://www.instagram.com/mobilefixed.in?igsh=MW5nNDlvNHhib21ycQ=="
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-white/80 transition-all hover:scale-110"
                aria-label="Instagram"
              >
                <FaInstagram className="h-7 w-7" />
              </a>
              <a
                href="https://www.facebook.com/share/1AvQYd4mKW/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-white/80 transition-all hover:scale-110"
                aria-label="Facebook"
              >
                <FaFacebookF className="h-7 w-7" />
              </a>
              <a
                href="https://www.threads.com/@mobilefixed.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-white/80 transition-all hover:scale-110"
                aria-label="Threads"
              >
                <SiThreads className="h-7 w-7" />
              </a>
            </div>
          </div>

          {/* Vertical Line */}
          <div
            className="hidden shrink-0 self-stretch md:block md:w-px md:bg-white/20"
            aria-hidden
          />

          {/* Address Column */}
          <div className="md:flex-1 md:pl-12">
            <div className="space-y-6 text-sm leading-relaxed text-white/90">
              <div>
                <div className="mb-2 text-base font-semibold text-white">Office Address</div>
                75/52, nearby Yadav property, U Block, DLF Phase 3, Sector 24, Gurugram, Haryana 122010
              </div>
              <div>
                <div className="mb-2 text-base font-semibold text-white">Phone Number</div>
                <a href="tel:08700727010" className="hover:text-white transition-colors">087007 27010</a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 py-8 text-[11px] uppercase tracking-widest text-white/40 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} Mobile Fixed. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span>Managed & Developed by</span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <a 
              href="https://saralone.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-white/70 hover:text-white font-bold transition-colors"
            >
              saralone.com
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}

