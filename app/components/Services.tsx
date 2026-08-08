import {
  Boxes,
  CalendarClock,
  MessageCircle,
  PackageCheck,
  Route,
  Timer,
} from "lucide-react";

const services = [
  {
    icon: Route,
    title: "Local & Regional Hauling",
    description:
      "Box truck freight hauling for shippers across the state of Texas.",
  },
  {
    icon: PackageCheck,
    title: "Careful Cargo Handling",
    description:
      "Freight loaded, secured, and unloaded with care on every single run.",
  },
  {
    icon: CalendarClock,
    title: "Flexible Scheduling",
    description:
      "Pickup and delivery windows built around what actually works for your business.",
  },
  {
    icon: Boxes,
    title: "Palletized & Boxed Freight",
    description:
      "Set up to move palletized loads as well as individually boxed shipments.",
  },
  {
    icon: Timer,
    title: "On-Time Delivery",
    description:
      "Reliable timing you can plan around, without a large fleet's scheduling overhead.",
  },
  {
    icon: MessageCircle,
    title: "Direct Dispatch Contact",
    description:
      "One direct line of communication for updates, questions, or changes to a run.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="text-center mb-16">
          <p className="text-sky-600 text-sm font-bold uppercase tracking-[0.2em] mb-3">
            What We Do
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Services
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
          {services.map((service) => (
            <div key={service.title}>
              <service.icon
                size={30}
                strokeWidth={1.75}
                className="text-sky-500 mb-4"
              />
              <h3 className="text-base font-bold text-slate-900 mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
