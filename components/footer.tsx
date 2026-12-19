import Image from "next/image"

export default function Footer() {
  const quickLinks = [
    { name: "Home", link: "/" },
    { name: "About Us", link: "/aboutUs" },
    { name: "Prayer Request", link: "/prayer" },
    { name: "Events", link: "/events" },
    { name: "Blog", link: "/blog" },
    { name: "Building Project", link: "/projects/building-project" },
  ]

  return (
    <footer className="bg-[#02066F] px-6 py-12 text-white">
      <div className="max-w-6xl mx-auto flex flex-col gap-10">

        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Brand + contact */}
          <div className="flex flex-col gap-4">
            <Image width={274} height={57} src="/home/logo1.png" alt="logo" />
            <p className="heading-primary">
              Making disciples of all nations through worship, community, and service to God.
            </p>
            <div className="flex flex-col gap-2">
              <div className="flex items-start gap-2">
                <Image width={24} height={24} src="/home/location.png" alt="location" className="mt-0.5 shrink-0" />
                <p className="heading-primary">67/69, Oyemekun Street, Ogba, Lagos State</p>
              </div>
              <div className="flex items-center gap-2">
                <Image width={24} height={24} src="/home/phone.png" alt="phone" className="shrink-0" />
                <p className="heading-primary">+234 805 649 3047</p>
              </div>
              <div className="flex items-center gap-2">
                <Image width={24} height={24} src="/home/mail.png" alt="mail" className="shrink-0" />
                <p className="heading-primary">nccifako@gmail.com</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h2 className="font-family-figtree font-bold text-[20px]">Quick Links</h2>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.name} className="heading-primary">
                  <a href={link.link} className="hover:text-[#C9A84C] transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow Us */}
          <div className="flex flex-col gap-4">
            <h2 className="font-family-figtree font-bold text-[20px]">Follow Us</h2>
            <div className="flex gap-3">
              <a href="https://web.facebook.com/NCCIfako" aria-label="Facebook">
                <Image width={46} height={46} src="/home/fb.png" alt="facebook" />
              </a>
              <a href="https://www.instagram.com/nccifako/" aria-label="Instagram">
                <Image width={46} height={46} src="/home/instagram.png" alt="instagram" />
              </a>
              <a href="https://www.youtube.com/@nccifakochurch" aria-label="YouTube">
                <Image width={46} height={46} src="/home/yt.png" alt="youtube" />
              </a>
            </div>
            <p className="font-normal font-family-figtree text-[14px]">
              Stay connected with our community and never miss an update.
            </p>
          </div>

        </div>

        <hr className="border-white/20" />

        <small className="font-normal text-[14px] font-family-figtree text-white/70">
          © 2025 New Covenant Church, Ifako. All rights reserved.
        </small>
      </div>
    </footer>
  )
}