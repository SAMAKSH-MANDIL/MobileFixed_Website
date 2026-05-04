import Image from "next/image";
import { Container } from "@/components/ui/Container";

export function ServicesSection() {
  return (
    <section className="py-6 sm:py-10 bg-[#F9FAFF] overflow-hidden">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] items-center">
          {/* Left Side: Content & Card */}
          <div className="relative z-10">
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 mb-6 leading-tight">
              When your tech stops <br />
              working, <span className="text-brand">we start</span>
            </h2>

            <div className="relative aspect-[2/1] w-full max-w-full sm:max-w-[90%] rounded-[24px] sm:rounded-[32px] border border-slate-100 overflow-hidden shadow-2xl">
              <Image
                src="/placeholders/issue.png"
                alt="Service diagnostics"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Side: Image Mosaic */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 h-full min-h-[280px] sm:min-h-[400px] lg:min-h-[500px]">
            {/* Left Column */}
            <div className="flex flex-col gap-3 sm:gap-5">
              <div className="relative flex-[1.4] overflow-hidden rounded-[15px] shadow-2xl">
                <Image
                  src="/placeholders/atdoor.png"
                  alt="Technician at door"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative flex-[0.8] overflow-hidden rounded-[15px] shadow-2xl">
                <Image
                  src="/placeholders/duringfixing.png"
                  alt="Repair diagnostic"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="flex flex-col gap-3 sm:gap-5 pt-4 sm:pt-8">
              <div className="relative flex-[0.8] overflow-hidden rounded-[15px] shadow-2xl">
                <Image
                  src="/placeholders/duringrepair.png"
                  alt="Repair process"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative flex-[1.5] overflow-hidden rounded-[15px] shadow-2xl">
                <Image
                  src="/placeholders/afterrepair.png"
                  alt="Happy customer"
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

