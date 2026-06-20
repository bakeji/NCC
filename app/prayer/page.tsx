import Footer from "@/components/footer";
import Header from "@/components/header";
import HeroSection from "@/components/prayer/herosection";
import PrayerRequestPage from "@/components/prayer/prayerPage";

export default function PrayerPage(){
    return(
        <div>

            <section className="relative bg-[#02066F] overflow-hidden "  style={{
                    backgroundImage:
                    "radial-gradient(circle at 20% 50%, #C9A84C 0%, transparent 60%), radial-gradient(circle at 80% 20%, #ffffff 0%, transparent 50%)",
                }}>
                
                <Header />
                <HeroSection />
                {/* <div
                className="absolute inset-0 opacity-10"
               
                /> */}
            </section>

            <PrayerRequestPage />
            <Footer />
        </div>
    )
}