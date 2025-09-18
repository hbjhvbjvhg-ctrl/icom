import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { brand01, brand02, brand03 } from "@/public";

export default function Hero() {
  return (
    <section className="relative w-full min-h-[70vh] overflow-hidden rounded-t-[20px]">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/80 to-primary/60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.15),transparent_60%),radial-gradient(ellipse_at_bottom_right,rgba(0,0,0,0.2),transparent_60%)]" />

      <div className="relative z-10 w-full h-full padding-x py-[80px] flex flex-col gap-8">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="heading tracking-[-1.3px] text-white font-FoundersGrotesk uppercase"
        >
          Our Work in Telecommunications
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="sub-paragraph text-white/90 max-w-3xl font-NeueMontreal"
        >
          We design, deploy, and secure carrier‑grade connectivity: fiber & 5G rollout, SD‑WAN, cloud telephony, and managed network operations with measurable outcomes.
        </motion.p>

        <div className="grid grid-cols-4 md:grid-cols-2 sm:grid-cols-2 gap-4 max-w-5xl">
          {[
            { k: "99.99%", v: "SLA uptime" },
            { k: "250+", v: "Sites deployed" },
            { k: "24/7", v: "NOC monitoring" },
            { k: "ISO 27001", v: "process ready" },
          ].map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 + i * 0.05 }}
              className="rounded-xl bg-white/10 border border-white/20 px-4 py-3 backdrop-blur-sm text-white"
            >
              <p className="text-2xl font-semibold">{s.k}</p>
              <p className="text-sm opacity-90">{s.v}</p>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2">
          {["GDPR", "ITIL 4", "MEF 3.0", "GSMA"]/*.verified standards*/.map((t, i) => (
            <span key={i} className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 border border-white/20 text-white/90 backdrop-blur-sm">
              {t}
            </span>
          ))}
        </div>

        <div className="pt-4">
          <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-secondry font-medium hover:opacity-90 transition">
            Start a project
          </Link>
        </div>

        <div className="pt-8">
          <p className="text-white/70 text-sm font-NeueMontreal mb-3">Trusted by carriers & enterprises</p>
          <div className="flex items-center gap-8 opacity-90">
            {[brand01, brand02, brand03].map((logo, i) => (
              <div key={i} className="h-8 w-auto grayscale invert-[.9] opacity-90">
                <Image src={logo} alt={`brand-${i}`} className="h-8 w-auto object-contain" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
