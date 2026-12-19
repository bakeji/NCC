'use client'
import { useState, useEffect } from 'react'
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, X } from 'lucide-react'
import Link from 'next/link'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  const isListenPage = pathname === '/listen'

  const navs = [
    { name: 'Home', link: '/' },
    { name: 'About Us', link: '/aboutUs' },
    { name: 'Prayer Request', link: '/prayer' },
    { name: 'Events', link: '/events' },
    { name: 'Blog', link: '/blog' },
    { name: 'Building Project', link: '/projects/building-project' },
  ]

  // Add a subtle background when scrolled (only on non-listen pages where header is over a hero image)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => { setIsOpen(false) }, [pathname])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  const navTextBase = isListenPage ? 'text-[#1E1E1E]' : 'text-white'

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-6 md:px-10 py-4 transition-all duration-300 ${
          scrolled && !isListenPage
            ? 'bg-[#02066F]/90 backdrop-blur-md shadow-lg'
            : isListenPage
            ? 'bg-white border-b border-gray-100 shadow-sm'
            : 'bg-transparent'
        }`}
      >
      
        <Link href="/" className="shrink-0 transition-transform duration-200 hover:scale-105">
          <Image
            src='/Logo.svg'
            width={112}
            height={112}
            alt="New Covenant Church Ifako"
            className="w-12 h-12 md:w-14 md:h-14 object-contain"
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:block">
          <ul className="flex items-center gap-6 lg:gap-8">
            {navs.map((nav) => (
              <li key={nav.link}>
                <Link
                  href={nav.link}
                  className={`relative heading-primary transition-colors duration-200 group ${
                    pathname === nav.link
                      ? 'text-[#C9A84C]'
                      : `${navTextBase} hover:text-[#C9A84C]`
                  }`}
                >
                  {nav.name}
                  {/* Underline indicator */}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-[#C9A84C] transition-all duration-300 ${
                      pathname === nav.link ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop CTA */}
        <Link
          href='/contact-us'
          className={`hidden md:inline-flex items-center py-2 px-5 rounded-lg heading-primary transition-all duration-200 ${
            isListenPage
              ? 'bg-[#02066F] text-white hover:bg-[#01054d]'
              : 'bg-white text-[#02066F] hover:bg-[#C9A84C] hover:text-white hover:border-transparent'
          }`}
        >
          Contact Us
        </Link>

        {/* Mobile hamburger */}
        <button
          onClick={() => setIsOpen(v => !v)}
          className={`md:hidden p-2 rounded-lg transition-colors duration-200 hover:bg-white/10 ${
            isListenPage ? 'hover:bg-gray-100' : ''
          }`}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
        >
          {isOpen
            ? <X className={`w-6 h-6 ${navTextBase}`} />
            : <Menu className={`w-6 h-6 ${navTextBase}`} />
          }
        </button>
      </header>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile slide-out panel */}
      <nav
        className={`fixed top-0 right-0 h-full w-72 bg-white z-50 shadow-2xl transform transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-label="Mobile navigation"
      >
        <div className="flex flex-col h-full p-6">
          {/* Panel header */}
          <div className="flex items-center justify-between pb-6 border-b border-gray-100">
            <Image src='/Logo.png' width={48} height={48} alt="logo" className="object-contain" />
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Close menu"
            >
              <X className="w-5 h-5 text-gray-700" />
            </button>
          </div>

          {/* Nav items */}
          <ul className="mt-6 flex flex-col gap-1 flex-1">
            {navs.map((nav) => (
              <li key={nav.link}>
                <Link
                  href={nav.link}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center px-4 py-3 rounded-xl heading-primary transition-colors duration-150 ${
                    pathname === nav.link
                      ? 'bg-[#02066F]/8 text-[#02066F] font-semibold'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-[#02066F]'
                  }`}
                >
                  {nav.name}
                  {pathname === nav.link && (
                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#C9A84C]" />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile CTA */}
          <div className="pt-6 border-t border-gray-100">
            <Link
              href='/contact-us'
              onClick={() => setIsOpen(false)}
              className="block w-full text-center py-3 px-4 rounded-xl bg-[#02066F] text-white heading-primary hover:bg-[#01054d] transition-colors duration-200"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </nav>
    </>
  )
}