import Image from "next/image";
import { Container } from "@/components/ui/Container";

export function SpecialSection() {
  return (
    <section className="py-12 sm:py-16">
      <div className="bg-[radial-gradient(1000px_420px_at_30%_10%,rgba(82,69,216,0.22),transparent_65%),radial-gradient(900px_420px_at_90%_20%,rgba(47,40,104,0.20),transparent_60%)]">
        <Container>
          <div className="grid items-center gap-10 py-10 md:grid-cols-2 md:py-14">
            <div>
              <h3 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                India’s First True{" "}
                <span className="text-brand">Water Resistant</span> Phone Repair.
              </h3>
              <p className="mt-4 max-w-lg text-sm leading-6 text-slate-600 sm:text-base">
                Engineered sealing, precision adhesives, and post‑repair quality
                checks — built for real‑world use.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {["a", "b", "c"].map((k) => (
                <div
                  key={k}
                  className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-white shadow-md shadow-slate-900/5 ring-1 ring-slate-200/70"
                >
                  <Image
                    src="/placeholders/special.svg"
                    alt="Special placeholder"
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
              <div className="relative col-span-2 aspect-[2.2/1] overflow-hidden rounded-3xl bg-white shadow-md shadow-slate-900/5 ring-1 ring-slate-200/70">
                <Image
                  src="/placeholders/special-wide.svg"
                  alt="Special wide placeholder"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}

