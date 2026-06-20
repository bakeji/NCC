"use client"
import { fadeUp, useMounted } from "@/lib/hooks/useMounted"

export default function HeroSection() {
  const mounted = useMounted()
  return (
    <section className="flex items-center justify-center text-center px-6 pt-36 pb-16 md:pt-44 md:pb-20">
      <div className="max-w-2xl">
        <span className={`inline-block text-[#C9A84C] text-xs md:text-sm font-semibold uppercase tracking-[0.2em] mb-4 ${fadeUp(mounted)}`}>
          We&apos;d Love to Hear from You
        </span>
        <h1 className={`text-[clamp(2.2rem,5.5vw,3.75rem)] font-bold text-white leading-tight mb-5 ${fadeUp(mounted, 120)}`}>
          Get in Touch with
          <br />
          <span className="text-[#C9A84C]">NCC Ifako</span>
        </h1>
        <p className={`text-white/70 text-base md:text-lg leading-relaxed ${fadeUp(mounted, 220)}`}>
          Whether you have a question, need pastoral support, or want to get
          involved — our doors and inboxes are always open.
        </p>
      </div>
    </section>
  )
}