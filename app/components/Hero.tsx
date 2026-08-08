import Image from "next/image";
import QuoteForm from "./QuoteForm";

export default function Hero() {
  return (
    <section id="home" className="relative">
      <div className="relative min-h-[820px] lg:min-h-[760px] w-full">
        <Image
          src="https://images.unsplash.com/photo-1778629794381-d3ae4a54311c?fm=jpg&q=80&w=2400&auto=format&fit=crop"
          alt="Box trucks hauling freight on a Texas highway"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-slate-950/40" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 h-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[820px] lg:min-h-[760px] pt-28 pb-16">
            <div>
              <p className="text-sky-400 text-sm font-bold uppercase tracking-[0.2em] mb-4">
                Box Truck Freight Hauling
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.05] mb-6 text-balance">
                Safe & On-Time Deliveries Across Texas
              </h1>
              <p className="text-lg text-white/80 max-w-xl mb-8">
                VMT Plus LLC is a dedicated box truck operation serving the
                state of Texas. One truck, one point of contact, careful
                handling on every load.
              </p>
              <a
                href="mailto:vmtpluswork@gmail.com"
                className="inline-flex items-center justify-center rounded-lg bg-sky-500 px-8 py-4 text-sm font-bold uppercase tracking-wide text-white hover:bg-sky-400 transition-colors"
              >
                Email Us Directly
              </a>
            </div>

            <div id="quote">
              <QuoteForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
