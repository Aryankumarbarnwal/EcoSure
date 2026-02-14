import Button from "../Common/Button";
import FadeIn from "../Animations/FadeIn";

const ContactForm = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-xl mx-auto px-6">
        <FadeIn>
          <h2 className="text-3xl font-bold text-center">
            Talk to Our Certification Experts
          </h2>

          <p className="text-center text-gray-600 mt-3">
            Get professional guidance for global certification requirements.
          </p>

          <form className="mt-10 bg-white rounded-2xl shadow-xl p-8 space-y-5">
            <input className="w-full border rounded-lg p-3" placeholder="Your Name" />
            <input className="w-full border rounded-lg p-3" placeholder="Email Address" />
            <textarea className="w-full border rounded-lg p-3" rows="4" placeholder="Your Message" />
            <Button text="Submit Enquiry" />
          </form>
        </FadeIn>
      </div>
    </section>
  );
};

export default ContactForm;
