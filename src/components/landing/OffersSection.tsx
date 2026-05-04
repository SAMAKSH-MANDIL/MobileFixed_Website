import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

export function OffersSection() {
  return (
    <section className="py-10 sm:py-14">
      <Container>
        <div className="grid gap-6 md:grid-cols-3">
          {/* Left Banner: Yellow */}
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl shadow-xl shadow-brand/5 border border-slate-100 transition-transform duration-300 hover:scale-[1.02] group">
            <div className="absolute inset-0 flex">
              <div className="w-[60%] relative">
                <Image 
                  src="/placeholders/homeservise.png" 
                  alt="Home Service" 
                  fill 
                  className="object-cover"
                />
              </div>
              <div className="w-[40%] bg-[#FFCC00] flex flex-col items-center justify-center p-4 text-center">
                <h3 className="text-[13px] sm:text-[16px] font-black text-slate-900 leading-tight mb-4">
                  Get Doorstep <br /> iPhone repairs in <br /> 
                  <span className="text-slate-900">60 Minutes</span>
                </h3>
                <Link href="/book">
                  <button className="bg-white px-6 py-2.5 rounded-xl text-[11px] font-black text-slate-900 shadow-md hover:bg-slate-50 transition-colors uppercase tracking-tight">
                    Book Now
                  </button>
                </Link>
              </div>
            </div>
          </div>

          {/* Middle Banner: Image Only */}
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl shadow-xl shadow-brand/5 border border-slate-100 transition-transform duration-300 hover:scale-[1.02]">
            <Image 
              src="/placeholders/99offer.png" 
              alt="Screen Guard Offer" 
              fill 
              className="object-cover"
            />
          </div>

          {/* Right Banner: Brown */}
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl shadow-xl shadow-brand/5 border border-slate-100 transition-transform duration-300 hover:scale-[1.02] group">
            <div className="absolute inset-0 flex">
              <div className="w-[40%] bg-[#A88771] flex flex-col items-center justify-center p-4 text-center">
                <h3 className="text-[13px] sm:text-[16px] font-black text-white leading-tight mb-4">
                  Get Doorstep <br /> iPhone repairs in <br /> 
                  <span className="text-white">60 Minutes</span>
                </h3>
                <Link href="/book">
                  <button className="bg-white px-6 py-2.5 rounded-xl text-[11px] font-black text-slate-900 shadow-md hover:bg-slate-50 transition-colors uppercase tracking-tight">
                    Book Now
                  </button>
                </Link>
              </div>
              <div className="w-[60%] relative">
                <Image 
                  src="/placeholders/athomeservice.png" 
                  alt="At Home Service" 
                  fill 
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

