"use client"
import { fadeUp, useMounted } from "@/lib/hooks/useMounted"

export default function HeroSection() {
  
 

  const mounted = useMounted()
  return (
    <section className="flex flex-col items-center justify-center text-center px-6 pt-36 pb-20 md:pt-40 md:pb-24">
      <span className={`inline-block text-[#C9A84C] text-xs md:text-sm font-semibold uppercase tracking-[0.2em] mb-4 ${fadeUp(mounted)}`}>
        Who We Are
      </span>
      <h1
        className={`font-black font-family-figtree text-[clamp(2.4rem,7vw,5rem)] text-white leading-[1.05] tracking-tight max-w-3xl ${fadeUp(mounted, 120)}`}
      >
        About New Covenant Church
      </h1>
      <div className={`mt-8 w-12 h-0.5 bg-[#C9A84C] ${fadeUp(mounted, 240)}`} />
    </section>
  )
}