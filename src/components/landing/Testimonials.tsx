import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import Image from "next/image";

const testimonials = [
  {
    quote:
      "Dropped my phone at the gym, shattered display. Mobilefixed fixed it at my home. Super convenient and zero hassle.",
    name: "Customer",
    image: "/placeholders/testi-1.png",
  },
  {
    quote:
      "Can’t believe how fast things work these days. My iPhone’s back glass was repaired and my technician was at my office in just 35 minutes.",
    name: "Customer",
    image: "/placeholders/testi-2.png",
  },
  {
    quote:
      "Battery was draining like crazy. Booked Mobilefixed, technician arrived in 40 minutes and replaced it on the spot. Phone feels brand new again.",
    name: "Customer",
    image: "/placeholders/testi-3.png",
  },
  {
    quote:
      "Love the speed and professionalism. My screen got shattered in office and before lunch it was fixed.",
    name: "Customer",
    image: "/placeholders/testi-4.png",
  },
];

export function Testimonials() {
  return (
    <section className="py-10 sm:py-14 bg-slate-50/50">
      <Container>
        <SectionHeading
          center
          title={
            <>
              People who <span className="text-brand">love</span> us.
            </>
          }
          subtitle={
            <div className="flex flex-col items-center gap-4">
              <span className="max-w-md text-slate-600">Our customers say it better than we ever could.</span>
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-brand/5 border border-brand/10">
                <div className="flex -space-x-1.5">
                  <div className="h-5 w-5 rounded-full ring-2 ring-white bg-slate-200" />
                  <div className="h-5 w-5 rounded-full ring-2 ring-white bg-slate-300" />
                  <div className="h-5 w-5 rounded-full ring-2 ring-white bg-slate-400" />
                </div>
                <span className="text-xs font-bold text-brand uppercase tracking-wider">+800 More</span>
              </div>
            </div>
          }
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-4 items-stretch">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="group flex flex-col overflow-hidden rounded-[2rem] bg-white shadow-xl shadow-slate-900/5 ring-1 ring-slate-200/50 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand/5"
            >
              <div className="p-6 h-[150px] flex items-center">
                <div className="pl-4 border-l-[3px] border-brand py-1">
                  <p className="text-[13px] leading-relaxed text-slate-700 font-medium italic">
                    "{t.quote}"
                  </p>
                </div>
              </div>
              <div className="relative aspect-[4/5] w-full bg-slate-100 overflow-hidden mt-auto">
                <Image 
                  src={t.image} 
                  alt={`Testimonial from ${t.name}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-60 transition-opacity duration-500" />
                <div className="absolute bottom-4 left-6">
                  <p className="text-xs font-bold text-white uppercase tracking-widest opacity-90">
                    {t.name} {idx + 1}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

