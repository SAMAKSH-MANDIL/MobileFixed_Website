"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Container } from "@/components/ui/Container";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main>
        <section className="relative py-12 md:py-24 bg-[#f8f7ff] overflow-hidden min-h-[calc(100vh-64px)] flex items-center">
          {/* Background Decorative Elements */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-[#eeecf9]/60 skew-x-12 translate-x-1/4 pointer-events-none" />
          
          <Container>
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10 md:gap-16 items-start">
              {/* Left Column: Heading */}
              <div className="space-y-5 md:space-y-6 md:pt-10 animate-in fade-in slide-in-from-left-8 duration-1000">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#eeecf9] border border-[#5c51d6]/10">
                  <span className="w-1 h-1 rounded-full bg-[#5c51d6]" />
                  <span className="text-[10px] font-bold text-[#5c51d6] uppercase tracking-[0.2em]">
                    Get in touch
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold font-outfit text-slate-900 leading-[1.1] tracking-tight">
                  We are <br />
                  here to <br />
                  <span className="text-[#5c51d6]">Help.</span>
                </h1>

                <p className="text-sm md:text-base text-slate-600 max-w-sm leading-relaxed font-outfit">
                  Fast responses. Clear communication. No run around. <br className="hidden md:block" />
                  Whatever you need, we have got you covered.
                </p>
              </div>

              {/* Right Column: Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-in fade-in slide-in-from-right-8 duration-1000">
                {/* Support Card */}
                <div className="bg-white rounded-[20px] p-6 md:p-8 shadow-xl shadow-[#5c51d6]/5 flex flex-col h-full border border-slate-100 transition-all duration-500 hover:shadow-2xl">
                  <div className="w-12 h-12 rounded-xl bg-[#f5f4ff] flex items-center justify-center mb-8">
                    <svg className="w-6 h-6 text-[#5c51d6]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-6">Call Us</p>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 font-outfit">Customer Support</h3>
                  <div className="space-y-0.5 mb-5">
                    <p className="text-[#5c51d6] font-semibold text-[13px]">mobilefixed.com@gmail.com</p>
                    <p className="text-[#5c51d6] font-semibold text-[13px]">087007 27010</p>
                  </div>
                  <p className="text-[12px] text-slate-500 leading-relaxed mb-8 flex-grow">
                    Call us or write to us for bookings, service queries, and support. Our team will contact you quickly.
                  </p>
                  <a href="tel:08700727010" className="pt-5 border-t border-slate-50 flex items-center justify-between hover:opacity-70 transition-opacity">
                    <span className="text-[#5c51d6] font-bold text-[13px]">Call Now</span>
                    <svg className="w-4 h-4 text-[#5c51d6]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7V17" />
                    </svg>
                  </a>
                </div>

                {/* Partnerships Card */}
                <div className="bg-white rounded-[20px] p-6 md:p-8 shadow-xl shadow-[#5c51d6]/5 flex flex-col h-full border border-slate-100 transition-all duration-500 hover:shadow-2xl">
                  <div className="w-12 h-12 rounded-xl bg-[#f5f4ff] flex items-center justify-center mb-8">
                    <svg className="w-6 h-6 text-[#5c51d6]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-6">Collaborate</p>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 font-outfit">Business and Partnerships</h3>
                  <div className="space-y-0.5 mb-5">
                    <p className="text-[#5c51d6] font-semibold text-[13px]">mobilefixed.com@gmail.com</p>
                  </div>
                  <p className="text-[12px] text-slate-500 leading-relaxed mb-8 flex-grow">
                    Bulk repairs, corporate tie-ups, collaborations
                  </p>
                  <a href="mailto:mobilefixed.com@gmail.com" className="pt-5 border-t border-slate-50 flex items-center justify-between hover:opacity-70 transition-opacity">
                    <span className="text-[#5c51d6] font-bold text-[13px]">Email Now</span>
                    <svg className="w-4 h-4 text-[#5c51d6]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7V17" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom Banner */}
            <div className="mt-12 bg-white rounded-[16px] p-5 md:p-6 shadow-lg shadow-[#5c51d6]/5 border border-slate-50 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
              <div className="flex items-center gap-4">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)] animate-pulse" />
                <div>
                  <h4 className="text-base font-bold text-slate-900 font-outfit">We're Open</h4>
                  <p className="text-[11px] text-slate-400 font-medium">Monday – Sunday (Everyday)</p>
                </div>
              </div>
              <div className="w-full sm:w-auto text-center px-5 py-2 rounded-xl bg-[#1e1b4b] text-white font-bold text-[13px] font-outfit shadow-md shadow-[#1e1b4b]/20">
                09:00 AM – 09:00 PM
              </div>
            </div>
          </Container>
        </section>

        {/* Section: CTA Banner (Same to Same as image) */}
        <section className="pb-24 bg-[#f8f7ff]">
          <Container>
            <div className="relative bg-white border border-slate-100/80 rounded-[24px] md:rounded-[32px] p-6 sm:p-8 md:p-16 overflow-hidden shadow-2xl shadow-slate-200/50 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
              {/* Halftone Triangle Pattern Background */}
              <div className="absolute inset-0 pointer-events-none opacity-[0.04] select-none">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="contact-triangle-pattern" width="24" height="24" patternUnits="userSpaceOnUse">
                      <path d="M12 6 L18 18 L6 18 Z" fill="#5c51d6" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#contact-triangle-pattern)" />
                </svg>
              </div>

              <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">
                <div className="space-y-6 text-center lg:text-left">
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-outfit text-slate-900 leading-[1.1] tracking-tight">
                    Get technician at your <br />
                    <span className="text-[#5c51d6]">doorstep</span> in minutes
                  </h2>
                  <p className="text-slate-400 font-outfit text-base md:text-lg leading-relaxed">
                    Book your repairs directly through our website. <br className="hidden md:block" />
                    No back and forth, no waiting.
                  </p>
                </div>

                <div className="shrink-0 w-full sm:w-auto">
                  <Link href="/book">
                    <button className="group w-full sm:w-auto bg-[#1e1b4b] text-white px-8 sm:px-10 py-4 sm:py-5 rounded-2xl text-base sm:text-lg font-bold font-outfit shadow-xl shadow-[#1e1b4b]/30 hover:bg-slate-900 transition-all duration-300 flex items-center justify-center gap-3">
                      Book Now
                      <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7V17" />
                      </svg>
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
}
