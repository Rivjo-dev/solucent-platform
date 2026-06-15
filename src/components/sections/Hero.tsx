"use client";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { ArrowRight, Play } from "lucide-react";
import { SunMark } from "@/components/ui/Logo";
import { useLang } from "@/lib/i18n";

export default function Hero() {
  const { t } = useLang();
  return (
    <section className="relative flex min-h-[78vh] items-center overflow-hidden rounded-b-[2.5rem] bg-dark text-white">
      {/* Video background — letakkan file di /public/hero.mp4 */}
      <video
        autoPlay muted loop playsInline
        poster="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&q=80"
        className="absolute inset-0 h-full w-full object-cover opacity-35"
      >
        <source src="/hero.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-dark/70 via-dark/65 to-dark" />
      <div className="absolute inset-0 bg-dark-radial" />
      <div className="absolute inset-0 noise opacity-60" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-6 py-24 md:grid-cols-[1.2fr_0.8fr]">
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="font-display text-4xl leading-[1.08] tracking-tight md:text-6xl">
            Menjadi <span className="text-gold-gradient italic">Pelita</span> bagi Pertumbuhan kalian
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
            {t("hero.sub")}
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button href="/growth-now" variant="gold">{t("cta.growth")} <ArrowRight size={16} /></Button>
            <Button href="/services" variant="outline"><Play size={15} /> {t("cta.explore")}</Button>
          </div>
        </motion.div>

        {/* Objek 3D mengambang: matahari/pelita emas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative hidden justify-self-center md:block"
        >
          <div className="absolute inset-0 -z-10 rounded-full bg-gold/25 blur-3xl" />
          <div className="floaty grid h-60 w-60 place-items-center rounded-[2rem] glass-dark shadow-gold">
            <SunMark className="h-28 w-28 drop-shadow-[0_8px_30px_rgba(201,168,106,0.55)]" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
