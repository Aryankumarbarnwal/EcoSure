import Hero from "../components/Sections/Hero";
import ServicesSection from "../components/Sections/ServicesSection";
import Stats from "../components/Sections/Stats";
import ContactForm from "../components/Sections/ContactForm";
import Testimonials from "../components/Sections/Testimonials";

const Home = () => {
  return (
    <>
      <Hero />
      <ServicesSection />
      <Stats />
      <Testimonials />
      <ContactForm />
    </>
  );
};

export default Home;
