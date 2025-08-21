import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import PainPointsSection from "@/components/pain-points-section";
import SolutionSection from "@/components/solution-section";
import BenefitsSection from "@/components/benefits-section";
import HowItWorksSection from "@/components/how-it-works-section";
import TrustSection from "@/components/trust-section";
import ContactFormSection from "@/components/contact-form-section";
import FinalCTASection from "@/components/final-cta-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <PainPointsSection />
      <SolutionSection />
      <BenefitsSection />
      <HowItWorksSection />
      <TrustSection />
      <ContactFormSection />
      <FinalCTASection />
      <Footer />
    </div>
  );
}
