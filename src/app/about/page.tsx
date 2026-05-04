"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Container } from "@/components/ui/Container";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main>
        {/* Section 1: Hero (Matching the provided reference image) */}
        <section className="relative pt-28 sm:pt-20 pb-20 sm:pb-32 bg-[#eeecf9] overflow-hidden">
          <Container>
            <div className="max-w-4xl space-y-6 sm:space-y-8 animate-in fade-in slide-in-from-left-8 duration-1000 pl-1 sm:pl-4 md:pl-8 relative z-10">
              <div className="space-y-4">
                <p className="text-sm font-bold tracking-widest text-[#5c51d6] uppercase">
                  About Mobile Fixed
                </p>
                <h1 className="text-4xl sm:text-5xl md:text-7xl font-medium font-outfit text-slate-900 leading-[1.1]">
                  We're fixing <br />
                  how phone repair <br />
                  <span className="text-[#5c51d6]">feels.</span>
                </h1>
              </div>

              <p className="text-base sm:text-lg md:text-xl text-slate-500 max-w-2xl leading-relaxed font-outfit">
                World-class smartphone repairs at your doorstep — completed in minutes,
                done right in front of you. No service centre visits. No leaving your phone behind.
              </p>
            </div>
          </Container>

          {/* Manual SVG Halftone Pattern for maximum control and "Same to Same" look */}
          <div className="absolute bottom-0 right-0 w-full h-full pointer-events-none overflow-hidden select-none">
            <svg
              width="600"
              height="600"
              viewBox="0 0 600 600"
              className="absolute bottom-0 right-0 transform translate-x-1/4 translate-y-1/4 md:translate-x-0 md:translate-y-0"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Generating a grid of triangles with varying sizes */}
              {[...Array(15)].map((_, i) => (
                [...Array(15)].map((_, j) => {
                  // Calculate size based on distance from bottom-right (large to small)
                  const distance = Math.sqrt(Math.pow(14 - i, 2) + Math.pow(14 - j, 2));
                  const size = Math.max(0, 12 - distance * 0.8);
                  if (size <= 0) return null;

                  const x = 580 - (14 - i) * 35;
                  const y = 580 - (14 - j) * 35;

                  return (
                    <polygon
                      key={`${i}-${j}`}
                      points={`${x},${y} ${x + size},${y} ${x + size / 2},${y + size}`}
                      fill="#5c51d6"
                      fillOpacity={Math.max(0.05, 0.3 - distance * 0.02)}
                      transform={`rotate(310, ${x + size / 2}, ${y + size / 2})`}
                    />
                  );
                })
              ))}
            </svg>
          </div>
        </section>

        {/* Section 2: Our Story (Matching reference image) */}
        <section className="py-16 sm:py-24 bg-white overflow-hidden">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-10 sm:gap-16 items-start">
              {/* Left: Image */}
              <div className="relative animate-in fade-in slide-in-from-left-8 duration-1000">
                <p className="text-sm font-bold tracking-widest text-slate-900 uppercase mb-8 lg:hidden">
                  Our Story
                </p>
                <div className="relative aspect-[4/3] rounded-[32px] overflow-hidden shadow-2xl border border-slate-100">
                  <Image
                    src="/placeholders/store.png"
                    alt="Mobile Fixed Store"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Right: Content */}
              <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-1000">
                <p className="hidden lg:block text-sm font-bold tracking-widest text-slate-600 uppercase">
                  Our Story
                </p>

                <div className="space-y-6 text-slate-700 leading-relaxed font-outfit text-[1.05rem]">
                  <p>
                    Phone repair today feels like a black box. You hand over your device. You
                    wait for days. You're charged heavily for parts you don't fully understand —
                    with no clarity on what actually happened.
                  </p>

                  <p>
                    Two friends went through this frustration themselves and decided it was
                    enough. Phones aren't just gadgets — they carry our work, payments,
                    conversations, and memories. When something breaks, <span className="font-bold text-slate-900">life shouldn't come to a halt.</span>
                  </p>

                  {/* Blockquote Style */}
                  <div className="bg-[#eeecf9] border-l-4 border-[#5c51d6] p-6 italic rounded-r-xl">
                    <p className="text-slate-800">
                      "Protecting your device also means protecting everything inside it."
                    </p>
                  </div>

                  <p>
                    <span className="font-bold text-slate-900">Mobile Fixed</span> was built to change what repair feels like. We're pushing the
                    boundaries — because your phone powers your life, and we make sure it
                    keeps moving.
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Section 4: What we Stand for (Matching Reference Image) */}
        <section className="py-12 sm:py-16 bg-white overflow-hidden">
          <Container>
            <div className="mb-10 animate-in fade-in slide-in-from-left-8 duration-1000">
              <h2 className="text-3xl md:text-5xl font-medium font-outfit text-slate-900 leading-[1.2]">
                What we <br />
                <span className="text-[#5c51d6] italic font-semibold">Stand for</span>
              </h2>
            </div>

            <div className="rounded-[24px] border border-[#e0ddf9] bg-[#fdfdff] overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
              <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#e0ddf9]">
                {/* 01 */}
                <div className="p-4 md:p-5 space-y-4 hover:bg-[#f5f4ff] transition-colors duration-300">
                  <span className="block text-4xl md:text-5xl font-bold text-[#5c51d6] opacity-90">01</span>
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-slate-900 leading-tight">Done right in front of you</h3>
                    <p className="text-[13px] text-slate-600 leading-relaxed">
                      Every repair happens where you can see it. No backrooms, no guesswork — full visibility from start to finish.
                    </p>
                  </div>
                </div>

                {/* 02 */}
                <div className="p-4 md:p-5 space-y-4 hover:bg-[#f5f4ff] transition-colors duration-300">
                  <span className="block text-4xl md:text-5xl font-bold text-[#5c51d6] opacity-90">02</span>
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-slate-900 leading-tight">Completed in Minutes</h3>
                    <p className="text-[13px] text-slate-600 leading-relaxed">
                      We come to you. Technician arrives in 60 minutes, repair is done in minutes. Your day doesn't stop.
                    </p>
                  </div>
                </div>

                {/* 03 */}
                <div className="p-4 md:p-5 space-y-4 hover:bg-[#f5f4ff] transition-colors duration-300">
                  <span className="block text-4xl md:text-5xl font-bold text-[#5c51d6] opacity-90">03</span>
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-slate-900 leading-tight">Zero Compromises</h3>
                    <p className="text-[13px] text-slate-600 leading-relaxed">
                      OEM-grade parts. Certified technicians. Full diagnostics before and after. 12-month warranty on every repair.
                    </p>
                  </div>
                </div>

                {/* 04 */}
                <div className="p-4 md:p-5 space-y-4 hover:bg-[#f5f4ff] transition-colors duration-300">
                  <span className="block text-4xl md:text-5xl font-bold text-[#5c51d6] opacity-90">04</span>
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-slate-900 leading-tight">Full Transparency</h3>
                    <p className="text-[13px] text-slate-600 leading-relaxed">
                      You know what's being fixed, what part is being used, and exactly what you're paying for. No black boxes here.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Section 5: Our Workshop (Matching Reference Image) */}
        <section className="py-12 sm:py-16 bg-white overflow-hidden">
          <Container>
            <div className="bg-[#f7f8fa] rounded-[32px] p-4 md:p-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
              <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 md:gap-16 items-center">
                <div className="relative aspect-[16/10] lg:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-slate-100">
                  <Image
                    src="/placeholders/workshop.png"
                    alt="Our Workshop"
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="space-y-6 py-4 md:py-8">
                  <p className="text-sm font-bold tracking-widest text-[#5c51d6] uppercase">
                    Our Workshop
                  </p>

                  <div className="space-y-2">
                    <h2 className="text-3xl sm:text-4xl md:text-6xl font-medium font-outfit text-[#1e1b4b] leading-tight tracking-tight">
                      World-class tools.<br />
                      <span className="text-[#5c51d6] italic font-semibold">Genuine parts.</span>
                    </h2>
                  </div>

                  <p className="text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed max-w-xl font-outfit">
                    Every repair uses professional-grade equipment and authentic components,
                    so your phone comes back exactly as it should be.
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Section 6: Founder (Updated from Meet The Team) */}
        <section className="py-16 sm:py-24 bg-white overflow-hidden">
          <Container>
            <div className="space-y-4 mb-16 animate-in fade-in slide-in-from-left-8 duration-1000 text-center md:text-left">
              <h2 className="text-4xl md:text-5xl font-bold font-outfit text-slate-900 leading-tight">
                Our <span className="text-[#5c51d6]">Founder</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
              {/* Left: Founder Image */}
              <div className="relative group">
                <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]">
                  <Image
                    src="/placeholders/founder.png"
                    alt="Soaib - Founder of Mobile Fixed"
                    fill
                    className="object-cover object-top"
                    priority
                  />
                </div>
                {/* Decorative element */}
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#5c51d6]/10 rounded-full blur-3xl -z-10" />
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-[#5c51d6]/5 rounded-full blur-3xl -z-10" />
              </div>

              {/* Right: Founder Info */}
              <div className="space-y-8">
                <div className="space-y-2">
                  <h3 className="text-3xl md:text-4xl font-bold text-slate-900 font-outfit">Soaib</h3>
                  <p className="text-sm font-bold text-[#5c51d6] uppercase tracking-[0.2em]">Founder & CEO</p>
                </div>

                <div className="space-y-6 text-lg text-slate-600 leading-relaxed font-outfit italic">
                  <p>
                    "Mobile Fixed was born out of a simple vision: to bring honesty, speed, and 
                    unmatched convenience to the world of smartphone repairs. We don't just fix 
                    screens; we restore your connection to the world."
                  </p>
                  <p className="not-italic text-base text-slate-500">
                    With a focus on customer-first service and technical excellence, Soaib 
                    has led Mobile Fixed to become a trusted name in doorstep phone repair, 
                    ensuring that quality service is always just a booking away.
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Section 7: CTA (Matching Reference Image) */}
        <section className="py-16 sm:py-24 bg-white overflow-hidden">
          <Container>
            <div className="bg-[#eeecf9] rounded-[24px] md:rounded-[48px] p-6 sm:p-10 md:p-16 text-center space-y-6 sm:space-y-8 animate-in fade-in zoom-in duration-1000">
              <div className="space-y-2">
                <h2 className="text-2xl md:text-4xl lg:text-5xl font-medium font-outfit text-slate-900 leading-tight tracking-tight">
                  Your phone powers your life.<br />
                  We keep it <span className="text-[#5c51d6] font-bold">moving.</span>
                </h2>
              </div>

              <div className="flex justify-center pt-2 sm:pt-4">
                <Link href="/book" className="group w-full sm:w-auto">
                  <button className="w-full sm:w-auto bg-[#5c51d6] text-white px-8 md:px-10 py-4 md:py-5 rounded-2xl text-base md:text-xl font-bold font-outfit shadow-xl shadow-[#5c51d6]/20 hover:bg-[#4a40c0] transition-all duration-300 flex items-center justify-center gap-3">
                    Book a Repair
                    <svg className="w-5 h-5 md:w-6 md:h-6 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7V17" />
                    </svg>
                  </button>
                </Link>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
}
