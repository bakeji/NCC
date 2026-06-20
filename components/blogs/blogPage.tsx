'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { blogs } from '@/app/blog/blogData'

const categories = ['All', 'Faith & Devotion', 'Prayer', 'Family', 'Theology', 'Community', 'Bible Study']

const categoryColors: Record<string, string> = {
    'Faith & Devotion': '#02066F',
    'Prayer':           '#02066F',
    'Family':           '#E90000',
    'Theology':         '#02066F',
    'Community':        '#E90000',
    'Bible Study':      '#02066F',
}

export default function BlogPage() {
    const [activeCategory, setActiveCategory] = useState('All')

    const filtered = activeCategory === 'All'
        ? blogs
        : blogs.filter(b => b.category === activeCategory)

    const featured = filtered[0]
    const rest = filtered.slice(1)

    return (
        <main className="min-h-screen bg-white">

            {/* ── Category Filter Bar ─────────────────────────── */}
            <div className="border-b border-gray-100 sticky top-0 z-10 bg-white/95 backdrop-blur-sm">
                <div className="max-w-6xl mx-auto px-6 py-3 flex items-center gap-3 overflow-x-auto scrollbar-hide">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold shrink-0 pr-1">
                        Filter:
                    </span>
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className="whitespace-nowrap px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wide transition-all duration-200 cursor-pointer shrink-0"
                            style={
                                activeCategory === cat
                                    ? { backgroundColor: '#02066F', color: '#fff' }
                                    : { backgroundColor: 'transparent', color: '#6b7280', border: '1px solid #e5e7eb' }
                            }
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* ── Content ──────────────────────────────────────── */}
            <div className="max-w-6xl mx-auto px-6 py-12 space-y-14">

                {/* Featured Post */}
                {featured && (
                    <Link href={`/blog/${featured.slug}`} className="group block">
                        <article className="grid md:grid-cols-5 rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 bg-white">

                            {/* Image — 3 of 5 cols */}
                            <div className="relative md:col-span-3 h-64 md:h-auto min-h-[300px] overflow-hidden">
                                <Image
                                    src={featured.image}
                                    alt={featured.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                                <span
                                    className="absolute top-4 left-4 text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full"
                                    style={{ backgroundColor: '#E90000', color: '#fff' }}
                                >
                                    Featured
                                </span>
                            </div>

                            {/* Content — 2 of 5 cols */}
                            <div className="md:col-span-2 p-8 md:p-10 flex flex-col justify-between">
                                <div>
                                    <span
                                        className="text-[11px] font-bold uppercase tracking-widest"
                                        style={{ color: categoryColors[featured.category] ?? '#02066F' }}
                                    >
                                        {featured.category}
                                    </span>
                                    <h2
                                        className="hero-font mt-2 mb-4 leading-tight group-hover:text-[#E90000] transition-colors duration-200"
                                        style={{ fontSize: 'clamp(1.35rem, 2.5vw, 1.75rem)', color: '#02066F' }}
                                    >
                                        {featured.title}
                                    </h2>
                                    <p className="font-primary text-gray-500 text-sm leading-relaxed line-clamp-4">
                                        {featured.excerpt}
                                    </p>
                                </div>

                                <div className="mt-8 pt-5 border-t border-gray-100 flex items-center justify-between gap-3 flex-wrap">
                                    <div>
                                        <p className="text-sm font-bold" style={{ color: '#02066F' }}>
                                            {featured.author}
                                        </p>
                                        <p className="text-[11px] text-gray-400 font-primary mt-0.5">
                                            {featured.date} · {featured.readTime}
                                        </p>
                                    </div>
                                    <span
                                        className="inline-flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full transition-all duration-200 group-hover:gap-3"
                                        style={{ backgroundColor: '#02066F', color: '#fff' }}
                                    >
                                        Read Article →
                                    </span>
                                </div>
                            </div>
                        </article>
                    </Link>
                )}

                {/* Posts Grid */}
                {rest.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                        {rest.map((post) => (
                            <Link
                                key={post.id}
                                href={`/blog/${post.slug}`}
                                className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
                            >
                                <div className="relative h-48 overflow-hidden">
                                    <Image
                                        src="/home/conf.png"
                                        alt={post.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <span
                                        className="absolute bottom-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
                                        style={{
                                            backgroundColor: categoryColors[post.category] ?? '#02066F',
                                            color: '#fff',
                                        }}
                                    >
                                        {post.category}
                                    </span>
                                </div>

                                <div className="p-5 flex flex-col flex-1">
                                    <p className="text-[11px] text-gray-400 font-primary mb-2 tracking-wide">
                                        {post.date} · {post.readTime}
                                    </p>
                                    <h3
                                        className="heading-primary text-[0.95rem] leading-snug mb-2 group-hover:text-[#E90000] transition-colors"
                                        style={{ color: '#02066F' }}
                                    >
                                        {post.title}
                                    </h3>
                                    <p className="font-primary text-gray-500 text-sm leading-relaxed flex-1 line-clamp-3">
                                        {post.excerpt}
                                    </p>

                                    <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
                                        <p className="text-xs font-semibold text-gray-500">{post.author}</p>
                                        <span
                                            className="text-xs font-bold flex items-center gap-1 group-hover:gap-2 transition-all"
                                            style={{ color: '#E90000' }}
                                        >
                                            Read →
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}

                {filtered.length === 0 && (
                    <div className="text-center py-24 text-gray-400 font-primary text-sm">
                        No posts in this category yet. Check back soon.
                    </div>
                )}
            </div>

            {/* ── Subscribe Strip ───────────────────────────────── */}
            <section className="border-t border-gray-100 bg-gray-50">
                <div className="max-w-2xl mx-auto px-6 py-20 text-center">
                    <span
                        className="inline-block text-[11px] tracking-[0.2em] uppercase font-bold px-3 py-1 rounded-full mb-5"
                        style={{ backgroundColor: '#02066F', color: '#fff' }}
                    >
                        Stay Connected
                    </span>
                    <h2
                        className="hero-font mb-3"
                        style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', color: '#02066F' }}
                    >
                        Never Miss a Word
                    </h2>
                    <p className="font-primary text-gray-500 mb-10 text-sm">
                        Get our latest devotionals and church updates straight to your inbox.
                    </p>
                    <div className="flex gap-3 max-sm:flex-col">
                        <input
                            type="email"
                            placeholder="Your email address"
                            className="flex-1 px-5 py-3.5 rounded-full font-primary text-gray-700 bg-white border border-gray-200 focus:outline-none focus:border-[#02066F] placeholder-gray-400 text-sm"
                        />
                        <button
                            className="px-7 py-3.5 rounded-full font-bold text-sm whitespace-nowrap transition-all duration-200 hover:opacity-90 cursor-pointer"
                            style={{ backgroundColor: '#E90000', color: '#fff' }}
                        >
                            Subscribe
                        </button>
                    </div>
                </div>
            </section>

        </main>
    )
}