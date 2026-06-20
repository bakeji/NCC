import Footer from "@/components/footer";
import Header from "@/components/header";
import HeroSection from "@/components/prayer/herosection";
import Sermons from "@/components/prayer/sermons";
import TeachTheWord from "@/components/prayer/teach";

export default function Listen() {
    return (
        <section>
            <Header />
            <HeroSection />
            <TeachTheWord />
            <Sermons />
            <Footer />
        </section>
    )
}