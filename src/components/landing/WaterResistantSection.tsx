import { Container } from "@/components/ui/Container";
import Image from "next/image";

export function WaterResistantSection() {
  return (
    <section className="relative py-10 sm:py-14 overflow-hidden">
      {/* Background Image (rain.png) */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/placeholders/rain.png" 
          alt="Rain Background" 
          fill 
          className="object-cover"
          priority
        />
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          <div className="max-w-2xl">
            <p className="text-lg sm:text-2xl font-semibold text-brand/80 mb-2 tracking-tight">
              India's First True
            </p>
            <h2 className="text-4xl sm:text-7xl font-black text-brand mb-4 sm:mb-6 leading-[0.95] tracking-tighter uppercase">
              Water <br />
              Resistant
            </h2>
            <p className="text-xl sm:text-3xl font-semibold text-brand/80 tracking-tight">
              Phone Repair.
            </p>
          </div>

          <div className="flex gap-3 sm:gap-4 h-[280px] sm:h-[450px]">
            <div className="flex flex-col gap-4 w-[45%]">
              <div className="flex-1 rounded-3xl bg-white/20 backdrop-blur-md border border-white/30 overflow-hidden relative shadow-2xl group">
                <Image 
                  src="/placeholders/watersection1.png" 
                  alt="Water resistant process" 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="flex-1 rounded-3xl bg-white/20 backdrop-blur-md border border-white/30 overflow-hidden relative shadow-2xl group">
                <Image 
                  src="/placeholders/watersection2.png" 
                  alt="Quality check" 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            </div>
            <div className="flex-1 rounded-3xl bg-white/20 backdrop-blur-md border border-white/30 overflow-hidden relative shadow-2xl group">
              <Image 
                src="/placeholders/watersection3.png" 
                alt="Professional repair" 
                fill 
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
