"use client"
import { fadeUp, useMounted } from "@/lib/hooks/useMounted"

export default function HeroSection() {
  const mounted = useMounted()
  return (
    <section className="px-6 lg:px-20 pt-36 pb-16 md:pt-40 md:pb-20">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
 
        {/* Text */}
        <div>
          <p className={`uppercase tracking-[0.2em] text-[#C9A84C] text-xs font-bold ${fadeUp(mounted)}`}>
            Community &amp; Worship
          </p>
          <h1 className={`text-[clamp(2.4rem,5.5vw,4rem)] font-bold text-white mt-3 leading-tight ${fadeUp(mounted, 120)}`}>
            Events at
            <br />
            NCC Ifako
          </h1>
          <p className={`text-white/65 mt-5 text-base md:text-lg leading-relaxed max-w-md ${fadeUp(mounted, 220)}`}>
            Gather with us for worship, fellowship, and growth. There&apos;s
            always something happening at New Covenant Church.
          </p>
        </div>
 
        {/* Image collage — desktop only */}
        <div className={`hidden lg:flex gap-3 items-end ${fadeUp(mounted, 300)}`}>
          {[
            { src: '/events/event 1.jpg', h: 'h-52' },
            { src: '/events/event2.jpg',  h: 'h-64' },
            { src: '/events/event3.jpg',  h: 'h-72' },
          ].map(({ src, h }) => (
            <div
              key={src}
              className={`flex-1 ${h} rounded-xl border border-white/15 bg-white/10 bg-center bg-cover bg-no-repeat transition-transform duration-300 hover:-translate-y-1`}
              style={{ backgroundImage: `url('${src}')` }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}