import Image from "next/image";

export function AppCTASection() {
  return (
    <section className="relative overflow-hidden pt-16 sm:pt-28 -mb-12 sm:-mb-20 z-10 bg-white">
      {/* Background starting from footer and curving at the top - more rounded */}
      <div
        className="absolute bottom-0 left-0 right-0 sm:left-[3%] sm:right-[3%] top-[10%] rounded-t-[5rem] sm:rounded-t-[35rem] bg-[#f1efff] z-0 pointer-events-none"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-0 sm:px-8">
        <div className="flex justify-center overflow-visible">
          <Image
            src="/placeholders/AppCTAimage.png"
            alt="Mobile Fixed App Preview"
            width={1600}
            height={900}
            className="h-auto w-[85%] sm:w-[75%] max-w-5xl rounded-[1.5rem] sm:rounded-[3.5rem] object-contain shadow-2xl shadow-indigo-500/10 transition-transform duration-500 hover:scale-[1.01]"
            priority
          />
        </div>
      </div>
    </section>
  );
}
