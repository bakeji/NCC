import Events from "@/components/events/eventpage";
import HeroSection from "@/components/events/heroSection";
import Footer from "@/components/footer";
import Header from "@/components/header";



export default function EventsPage(){
    return(
        <div>
            <div className="bg-[#0A1F44]">
            <Header />
            <HeroSection />
        </div>

        <Events />
        <Footer />
        </div>
    )
}