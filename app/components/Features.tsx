import { Handshake, MapPinned, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Careful Handling",
    description:
      "Every load gets personal attention from pickup to delivery. No handoffs, no guesswork.",
  },
  {
    icon: Handshake,
    title: "Direct Communication",
    description:
      "You talk directly with the person hauling your freight, not a call center or dispatch queue.",
  },
  {
    icon: MapPinned,
    title: "Texas Coverage",
    description:
      "Serving shippers across the state of Texas with flexible, reliable box truck hauling.",
  },
];

export default function Features() {
  return (
    <section className="bg-slate-900">
      <div className="mx-auto max-w-7xl grid sm:grid-cols-3">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="px-8 py-14 border-b sm:border-b-0 sm:border-r last:border-r-0 border-white/10 text-center sm:text-left"
          >
            <feature.icon
              size={32}
              strokeWidth={1.75}
              className="text-sky-400 mx-auto sm:mx-0 mb-5"
            />
            <h3 className="text-lg font-bold text-white mb-2">
              {feature.title}
            </h3>
            <p className="text-sm text-white/60 leading-relaxed max-w-xs mx-auto sm:mx-0">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
