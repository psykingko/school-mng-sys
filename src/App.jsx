import {
  Navbar,
  Hero,
  TrustedBy,
  WhyUs,
  Features,
  DetailedFeatures,
  Benefits,
  HowItWorks,
  FAQ,
  Testimonials,
  GetStarted,
  CTASection,
  Footer,
} from "./sections";

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main>
        <Hero />
        <TrustedBy />
        <WhyUs />
        <Features />
        <Benefits />
        <DetailedFeatures />
        <HowItWorks />
        <FAQ />
        <Testimonials />
        <GetStarted />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
