import { Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-slate-950 text-white/70">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16 grid sm:grid-cols-3 gap-10">
        <div>
          <p className="text-white font-extrabold text-xl mb-3">
            VMT <span className="text-sky-400">PLUS</span>
          </p>
          <p className="text-sm leading-relaxed">
            Box truck freight hauling across the state of Texas.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-wide mb-4">
            Contact
          </h4>
          <a
            href="mailto:vmtpluswork@gmail.com"
            className="flex items-center gap-2 text-sm hover:text-white transition-colors"
          >
            <Mail size={16} />
            vmtpluswork@gmail.com
          </a>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-wide mb-4">
            Service Area
          </h4>
          <p className="flex items-center gap-2 text-sm">
            <MapPin size={16} />
            State of Texas
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <p className="text-center text-xs text-white/40">
          © {new Date().getFullYear()} VMT Plus LLC. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
