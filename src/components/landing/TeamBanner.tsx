import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

export function TeamBanner() {
  return (
    <section className="relative pt-8 sm:pt-16 pb-0 overflow-hidden bg-white min-h-[450px] lg:min-h-[580px] -mt-8 sm:-mt-24 z-0">
      {/* Background Image (background.png) */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/placeholders/background.png" 
          alt="Team background" 
          fill 
          className="object-cover"
          priority
        />
        {/* Subtle overlay to improve text readability on mobile */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/40 to-transparent lg:hidden" />
      </div>

      {/* Content Container */}
      <Container className="relative z-20">
        <div className="flex flex-col lg:flex-row items-center lg:items-center min-h-[400px] lg:min-h-[500px]">
          {/* Left Side: Content */}
          <div className="w-full lg:w-1/2 relative z-10 py-12 lg:py-24 flex flex-col justify-center">
            <h2 className="text-4xl sm:text-6xl font-black text-slate-900 mb-4 sm:mb-6 leading-[1.1] tracking-tighter">
              Built to <span className="text-brand">deliver.</span> <br />
              Ready every day.
            </h2>
            <p className="text-lg sm:text-xl font-semibold mb-6 sm:mb-8 text-slate-700 max-w-lg">
              Experts who know your phone inside out.
            </p>
            <div className="flex">
              <Link href="/book" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto bg-brand text-white px-8 sm:px-12 py-3.5 sm:py-4.5 rounded-2xl font-black text-base sm:text-lg shadow-2xl shadow-brand/30 hover:scale-105 active:scale-95 transition-all duration-300 uppercase tracking-tight">
                  Book now
                </button>
              </Link>
            </div>
          </div>

          {/* Mobile Spacer: Ensures space for the absolute image below content on small screens */}
          <div className="w-full lg:hidden h-[280px] sm:h-[380px]" />
        </div>
      </Container>

      {/* Team Image: Absolutely positioned at the bottom of the section */}
      <div className="absolute bottom-0 right-0 w-full lg:w-[58%] h-[300px] sm:h-[400px] lg:h-[90%] z-10 pointer-events-none">
        <div className="relative w-full h-full max-w-6xl mx-auto px-4 sm:px-6">
          <div className="absolute right-0 bottom-0 w-full h-full lg:w-full">
            <Image 
              src="/placeholders/delaviry.png" 
              alt="Mobilefixed Expert Team" 
              fill 
              className="object-contain object-bottom lg:object-right-bottom"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
