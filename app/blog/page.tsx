import BlogHero from "@/components/blogs/blogHero";
import BlogPage from "@/components/blogs/blogPage";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Subscribe from "@/components/Home/subscribe";

export default function Blogs() {
    return (
        <>
            <div
                className="bg-no-repeat bg-cover bg-center"
                style={{ backgroundImage: "url('/blog/blog-hero.png')" }}
            >
                <Header />
                <div className="max-w-6xl mx-auto px-6 py-24 md:py-32 flex items-end">
                    <BlogHero />
                </div>
            </div>
            <BlogPage />
            <Subscribe />
            <Footer />
        </>
    )
}