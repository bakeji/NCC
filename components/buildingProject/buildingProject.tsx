"use client"
import { useCallback, useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { toast } from "sonner"
import {
  Building2, Car, Check, ChevronLeft, ChevronRight, Copy, HeartHandshake,
  Landmark, Music, Stethoscope, Users, X,
} from "lucide-react"
import { fadeUp, useMounted } from "@/lib/hooks/useMounted"

const ACCOUNT = {
  bank: "First Bank PLC",
  number: "2031865151",
  name: "New Covenant Church Building Fund",
}

type Shot = { src: string; alt: string; caption: string }

const RENDERS: Shot[] = [
  { src: "/building/render-2.jpg", alt: "Front view of the proposed NCC building", caption: "Front elevation from Oyemekun Street" },
  { src: "/building/render-1.jpg", alt: "Angled view of the proposed NCC building", caption: "Corner view with the NCC tower" },
  { src: "/building/render-3.jpg", alt: "Side view showing the glass stair tower", caption: "Glass stair tower and main entrance" },
  { src: "/building/render-4.jpg", alt: "Close view of the pedestrian entrance", caption: "Pedestrian entrance and lobby" },
  { src: "/building/render-5.jpg", alt: "Street-level view of the ground floor parking", caption: "Covered parking at street level" },
]

const PLANS: Shot[] = [
  { src: "/building/plan-ground-floor.jpg", alt: "Ground floor plan", caption: "Ground floor: parking, children's auditorium, clinic" },
  { src: "/building/plan-first-floor.jpg", alt: "First floor plan", caption: "First floor: main auditorium, library, music studio, bookshop" },
  { src: "/building/plan-mezzanine.jpg", alt: "Mezzanine floor plan", caption: "Mezzanine: gallery seating, media room, meeting rooms" },
  { src: "/building/plan-third-floor.jpg", alt: "Third floor plan", caption: "Third floor: pastoral and admin offices" },
  { src: "/building/plan-section.jpg", alt: "Building cross-section", caption: "Cross-section through the auditorium" },
  { src: "/building/plan-existing.jpg", alt: "Existing site plan", caption: "The site as it stands today" },
]

const FLOORS = [
  {
    icon: Car,
    level: "Ground floor",
    title: "Arrival, children and care",
    items: ["Covered car park with separate entry and exit", "Children's auditorium", "Clinic", "Entrance lobby with stairs and ramp"],
  },
  {
    icon: Users,
    level: "First floor",
    title: "The main auditorium",
    items: ["Main auditorium and altar", "Library", "Music studio", "Bookshop"],
  },
  {
    icon: Music,
    level: "Mezzanine",
    title: "Gallery and media",
    items: ["Tiered gallery seating over the auditorium", "Console, media and CCTV rooms", "Conference room and two meeting rooms", "Admin office"],
  },
  {
    icon: Building2,
    level: "Third floor",
    title: "Pastoral offices",
    items: ["Senior Pastor's and Assistant Pastor's offices", "Reception and waiting area", "Admin officer and mini lounge"],
  },
]

function CopyButton({ value, label = "Copy", dark = false }: { value: string; label?: string; dark?: boolean }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      toast.success("Account number copied")
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error("Couldn't copy. Please copy it manually.")
    }
  }
  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold uppercase tracking-wider transition-colors ${
        dark
          ? "bg-white text-[#02066F] hover:bg-[#C9A84C] hover:text-white"
          : "bg-[#02066F] text-white hover:bg-[#C9A84C]"
      }`}
      aria-label={`Copy ${value}`}
    >
      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      {copied ? "Copied" : label}
    </button>
  )
}

function Lightbox({ shots, index, onClose, onNav }: {
  shots: Shot[]; index: number; onClose: () => void; onNav: (i: number) => void
}) {
  const prev = useCallback(() => onNav((index - 1 + shots.length) % shots.length), [index, shots.length, onNav])
  const next = useCallback(() => onNav((index + 1) % shots.length), [index, shots.length, onNav])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowLeft") prev()
      if (e.key === "ArrowRight") next()
    }
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [onClose, prev, next])

  const shot = shots[index]
  return (
    <div
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-black/90 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={shot.caption}
      onClick={onClose}
    >
      <button onClick={onClose} className="absolute right-4 top-4 rounded-full p-2 text-white hover:bg-white/10" aria-label="Close">
        <X className="h-6 w-6" />
      </button>
      <div className="relative h-[75vh] w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
        <Image src={shot.src} alt={shot.alt} fill sizes="100vw" className="rounded-lg bg-white object-contain" />
      </div>
      <p className="mt-4 text-center text-white/80">{shot.caption} · {index + 1} / {shots.length}</p>
      <button
        onClick={(e) => { e.stopPropagation(); prev() }}
        className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 md:left-6"
        aria-label="Previous image"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); next() }}
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 md:right-6"
        aria-label="Next image"
      >
        <ChevronRight className="h-6 w-6" />
      </button>
    </div>
  )
}

export default function BuildingProject() {
  const mounted = useMounted()
  const [tab, setTab] = useState<"renders" | "plans">("renders")
  const [open, setOpen] = useState<number | null>(null)
  const shots = tab === "renders" ? RENDERS : PLANS

  return (
    <main className="bg-white">
      {/* Hero */}
      <section
        className="relative flex min-h-[78vh] items-end bg-[#0A1F44] bg-cover bg-center"
        style={{ backgroundImage: "url('/building/render-1.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#02066F] via-[#02066F]/60 to-[#0A1F44]/40" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pb-14 pt-36 lg:px-20">
          <nav aria-label="Breadcrumb" className={`text-xs font-bold uppercase tracking-[0.2em] text-white/70 ${fadeUp(mounted)}`}>
            <Link href="/" className="hover:text-[#C9A84C]">Home</Link>
            <span className="mx-2">/</span>
            <span>Projects</span>
          </nav>
          <span className={`mt-6 inline-block rounded-full bg-[#C9A84C] px-3 py-1 text-xs font-bold uppercase tracking-widest text-white ${fadeUp(mounted, 100)}`}>
            Building Fund Open
          </span>
          <h1 className={`mt-4 text-[clamp(2.6rem,7vw,5.5rem)] font-bold uppercase leading-none text-white ${fadeUp(mounted, 180)}`}>
            Building Project
          </h1>
          <p className={`mt-5 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg ${fadeUp(mounted, 260)}`}>
            A new auditorium for New Covenant Church, Ifako, on Oyemekun Street.
          </p>
          <a
            href="#give"
            className={`mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold uppercase tracking-wider text-[#02066F] transition-colors hover:bg-[#C9A84C] hover:text-white ${fadeUp(mounted, 340)}`}
          >
            <HeartHandshake className="h-5 w-5" /> Give now
          </a>
        </div>
      </section>

      {/* Story + give card */}
      <section className="px-6 py-16 lg:px-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_400px] lg:gap-16">
          <div className="space-y-6 text-lg leading-relaxed text-gray-700">
            <p className="uppercase tracking-[0.2em] text-[#C9A84C] text-xs font-bold">Our vision</p>
            <h2 className="text-3xl font-bold leading-tight text-[#02066F] md:text-4xl">
              Room for everyone God is sending us
            </h2>
            <p>
              God has been faithful to New Covenant Church, Ifako. Week after week He keeps adding to our family,
              and the building we worship in today can no longer hold the people He is sending.
            </p>
            <p>
              So we are building. The proposed new auditorium on Oyemekun Street replaces our current hall with a
              purpose-built home: a main auditorium with a gallery above it, a dedicated children&apos;s auditorium,
              a clinic to serve our community, and covered parking beneath it all.
            </p>
            <p>
              It will also give our ministries space to grow, with a library, a music studio, a bookshop, meeting and
              conference rooms, and offices for our pastors and staff.
            </p>
            <p>
              This house will be built by the people who will worship in it. When every one of us takes part, the
              load gets lighter. Every gift, large or small, makes room for someone to walk in, hear the gospel and
              find a family.
            </p>
            <blockquote className="border-l-4 border-[#C9A84C] pl-5 italic text-[#02066F]">
              &ldquo;Except the Lord build the house, they labour in vain that build it.&rdquo;
              <span className="mt-1 block text-sm not-italic text-gray-500">Psalm 127:1</span>
            </blockquote>
            <p className="font-semibold text-[#02066F]">He began this good work, and He will finish it. Let&apos;s build with Him.</p>
          </div>

          {/* Sticky give card */}
          <aside id="give" className="scroll-mt-28 lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-2xl bg-[#02066F] text-white shadow-xl">
              <div className="p-7">
                <div className="flex items-center gap-3">
                  <HeartHandshake className="h-7 w-7 text-[#C9A84C]" />
                  <h3 className="text-xl font-bold">Give to the Building Fund</h3>
                </div>
                <p className="mt-3 text-sm text-white/70">Make a bank transfer to the account below.</p>

                <dl className="mt-6 space-y-4">
                  <div>
                    <dt className="text-xs uppercase tracking-widest text-white/50">Bank</dt>
                    <dd className="mt-1 flex items-center gap-2 font-semibold">
                      <Landmark className="h-4 w-4 text-[#C9A84C]" /> {ACCOUNT.bank}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-widest text-white/50">Account number</dt>
                    <dd className="mt-1 font-mono text-3xl font-bold tracking-wider">{ACCOUNT.number}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-widest text-white/50">Account name</dt>
                    <dd className="mt-1 font-semibold">{ACCOUNT.name}</dd>
                  </div>
                </dl>

                <div className="mt-6">
                  <CopyButton value={ACCOUNT.number} label="Copy account number" dark />
                </div>
              </div>
              <div className="border-t border-white/10 bg-white/5 px-7 py-4 text-sm text-white/70">
                Questions about giving?{" "}
                <Link href="/contact-us" className="font-semibold text-[#C9A84C] hover:underline">Contact us</Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* What we're building */}
      <section className="bg-[#F6F7FB] px-6 py-16 lg:px-20 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="uppercase tracking-[0.2em] text-[#C9A84C] text-xs font-bold">What we&apos;re building</p>
          <h2 className="mt-3 text-3xl font-bold text-[#02066F] md:text-4xl">Floor by floor</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FLOORS.map(({ icon: Icon, level, title, items }) => (
              <div key={level} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 transition-transform hover:-translate-y-1">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#02066F]/10">
                  <Icon className="h-5 w-5 text-[#02066F]" />
                </div>
                <p className="mt-5 text-xs font-bold uppercase tracking-widest text-[#C9A84C]">{level}</p>
                <h3 className="mt-1 text-lg font-bold text-[#02066F]">{title}</h3>
                <ul className="mt-4 space-y-2 text-sm text-gray-600">
                  {items.map((it) => (
                    <li key={it} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A84C]" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-6 text-sm text-gray-600">
            <span className="flex items-center gap-2"><Users className="h-4 w-4 text-[#02066F]" /> About 490 seats across the auditorium and gallery</span>
            <span className="flex items-center gap-2"><Stethoscope className="h-4 w-4 text-[#02066F]" /> On-site clinic</span>
            <span className="flex items-center gap-2"><Car className="h-4 w-4 text-[#02066F]" /> Covered parking</span>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="px-6 py-16 lg:px-20 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="uppercase tracking-[0.2em] text-[#C9A84C] text-xs font-bold">Gallery</p>
              <h2 className="mt-3 text-3xl font-bold text-[#02066F] md:text-4xl">See the design</h2>
            </div>
            <div className="inline-flex rounded-xl bg-[#F6F7FB] p-1" role="tablist">
              {(["renders", "plans"] as const).map((t) => (
                <button
                  key={t}
                  role="tab"
                  aria-selected={tab === t}
                  onClick={() => setTab(t)}
                  className={`rounded-lg px-5 py-2 text-sm font-semibold transition-colors ${
                    tab === t ? "bg-[#02066F] text-white" : "text-[#02066F] hover:bg-white"
                  }`}
                >
                  {t === "renders" ? `3D views (${RENDERS.length})` : `Floor plans (${PLANS.length})`}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shots.map((s, i) => (
              <button
                key={s.src}
                onClick={() => setOpen(i)}
                className={`group relative overflow-hidden rounded-2xl bg-gray-100 text-left ring-1 ring-gray-100 ${
                  tab === "renders" && i === 0 ? "sm:col-span-2 lg:row-span-2" : ""
                }`}
              >
                <div className={`relative w-full ${tab === "renders" && i === 0 ? "aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[420px]" : "aspect-[16/10]"}`}>
                  <Image
                    src={s.src}
                    alt={s.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className={`transition-transform duration-500 group-hover:scale-105 ${tab === "plans" ? "bg-white object-contain p-2" : "object-cover"}`}
                  />
                </div>
                {tab === "plans" ? (
                  <p className="border-t border-gray-200 bg-white p-4 text-sm font-medium text-[#02066F]">{s.caption}</p>
                ) : (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <p className="text-sm font-medium text-white">{s.caption}</p>
                  </div>
                )}
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm text-gray-500">Designs by Anchor Projects Ltd. Artist&apos;s impressions; final details may change.</p>
        </div>
      </section>

      {/* Other ways / transfer details */}
      <section className="bg-[#0A1F44] px-6 py-16 text-white lg:px-20 lg:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="uppercase tracking-[0.2em] text-[#C9A84C] text-xs font-bold">Give by transfer</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">Every gift builds</h2>
          <div className="mx-auto mt-10 flex max-w-xl flex-col items-center gap-5 rounded-2xl bg-white p-8 text-left text-[#02066F] sm:flex-row sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-500">{ACCOUNT.bank} · NGN</p>
              <p className="mt-2 font-mono text-3xl font-bold tracking-wider">{ACCOUNT.number}</p>
              <p className="mt-1 font-semibold">{ACCOUNT.name}</p>
            </div>
            <CopyButton value={ACCOUNT.number} />
          </div>
        </div>
      </section>

      {/* Thank you */}
      <section className="px-6 py-16 lg:px-20 lg:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="uppercase tracking-[0.2em] text-[#C9A84C] text-xs font-bold">Thank you</p>
          <p className="mt-4 text-lg leading-relaxed text-gray-700">
            Thank you for building with us. Your gift is helping to raise a house where many more people will meet
            Jesus, grow in faith and find a family. We are praying for you, and we can&apos;t wait to welcome them
            alongside you.
          </p>
        </div>
      </section>

      {open !== null && (
        <Lightbox shots={shots} index={open} onClose={() => setOpen(null)} onNav={setOpen} />
      )}
    </main>
  )
}
