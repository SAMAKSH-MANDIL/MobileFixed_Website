"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header className="absolute top-0 left-0 right-0 z-50">
      <div className="bg-white shadow-sm">
        <Container>
          <div className="flex h-18 items-center justify-between relative gap-2">
            {/* Left: Logo */}
            <div className="flex-1 flex justify-start items-center h-full">
              <Link href="/" className="relative z-10" onClick={() => setIsOpen(false)}>
                <Image
                  src="/placeholders/logo.png"
                  alt="Mobile Fixed Logo"
                  width={350}
                  height={150}
                  className="h-14 sm:h-18 md:h-22 w-auto object-contain transition-transform hover:scale-105 mix-blend-screen"
                  priority
                />
              </Link>
            </div>

            {/* Center: Navigation Links (Desktop) */}
            <nav className="hidden md:flex items-center justify-center gap-8 text-sm font-semibold text-slate-700 flex-1">
              <Link className="hover:text-[#5c51d6] transition-colors" href="/about">
                About Us
              </Link>
              <Link className="hover:text-[#5c51d6] transition-colors" href="/contact">
                Contact Us
              </Link>
            </nav>

            {/* Right: Action Buttons */}
            <div className="flex-1 flex justify-end items-center gap-3">
              <div className="hidden md:flex items-center gap-3">
                <Link href="/book">
                  <Button variant="primary" className="bg-[#5c51d6] hover:bg-[#4a40c0] hover:scale-105 transition-all shadow-[0_8px_25px_-5px_rgba(92,81,214,0.4)] font-bold border-none px-6 text-white uppercase tracking-wider">
                    Book Now
                  </Button>
                </Link>
                <a
                  href="https://wa.me/918700727010"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="primary" className="gap-2 bg-emerald-500 hover:bg-emerald-600 hover:scale-105 transition-all text-white font-bold shadow-[0_8px_25px_-5px_rgba(16,185,129,0.4)] border-none px-6 uppercase tracking-wider">
                    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-white" xmlns="http://www.w3.org/2000/svg">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .018 5.393 0 12.029a11.794 11.794 0 001.591 5.919L0 24l6.112-1.604a11.82 11.82 0 005.932 1.597h.005c6.634 0 12.032-5.39 12.035-12.027a11.799 11.799 0 00-3.417-8.468z" />
                    </svg>
                    WhatsApp
                  </Button>
                </a>
              </div>

              {/* Mobile Actions */}
              <div className="flex items-center gap-2 md:hidden">
                {/* Hamburger Button */}
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                  aria-label="Toggle menu"
                >
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    {isOpen ? (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    ) : (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 6h16M4 12h16M4 18h16"
                      />
                    )}
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Menu Overlay */}
          {isOpen && (
            <div className="md:hidden border-t border-slate-100 py-4 pb-6 px-2 animate-in slide-in-from-top duration-300">
              <nav className="flex flex-col gap-4">
                <Link
                  href="/about"
                  className="px-4 py-2 text-base font-semibold text-slate-700 hover:bg-slate-50 rounded-lg transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  About Us
                </Link>
                <Link
                  href="/contact"
                  className="px-4 py-2 text-base font-semibold text-slate-700 hover:bg-slate-50 rounded-lg transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Contact Us
                </Link>
                <div className="pt-2 px-4 space-y-3">
                  <Link href="/book" onClick={() => setIsOpen(false)} className="block">
                    <Button variant="primary" className="w-full bg-[#5c51d6] py-5 text-xl font-bold shadow-[0_10px_30px_-5px_rgba(92,81,214,0.5)] uppercase tracking-widest border-none">
                      Book Now
                    </Button>
                  </Link>
                  <a
                    href="https://wa.me/918700727010"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                    onClick={() => setIsOpen(false)}
                  >
                    <Button variant="primary" className="w-full gap-4 justify-center bg-emerald-500 text-white py-5 text-xl font-bold shadow-[0_10px_30px_-5px_rgba(16,185,129,0.5)] uppercase tracking-widest border-none">
                      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-white" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .018 5.393 0 12.029a11.794 11.794 0 001.591 5.919L0 24l6.112-1.604a11.82 11.82 0 005.932 1.597h.005c6.634 0 12.032-5.39 12.035-12.027a11.799 11.799 0 00-3.417-8.468z" />
                      </svg>
                      WhatsApp
                    </Button>
                  </a>
                </div>
              </nav>
            </div>
          )}
        </Container>
      </div>
    </header>
  );
}
