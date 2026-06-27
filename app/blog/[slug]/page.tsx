'use client'

import { use } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { useBlogs } from '@/lib/hooks/useblogs'
import { formatDate } from '@/lib/hooks/useDates'


export default function BlogDetailPage({
    params,
}: {
    params: Promise<{ slug: string }>
}) {
    const { slug } = use(params)

    const {blogs, loading} =useBlogs()

    const post = blogs.find((b) => b.id === slug)

   if (loading) return null               // wait for data
if (!post) notFound()  

    const related = blogs
        .filter((b) => b.id !== post.id && b.category === post.category)
        .slice(0, 3)

    const fallbackRelated = blogs
        .filter((b) => b.id !== post.id)
        .slice(0, 3)

    const relatedPosts = related.length > 0 ? related : fallbackRelated

    const categoryColors: Record<string, string> = {
        'Faith & Devotion': '#02066F',
        Prayer: '#02066F',
        Family: '#E90000',
        Theology: '#02066F',
        Community: '#E90000',
        'Bible Study': '#02066F',
    }

    return (
    

        <main className="min-h-screen bg-white">

            {/* ── Hero Image ───────────────────────────────────
                Full-width image below the transparent header.
                Header sits on top via z-index — no bg clash.
            ─────────────────────────────────────────────────── */}
            <section className="relative h-[52vh] min-h-85 max-h-130 overflow-hidden">
                <Image
                    src="/home/conf.png"
                    alt={post.title}
                    fill
                    className="object-cover"
                    priority
                />
                {/* Scrim: light at top (header reads clearly), dark at bottom (title reads clearly) */}
                <div
                    className="absolute inset-0"
                    style={{
                        background: 'linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.08) 40%, rgba(1,4,64,0.82) 100%)'
                    }}
                />

                {/* Back link — top left, below header space */}
                <div className="absolute top-6 left-6 z-10">
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm font-semibold bg-black/20 backdrop-blur-sm px-3 py-1.5 rounded-full transition-colors"
                    >
                        ← Back to Blog
                    </Link>
                </div>

                {/* Title pinned to bottom of hero */}
                <div className="absolute bottom-0 left-0 right-0 px-6 pb-8 max-w-4xl mx-auto">
                    <span
                        className="inline-block text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3"
                        style={{ backgroundColor: '#E90000', color: '#fff' }}
                    >
                        {post.category}
                    </span>
                    <h1
                        className="hero-font text-white leading-tight"
                        style={{ fontSize: 'clamp(1.6rem, 4vw, 2.6rem)' }}
                    >
                        {post.title}
                    </h1>
                </div>
            </section>

            {/* ── Author Meta Bar ───────────────────────────── */}
            <div className="border-b border-gray-100">
                <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between flex-wrap gap-4">
                    <div className="flex items-center gap-3">
                        <div
                            className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
                            style={{ backgroundColor: '#02066F' }}
                        >
                            {post.author.charAt(0)}
                        </div>
                        <div>
                            <p className="font-bold text-sm" style={{ color: '#02066F' }}>{post.author}</p>
                            {/* <p className="text-gray-400 text-[11px] font-primary">{post.authorRole}</p> */}
                        </div>
                    </div>
                    <div className="flex items-center gap-3 text-[11px] text-gray-400 font-primary">
                        {/* <span>{formatDate(post.created)}</span> */}
                        <span className="w-1 h-1 rounded-full bg-gray-300 inline-block" />
                        {/* <span>{post.readTime}</span> */}
                        <span className="w-1 h-1 rounded-full bg-gray-300 inline-block" />
                        <span
                            className="font-bold uppercase tracking-wider text-[10px] px-2 py-0.5 rounded-full"
                            style={{ backgroundColor: `${categoryColors[post.category] ?? '#02066F'}18`, color: categoryColors[post.category] ?? '#02066F' }}
                        >
                            {post.category}
                        </span>
                    </div>
                </div>
            </div>

            {/* ── Article Body ─────────────────────────────── */}
            <article className="max-w-2xl mx-auto px-6 py-14">

                {/* Pull quote */}
                <blockquote
                    className="border-l-[3px] pl-5 mb-10 font-primary italic text-lg leading-relaxed text-gray-600"
                    style={{ borderColor: '#E90000' }}
                >
                    {post.excerpt}
                </blockquote>

                {/* Body paragraphs */}
                <div className="space-y-6">
                    
                        <p
                            className="font-primary text-gray-700 leading-[1.95] text-[1.05rem]"
                        >
                            {post.content}
                        </p>
                </div>

                {/* Section divider */}
                <div className="my-14 flex items-center gap-4">
                    <div className="flex-1 h-px bg-gray-100" />
                    <div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-sm"
                        style={{ backgroundColor: '#02066F', color: '#fff' }}
                    >
                        ✝
                    </div>
                    <div className="flex-1 h-px bg-gray-100" />
                </div>

                {/* Author bio card */}
                <div className="rounded-2xl border border-gray-100 p-6 flex items-start gap-5 bg-gray-50">
                    <div
                        className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0"
                        style={{ backgroundColor: '#02066F' }}
                    >
                        {post.author.charAt(0)}
                    </div>
                    <div>
                        <p className="font-bold text-base" style={{ color: '#02066F' }}>{post.author}</p>
                        {/* <p className="text-gray-400 text-xs font-primary mb-2">{post.authorRole}</p> */}
                        {/* <p className="text-gray-600 text-sm font-primary leading-relaxed">
                            A devoted teacher and minister at New Covenant Church Ifako, committed to bringing the Word of God to life in practical, everyday terms.
                        </p> */}
                    </div>
                </div>

                {/* Back button */}
                <div className="mt-10 flex justify-center">
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-2 text-sm font-bold px-6 py-3 rounded-full border-2 transition-all duration-200 hover:bg-[#02066F] hover:text-white"
                        style={{ borderColor: '#02066F', color: '#02066F' }}
                    >
                        ← All Articles
                    </Link>
                </div>
            </article>

            {/* ── Related Posts ─────────────────────────────── */}
            {relatedPosts.length > 0 && (
                <section className="border-t border-gray-100 bg-gray-50">
                    <div className="max-w-6xl mx-auto px-6 py-16">
                        <div className="flex items-center gap-3 mb-10">
                            <div className="w-1 h-7 rounded-full" style={{ backgroundColor: '#E90000' }} />
                            <h2 className="heading-primary text-xl" style={{ color: '#02066F' }}>
                                More to Read
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                            {relatedPosts.map((rpost) => (
                                <Link
                                    key={rpost.id}
                                    href={`/blog/${rpost.id}`}
                                    className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
                                >
                                    <div className="relative h-44 overflow-hidden">
                                        <Image
                                            src="/home/conf.png"
                                            alt={rpost.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <span
                                            className="absolute bottom-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
                                            style={{ backgroundColor: '#02066F', color: '#fff' }}
                                        >
                                            {rpost.category}
                                        </span>
                                    </div>
                                    <div className="p-5 flex flex-col flex-1">
                                        {/* <p className="text-[11px] text-gray-400 font-primary mb-2">
                                            {rpost.date} · {rpost.readTime}
                                        </p> */}
                                        <h3
                                            className="heading-primary text-sm leading-snug flex-1 group-hover:text-[#E90000] transition-colors"
                                            style={{ color: '#02066F' }}
                                        >
                                            {rpost.title}
                                        </h3>
                                        <span
                                            className="mt-4 text-xs font-bold flex items-center gap-1 group-hover:gap-2 transition-all"
                                            style={{ color: '#E90000' }}
                                        >
                                            Read →
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

        </main>
    )
}