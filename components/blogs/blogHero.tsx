export default function BlogHero() {
    return (
        <div className="w-full flex flex-col md:flex-col md:items-center md:justify-between gap-6">
            <div>
                <span
                    className="inline-block text-[11px] tracking-[0.2em] uppercase font-bold px-3 py-1 rounded-full mb-4"
                    style={{ backgroundColor: '#E90000', color: '#fff' }}
                >
                    Devotionals & Teachings
                </span>
                {/* <h1
                    className="hero-font leading-tight text-white"
                    style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}
                >
                    Blog
                </h1> */}
            </div>
            {/* <p className="hero-font text-white -full max-lg:w-full max-md:text-[35px]!">
                Words to encourage, challenge, and strengthen your walk with God.
            </p> */}
        </div>
    )
}