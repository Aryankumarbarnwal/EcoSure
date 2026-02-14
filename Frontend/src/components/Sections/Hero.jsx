import Globe from "../3D/Globe";
import FadeIn from "../Animations/FadeIn";
import Button from "../Common/Button";
import ParticleBackground from "../Animations/ParticleBackground";
import FloatingIcons from "../3D/FloatingIcons";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-emerald-50 via-white to-emerald-100 px-10 overflow-hidden">
      <ParticleBackground />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        <FadeIn direction="left">
          <div>
            <span className="inline-block mb-4 px-4 py-1 text-sm rounded-full bg-emerald-100 text-emerald-700">
              Trusted Global Certification Body
            </span>

            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
              Organic, Food Safety & Sustainable  
              <span className="text-emerald-600"> Certification Across the Globe</span>
            </h1>

            <p className="mt-6 text-gray-600 max-w-xl">
              Supporting organizations worldwide with internationally
              recognized certification services.
            </p>

            <div className="mt-8 flex gap-4">
              <Button text="Get Certified" />
              <Button text="Explore Services" variant="outline" />
            </div>
          </div>
        </FadeIn>

        <FadeIn direction="right">
          <div className="relative h-[480px] rounded-3xl bg-white/40 backdrop-blur-xl shadow-2xl overflow-hidden">
            <Globe />
            <FloatingIcons />
            <div className="absolute inset-0 rounded-3xl ring-1 ring-emerald-200"></div>
          </div>
        </FadeIn>

      </div>
    </section>
  );
};

export default Hero;
