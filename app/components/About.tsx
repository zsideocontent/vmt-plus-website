import Image from "next/image";

// NOTE: this uses a generic representative highway photo since Ray hasn't
// sent real photos of VMT Plus's actual truck yet (picture folder link is
// still blank in the intake doc). Swap this out once real photos arrive.

export default function About() {
  return (
    <section id="about" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <p className="text-sky-600 text-sm font-bold uppercase tracking-[0.2em] mb-3">
            About VMT Plus
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-6 text-balance">
            A dedicated box truck operation, run the right way
          </h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            VMT Plus LLC is a Texas-based box truck carrier. We keep things
            simple: one truck, one owner-operator, and a direct line of
            communication from the moment you reach out to the moment your
            freight is delivered.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Being a dedicated single-truck operation means your shipment
            gets full attention, not divided across a large fleet or handed
            between dispatchers. If you need a straightforward, reliable
            hauling partner in Texas, that&apos;s exactly what we built VMT
            Plus to be.
          </p>
        </div>

        <div className="relative h-[420px] rounded-2xl overflow-hidden shadow-xl">
          <Image
            src="https://images.unsplash.com/photo-1653356986975-ec01a74a3a9a?fm=jpg&q=80&w=1600&auto=format&fit=crop"
            alt="Open Texas highway"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
