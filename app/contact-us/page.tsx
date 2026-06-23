import ContactPage from "@/components/contact/contactPage";
import HeroSection from "@/components/contact/herosection";
import Footer from "@/components/footer";
import Header from "@/components/header";

export default function ContactUs(){
    return(
        <div>
            <div className="relative bg-[#02066F] overflow-hidden" style={{
            backgroundImage:
              "radial-gradient(circle at 30% 70%, #C9A84C 0%, transparent 60%), radial-gradient(circle at 80% 20%, #ffffff 0%, transparent 50%)",
          }}>
                <Header />
                <HeroSection />
            </div>
              <ContactPage />
              <Footer />
        </div>
      
    )
}