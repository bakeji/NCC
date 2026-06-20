"use client"
import { fadeUp, useMounted } from "@/lib/hooks/useMounted"

export default function HeroSection() {
  const mounted = useMounted()
  return (
    <section className="flex flex-col items-start justify-end px-6 md:px-16 lg:px-24 pt-36 pb-14 md:pt-44 md:pb-16">
      <span
        className={`inline-block text-[11px] tracking-[0.2em] uppercase font-bold px-3 py-1 rounded-full mb-5 bg-[#E90000] text-white ${fadeUp(mounted)}`}
      >
        Devotionals &amp; Teachings
      </span>
      <h1
        className={`hero-font text-white leading-tight text-[clamp(2.5rem,6vw,4.5rem)] max-w-2xl ${fadeUp(mounted, 120)}`}
      >
        Words That Build
        <br />
        <span className="text-[#C9A84C]">Your Faith</span>
      </h1>
      <p className={`mt-4 text-white/70 text-base md:text-lg max-w-lg leading-relaxed ${fadeUp(mounted, 220)}`}>
        Encouragement, challenge, and truth for your walk with God.
      </p>
    </section>
  )
}