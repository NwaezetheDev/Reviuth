import {
  Header,
  HeroSection,
  FeatureSection,
  HowItWorks,
  Testimonials,
  Comparison,
  CTASection,
  Footer,
} from "@/components";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <HeroSection />
        <FeatureSection />
        <HowItWorks />
        <Comparison />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
