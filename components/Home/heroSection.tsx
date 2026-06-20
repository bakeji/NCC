'use client'
import { useState, useEffect } from 'react'

export default function HeroSection() {
  const [showNotLiveModal, setShowNotLiveModal] = useState(false)
  const [showLocationMap, setShowLocationMap] = useState(false)
  const [mounted, setMounted] = useState(false)

  // Trigger entrance animation after mount
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80)
    return () => clearTimeout(t)
  }, [])

  // Lock body scroll when modal is open
  useEffect(() => {
    const anyOpen = showNotLiveModal || showLocationMap
    document.body.style.overflow = anyOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [showNotLiveModal, showLocationMap])

  const YOUTUBE_HANDLE = "@nccifakochurch"

  const CHURCH_LOCATION = {
    name: "New Covenant Church, Ifako",
    address: "67/69 Oyemekun St, Ifako Agege, Lagos",
    lat: 6.637279958259014,
    lng: 3.3312183100214847,
  }

  const isWithinServiceHours = () => {
    const now = new Date()
    const lagos = new Date(now.toLocaleString("en-US", { timeZone: "Africa/Lagos" }))
    const day = lagos.getDay()
    const mins = lagos.getHours() * 60 + lagos.getMinutes()
    if (day === 0 && mins >= 540 && mins < 720) return true   // Sunday 9–12
    if (day === 2 && mins >= 1080 && mins < 1260) return true // Tuesday 6–9 PM
    return false
  }

  const handleWatchLive = () => {
    if (isWithinServiceHours()) {
      window.open(`https://www.youtube.com/${YOUTUBE_HANDLE}/live`, "_blank")
    } else {
      setShowNotLiveModal(true)
    }
  }

  return (
    <>
      {/* Hero — compact, vertically centered, fixed height */}
      <section className="relative min-h-[88vh] md:min-h-[92vh] flex items-center justify-center overflow-hidden">

        {/* Subtle radial glow — the one signature element */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 60% at 50% 60%, rgba(201,168,76,0.12) 0%, transparent 70%)',
          }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-3xl mx-auto pt-24 pb-16">

          {/* Eyebrow label — fades in first */}
          <span
            className={`inline-block text-[#C9A84C] text-xs md:text-sm font-semibold uppercase tracking-[0.2em] mb-5 transition-all duration-500 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
            }`}
          >
            New Covenant Church · Ifako, Lagos
          </span>

          {/* Headline — slides up */}
          <h1
            className={`hero-font text-white text-[clamp(2.2rem,6vw,3.75rem)] leading-[1.1] tracking-tight mb-5 transition-all duration-600 delay-100 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            Making Disciples
            <br />
            <span className="text-[#C9A84C]">of All Nations</span>
          </h1>

          {/* Subtext */}
          <p
            className={`font-primary text-white/80 text-base md:text-lg max-w-lg leading-relaxed mb-10 transition-all duration-600 delay-200 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            Join us in worship, grow in community, and experience
            God&apos;s presence in a deeper way.
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto transition-all duration-600 delay-300 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            <button
              onClick={handleWatchLive}
              className="group relative w-full sm:w-auto flex items-center justify-center gap-2 py-3 px-8 rounded-full bg-[#E90000] text-white heading-primary overflow-hidden transition-all duration-200 hover:shadow-lg hover:shadow-red-900/30 hover:-translate-y-0.5 active:translate-y-0"
            >
              {/* Pulse dot — live indicator */}
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
              </span>
              Watch Live
            </button>

            <button
              onClick={() => setShowLocationMap(true)}
              className="w-full sm:w-auto flex items-center justify-center gap-2 py-3 px-8 rounded-full bg-white/10 border border-white/30 text-white heading-primary backdrop-blur-sm transition-all duration-200 hover:bg-white hover:text-[#02066F] hover:-translate-y-0.5 active:translate-y-0"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Our Location
            </button>
          </div>

          {/* Service time nudge */}
          <p
            className={`mt-8 text-white/40 text-xs tracking-wide transition-all duration-600 delay-500 ${
              mounted ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Sundays 9:00 AM · Tuesdays 6:00 PM
          </p>
        </div>

        {/* Bottom fade into page content */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#02066F]/30 to-transparent" />
      </section>

      {/* ── Not Live Modal ── */}
      {showNotLiveModal && (
        <div
          className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setShowNotLiveModal(false)}
        >
          <div
            className="bg-white rounded-2xl p-8 max-w-sm w-full text-center shadow-2xl animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-5xl mb-4">📺</div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">Not live right now</h2>
            <p className="text-gray-500 text-sm mb-6 leading-relaxed">
              Join us for our live services on<br />
              <strong className="text-gray-700">Sundays at 9:00 AM</strong> and{' '}
              <strong className="text-gray-700">Tuesdays at 6:00 PM</strong>.
            </p>
            <button
              onClick={() => setShowNotLiveModal(false)}
              className="w-full py-3 rounded-xl bg-[#E90000] text-white font-semibold hover:bg-[#02066F] transition-colors duration-200"
            >
              Got It
            </button>
          </div>
        </div>
      )}

      {/* ── Location Modal ── */}
      {showLocationMap && (
        <div
          className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setShowLocationMap(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Map */}
            <div className="relative w-full h-52">
              <iframe
                className="w-full h-full"
                src={`https://maps.google.com/maps?q=${CHURCH_LOCATION.lat},${CHURCH_LOCATION.lng}&z=15&output=embed`}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Church location map"
              />
              <button
                onClick={() => setShowLocationMap(false)}
                className="absolute top-3 right-3 bg-white text-gray-700 hover:bg-red-500 hover:text-white w-9 h-9 rounded-full shadow-md flex items-center justify-center transition-colors duration-200 font-bold text-lg"
                aria-label="Close map"
              >
                ✕
              </button>
            </div>

            {/* Info */}
            <div className="p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-1">{CHURCH_LOCATION.name}</h3>
              <p className="text-gray-500 text-sm mb-4">{CHURCH_LOCATION.address}</p>

              <div className="bg-gray-50 rounded-xl p-4 mb-5">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Service Times</p>
                <p className="text-gray-700 text-sm">Sundays — 9:00 AM</p>
                <p className="text-gray-700 text-sm">Tuesdays — 6:00 PM</p>
              </div>

              <div className="flex gap-3">
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${CHURCH_LOCATION.lat},${CHURCH_LOCATION.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 bg-[#E90000] text-white rounded-xl text-center text-sm font-semibold hover:bg-[#02066F] transition-colors duration-200"
                >
                  Get Directions
                </a>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${CHURCH_LOCATION.lat},${CHURCH_LOCATION.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 border-2 border-[#02066F] text-[#02066F] rounded-xl text-center text-sm font-semibold hover:bg-[#02066F] hover:text-white transition-colors duration-200"
                >
                  Open in Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}