import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import Link from "next/link";

const posts = [
  { slug: "doorstep-repair", title: "Doorstep Repair in Gurgaon?", tag: "Repair", image: "/placeholders/repair.png" },
  { slug: "cracked-screen", title: "Cracked Screen?", tag: "Screen", image: "/placeholders/Crackedscreen.png" },
  { slug: "battery-drain", title: "Phone’s Battery Draining?", tag: "Battery", image: "/placeholders/Battery.png" },
  { slug: "gasket-critical", title: "What is Gasket?", tag: "How‑to", image: "/placeholders/gasket.png" },
];

export function BlogSection() {
  return (
    <section className="relative overflow-hidden bg-white pb-16 pt-12 sm:pb-24 sm:pt-16">
      <Container className="relative z-10">
        <SectionHeading
          center
          title={
            <>
              Browse our <span className="text-brand">Latest</span> Articles
            </>
          }
          subtitle="Be your own expert with these tips."
        />

        <div className="mt-10 flex gap-5 overflow-x-auto pb-3 -mx-4 px-4 sm:mx-0 sm:px-0">
          {posts.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="w-[260px] shrink-0 overflow-hidden rounded-3xl bg-white shadow-lg shadow-slate-200/50 ring-1 ring-slate-200/70 transition hover:-translate-y-1.5 hover:shadow-xl hover:shadow-brand/5"
            >
              <div className="relative aspect-[3/4] bg-slate-50">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="260px"
                  className="object-cover"
                />
              </div>
              <div className="p-6 bg-white">
                <div className="text-[17px] font-bold leading-tight text-slate-900">
                  {p.title}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

