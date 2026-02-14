import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import FadeIn from '../Animations/FadeIn';

const testimonials = [
  {
    id: 1,
    name: "Rajesh Sharma",
    company: "Green Farms Organic",
    role: "CEO",
    content: "OneCert's organic certification helped us expand to European markets. Their team was professional and the process was seamless.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    id: 2,
    name: "Priya Patel",
    company: "Spice Exporters Ltd",
    role: "Export Manager",
    content: "The food safety certification process was thorough yet efficient. We passed all audits on first attempt. Highly recommended!",
    rating: 5,
    image: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    id: 3,
    name: "David Chen",
    company: "Global Food Inc",
    role: "Operations Director",
    content: "Their sustainability certification gave us competitive edge in US markets. The documentation support was exceptional.",
    rating: 4,
    image: "https://randomuser.me/api/portraits/men/67.jpg"
  },
  {
    id: 4,
    name: "Maria Gonzalez",
    company: "Fresh Harvest Co.",
    role: "Quality Head",
    content: "Working with OneCert transformed our compliance approach. Their auditors are knowledgeable and supportive.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/women/68.jpg"
  }
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prev = () => {
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const goToSlide = (index) => {
    setCurrent(index);
  };

  return (
    <section className="py-24 bg-gradient-to-b from-emerald-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn>
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-2xl mb-6">
              <Quote className="w-8 h-8 text-emerald-600" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Trusted by Industry Leaders
            </h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              See what our global clients say about our certification services
            </p>
          </div>
        </FadeIn>

        {/* Testimonial Slider */}
        <FadeIn delay={0.2}>
          <div className="relative max-w-4xl mx-auto">
            {/* Navigation Buttons */}
            <button
              onClick={prev}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 bg-white p-3 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all z-10"
            >
              <ChevronLeft className="w-6 h-6 text-emerald-600" />
            </button>
            
            <button
              onClick={next}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 bg-white p-3 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all z-10"
            >
              <ChevronRight className="w-6 h-6 text-emerald-600" />
            </button>

            {/* Testimonial Card */}
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-12 overflow-hidden">
              <div className="flex flex-col md:flex-row items-center gap-8">
                {/* Client Image */}
                <div className="relative">
                  <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg">
                    <img 
                      src={testimonials[current].image} 
                      alt={testimonials[current].name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-emerald-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Verified
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-5 h-5 ${i < testimonials[current].rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`} 
                      />
                    ))}
                  </div>

                  <p className="text-gray-700 text-lg italic mb-6">
                    "{testimonials[current].content}"
                  </p>

                  <div>
                    <h4 className="font-bold text-xl text-gray-900">
                      {testimonials[current].name}
                    </h4>
                    <p className="text-gray-600">
                      {testimonials[current].role}, {testimonials[current].company}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Indicators */}
            <div className="flex justify-center mt-8 space-x-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === current 
                      ? 'bg-emerald-600 w-8' 
                      : 'bg-emerald-200 hover:bg-emerald-400'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Stats Bar */}
        <FadeIn delay={0.4}>
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-white/60 backdrop-blur-sm rounded-2xl border border-white/40">
              <div className="text-3xl font-bold text-emerald-600">4.9/5</div>
              <div className="text-gray-600 mt-2">Average Rating</div>
            </div>
            <div className="text-center p-6 bg-white/60 backdrop-blur-sm rounded-2xl border border-white/40">
              <div className="text-3xl font-bold text-emerald-600">98%</div>
              <div className="text-gray-600 mt-2">Audit Success Rate</div>
            </div>
            <div className="text-center p-6 bg-white/60 backdrop-blur-sm rounded-2xl border border-white/40">
              <div className="text-3xl font-bold text-emerald-600">24-48h</div>
              <div className="text-gray-600 mt-2">Response Time</div>
            </div>
            <div className="text-center p-6 bg-white/60 backdrop-blur-sm rounded-2xl border border-white/40">
              <div className="text-3xl font-bold text-emerald-600">50+</div>
              <div className="text-gray-600 mt-2">Countries Reached</div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default Testimonials;