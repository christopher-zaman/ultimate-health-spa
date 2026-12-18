import Hero from "../components/Hero";
import FeaturedTreatments from "../components/FeaturedTreatments";
import AboutSection from "../components/AboutSection";
import ContactSection from "../components/ContactSection";
import FrequentlyAskedQuestions from "../components/FrequentlyAskedQuestions";
import Testimonials from "../components/Testimonials";
import { homeFaqs } from "../content/homeFaqs";
import BeforeAfterGallery from "../components/BeforeAfterGallery";
import FeaturedPromotions from "../components/FeaturedPromotions";

function Home() {
  return (
    <>
      <Hero />

      <FeaturedPromotions />
      
      <FeaturedTreatments />

      <AboutSection />

      <BeforeAfterGallery />

      <Testimonials />

      {/* Frequently Asked Questions */}
      <div className="bg-[#FCF8F2] px-6 py-20 md:py-28">
        <div className="mx-auto max-w-4xl">
          <p className="mb-5 text-sm font-medium uppercase tracking-[.25em] text-[#B68B3B]">
            Before Your Visit
          </p>

          <FrequentlyAskedQuestions
            faqs={homeFaqs}
            id="home-faq"
          />
        </div>
      </div>

      <ContactSection
        source="Home Page"
        headingLevel="h2"
        showMap
      />
    </>
  );
}

export default Home;