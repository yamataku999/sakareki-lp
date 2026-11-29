import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import AboutSection from "@/components/AboutSection";
import FeaturesSection from "@/components/FeaturesSection";
import RecordingMethodsSection from "@/components/RecordingMethodsSection";
import WhyItMattersSection from "@/components/WhyItMattersSection";
import HowToUseSection from "@/components/HowToUseSection";
import TargetUsersSection from "@/components/TargetUsersSection";
import PhilosophySection from "@/components/PhilosophySection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { faq } from "@/lib/content";

export default function Home() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Header />
      <main className="flex flex-col">
        <Hero />
        <ProblemSection />
        <AboutSection />
        <FeaturesSection />
        <RecordingMethodsSection />
        <WhyItMattersSection />
        <HowToUseSection />
        <TargetUsersSection />
        <PhilosophySection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
