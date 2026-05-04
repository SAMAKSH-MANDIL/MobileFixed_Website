"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-white mt-15">
      {/* Mobile layout */}
      <div className="md:hidden bg-[#f3f4f8] px-4 pt-7">
        <div className="mx-auto max-w-sm text-center">
          <p className="text-[11px] text-slate-500 font-medium mb-2">
            Expert Technician • 1-Year Warranty • Waterproof Sealed
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-800 leading-[1.1] font-outfit">
            India&apos;s <span className="text-[#5c51d6]">Fastest</span>
            <br />
            <span className="text-[#5c51d6]">Doorstep</span> Phone
            <br />
            Repair Service
          </h1>
          <div className="mt-6 mb-5">
            <Link href="/book">
              <Button
                variant="primary"
                className="w-full px-6 py-3 text-base bg-[#5c51d6] hover:bg-[#5c51d6]/90 border-none shadow-xl"
              >
                Book a Repair
              </Button>
            </Link>
          </div>
        </div>
        <div className="relative mx-auto h-[220px] w-full max-w-sm overflow-hidden">
          <Image
            src="/placeholders/herosection.png"
            alt="Mobile Fixed technician helping customer"
            fill
            priority
            className="object-cover object-[60%_50%]"
          />
        </div>
      </div>

      {/* Tablet/Desktop layout */}
      <div className="relative hidden w-full md:block">
        <Image
          src="/placeholders/herosection.png"
          alt="Hero Background"
          width={1920}
          height={1080}
          priority
          className="w-full h-auto object-contain opacity-100"
        />

        <div className="absolute inset-0 pt-2 sm:pt-4 md:pt-6 lg:pt-10 px-4 sm:px-6 md:pl-10 lg:pl-20">
          <div className="max-w-[85%] sm:max-w-2xl lg:max-w-3xl space-y-4 sm:space-y-6 md:space-y-8 animate-in fade-in slide-in-from-left-8 duration-1000">
            <div className="space-y-4">
              <h1 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-slate-800 leading-[1.1] font-outfit">
                India&apos;s <span className="text-[#5c51d6]">Fastest</span>
                <br />
                <span className="text-[#5c51d6]">Doorstep</span> Phone <br />
                Repair Service
              </h1>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Link href="/book">
                <Button variant="primary" className="w-full sm:w-auto px-6 sm:px-10 py-3 sm:py-4 text-base sm:text-lg bg-[#5c51d6] hover:bg-[#5c51d6]/90 border-none shadow-xl">
                  Book a Repair
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
