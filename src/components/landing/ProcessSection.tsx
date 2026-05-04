import Image from "next/image";
import { Container } from "@/components/ui/Container";

const steps = [
  { id: 1, text: "Book a Mobilefixed phone repair" },
  { id: 2, text: "Technician collects parts" },
  { id: 3, text: "Reaches your doorstep in 30 mins" },
  { id: 4, text: "Quality Check & diagnosis" },
  { id: 5, text: "Repairs done with 1 year warranty" },
];

export function ProcessSection() {
  return (
    <section className="bg-[#F8F9FF] py-6 sm:py-10">
      <Container>
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-2">
            How do we <span className="text-brand">work?</span>
          </h2>
          <p className="text-slate-500 text-base">Simple. Fast. Reliable.</p>
        </div>

        <div className="bg-white rounded-[1.5rem] sm:rounded-[2.5rem] shadow-[0_0_50px_-12px_rgba(99,102,241,0.15)] border border-brand/10 overflow-hidden flex flex-col lg:flex-row items-center p-2 lg:p-0 min-h-[180px] lg:min-h-[220px] max-w-5xl mx-auto">
          {/* Illustration Side */}
          <div className="w-full lg:w-2/5 relative h-[150px] lg:h-[220px]">
            <Image
              src="/placeholders/work.png"
              alt="Technician at work"
              fill
              className="object-contain p-4 lg:p-6"
              priority
            />
          </div>

          {/* Steps Side */}
          <div className="w-full lg:w-3/5 p-4 lg:pr-10">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-nowrap justify-between items-start gap-6 sm:gap-y-10 lg:gap-0">
              {steps.map((step, idx) => (
                <div key={step.id} className="flex flex-col items-center text-center flex-1 min-w-0 px-1 sm:px-2 group">
                  <div className="relative mb-4">
                    <div className="w-14 h-14 rounded-full bg-[#E8E4FF] text-brand flex items-center justify-center text-2xl font-black shadow-lg shadow-brand/10 group-hover:scale-110 transition-transform duration-300">
                      {step.id}
                    </div>
                    {/* Arrow/Separator */}
                    {idx < steps.length - 1 && (
                      <div className="hidden lg:flex absolute left-[120%] top-1/2 -translate-y-1/2 text-brand/30">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="m9 18 6-6-6-6" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <p className="text-[10px] sm:text-[11px] font-bold text-brand uppercase tracking-tight leading-tight max-w-[120px]">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

