"use client"
import { fadeUp, useMounted } from "@/lib/hooks/useMounted"

export default function HeroSection() {
  const mounted = useMounted()
  return (
    <section className="flex items-center justify-center text-center px-6 pt-36 pb-16 md:pt-44 md:pb-20">
      <div className="max-w-2xl">
        <span className={`inline-block text-[#C9A84C] text-xs md:text-sm font-semibold uppercase tracking-[0.2em] mb-4 ${fadeUp(mounted)}`}>
          New Covenant Church Ifako
        </span>
        <h1 className={`text-[clamp(2.2rem,5.5vw,3.75rem)] font-bold text-white leading-tight mb-5 ${fadeUp(mounted, 120)}`}>
          Bring Your Burdens
          <br />
          <span className="text-[#C9A84C]">to the Lord</span>
        </h1>
        <p className={`text-white/75 text-base md:text-lg leading-relaxed mb-3 ${fadeUp(mounted, 220)}`}>
          &ldquo;Cast all your anxiety on him because he cares for you.&rdquo;
          <span className="block text-[#C9A84C] text-sm mt-1 font-medium">— 1 Peter 5:7</span>
        </p>
        <p className={`text-white/55 text-sm md:text-base leading-relaxed max-w-md mx-auto ${fadeUp(mounted, 300)}`}>
          Our prayer team will intercede on your behalf. Every request is
          treated with care and confidentiality.
        </p>
      </div>
    </section>
  )
}