import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";

const cards = [
  { title: "Repaired in front of you in 30 Minutes", desc: "Watch the entire repair end‑to‑end. No backroom work, no surprises.", image: "/placeholders/30min.png" },
  { title: "Premium Parts Only — Zero Compromises", desc: "Every component is quality‑checked and matched to your device.", image: "/placeholders/zerocompromises.png" },
  { title: "12 Months Warranty — No Waiting", desc: "Warranty issues resolved fast with priority support.", image: "/placeholders/1yearwarrenty.png" },
  { title: "Accurate Diagnostics — Zero Surprises", desc: "Upfront diagnosis and Quality Check included.", image: "/placeholders/zerosurprices.png" },
  { title: "Precision Tools — Trained Experts", desc: "Factory‑grade tooling with specialist technicians.", image: "/placeholders/trainedexpert.png" },
];

export function FeaturesSection() {
  return (
    <section className="relative z-20 bg-slate-50 py-10 sm:py-14">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          center={true}
          title={
            <>
              The <span className="text-brand">Mobile Fixed</span> standard
            </>
          }
          subtitle="Back in your hands in minutes, not days — with factory‑grade processes."
        />

        <div className="mt-8 grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {cards.map((c, idx) => (
            <div
              key={c.title}
              className="group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-md shadow-slate-900/5 ring-1 ring-slate-200/70 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/10"
            >
              <div className="p-5 flex-grow">
                <div className="text-sm font-semibold tracking-tight text-slate-900">
                  <span className="text-brand">
                    {idx === 0 ? "30" : idx === 2 ? "12" : idx === 1 ? "Zero" : idx === 3 ? "Zero" : "Trained"}
                  </span>{" "}
                  {c.title.replace(/^(\d+|Zero|Trained)\s*/, "")}
                </div>
                <p className="mt-2 text-xs leading-5 text-slate-600">{c.desc}</p>
              </div>
              <div className="relative aspect-square overflow-hidden bg-white border-t border-slate-100">
                <Image
                  src={c.image}
                  alt={c.title}
                  fill
                  className="object-contain p-2 opacity-95 transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

