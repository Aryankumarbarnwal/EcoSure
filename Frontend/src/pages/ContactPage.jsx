import { useState } from 'react';
import { 
  Send, Phone, Mail, MapPin, Clock, MessageSquare,
  CheckCircle, XCircle 
} from 'lucide-react';
import Navbar from '../components/Layout/Navbar';
import Footer from '../components/Layout/Footer';
import FadeIn from '../components/Animations/FadeIn';
import Button from '../components/Common/Button';
import toast from 'react-hot-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      toast.success('Message sent successfully! We will contact you within 24 hours.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        message: ''
      });
      setIsSubmitting(false);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: ['+1 (555) 123-4567', '+1 (555) 987-6543'],
      color: 'bg-blue-500'
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['info@onecert.com', 'support@onecert.com'],
      color: 'bg-emerald-500'
    },
    {
      icon: MapPin,
      title: 'Headquarters',
      details: ['123 Global Street, Suite 500', 'San Francisco, CA 94107'],
      color: 'bg-purple-500'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: ['Mon-Fri: 9:00 AM - 6:00 PM', 'Sat: 10:00 AM - 2:00 PM'],
      color: 'bg-orange-500'
    }
  ];

  const regionalOffices = [
    {
      region: 'North America',
      address: 'New York Office: 456 Business Ave, NYC',
      phone: '+1 (212) 555-7890'
    },
    {
      region: 'Europe',
      address: 'London Office: 789 Global Lane, London',
      phone: '+44 20 7123 4567'
    },
    {
      region: 'Asia Pacific',
      address: 'Singapore Office: 101 Marina Blvd, Singapore',
      phone: '+65 6123 4567'
    },
    {
      region: 'Middle East',
      address: 'Dubai Office: Sheikh Zayed Road, Dubai',
      phone: '+971 4 123 4567'
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-emerald-50 to-blue-50">
        <div className="container mx-auto px-6">
          <FadeIn>
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                Get in <span className="text-emerald-600">Touch</span>
              </h1>
              <p className="text-xl text-gray-600 mb-10">
                Have questions about certification? Our team is ready to help you 
                navigate global compliance requirements.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <FadeIn key={index} delay={index * 0.1}>
                  <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 border border-gray-100">
                    <div className={`w-14 h-14 ${info.color} rounded-2xl flex items-center justify-center mb-6`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">
                      {info.title}
                    </h3>
                    <div className="space-y-2">
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-gray-600">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <FadeIn direction="left">
              <div className="bg-white rounded-3xl p-10 shadow-xl">
                <div className="flex items-center mb-8">
                  <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mr-4">
                    <MessageSquare className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900">
                      Send a Message
                    </h2>
                    <p className="text-gray-600">
                      Fill out the form below and we'll get back to you shortly
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition"
                        placeholder="John Smith"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        Company
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition"
                        placeholder="Your Company Name"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Service Interested In *
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition"
                    >
                      <option value="">Select a service</option>
                      <option value="organic">Organic Certification</option>
                      <option value="food-safety">Food Safety Certification</option>
                      <option value="sustainability">Sustainability Certification</option>
                      <option value="global-access">Global Market Access</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Your Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="5"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition resize-none"
                      placeholder="Tell us about your certification needs..."
                    ></textarea>
                  </div>

                  <Button
                    type="submit"
                    text={isSubmitting ? 'Sending...' : 'Send Message'}
                    icon={isSubmitting ? null : <Send className="w-5 h-5" />}
                    disabled={isSubmitting}
                    className="w-full py-4 text-lg"
                  />
                </form>
              </div>
            </FadeIn>

            {/* Map & Regional Offices */}
            <FadeIn direction="right">
              <div>
                {/* Map Placeholder */}
                <div className="bg-gradient-to-br from-emerald-500 to-blue-500 rounded-3xl h-64 mb-8 flex items-center justify-center">
                  <div className="text-center text-white">
                    <MapPin className="w-12 h-12 mx-auto mb-4" />
                    <h3 className="text-xl font-bold">Interactive World Map</h3>
                    <p className="text-emerald-100">Showing our global offices</p>
                  </div>
                </div>

                <div className="bg-white rounded-3xl p-8 shadow-xl">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">
                    Regional Offices
                  </h3>
                  
                  <div className="space-y-6">
                    {regionalOffices.map((office, index) => (
                      <div key={index} className="flex items-start space-x-4 p-4 rounded-xl hover:bg-emerald-50 transition-colors">
                        <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <MapPin className="w-5 h-5 text-emerald-600" />
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900">{office.region}</h4>
                          <p className="text-gray-600 text-sm mt-1">{office.address}</p>
                          <p className="text-emerald-600 font-medium text-sm mt-1">
                            {office.phone}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Response Time Info */}
                  <div className="mt-10 p-6 bg-emerald-50 rounded-2xl">
                    <div className="flex items-center space-x-3 mb-4">
                      <CheckCircle className="w-6 h-6 text-emerald-600" />
                      <h4 className="font-bold text-gray-900">Quick Response Guarantee</h4>
                    </div>
                    <p className="text-gray-600">
                      We respond to all inquiries within <strong>24 hours</strong> during 
                      business days. Urgent queries are prioritized.
                    </p>
                  </div>

                  {/* Emergency Contact */}
                  <div className="mt-6 p-6 bg-red-50 rounded-2xl">
                    <div className="flex items-center space-x-3 mb-4">
                      <XCircle className="w-6 h-6 text-red-600" />
                      <h4 className="font-bold text-gray-900">Emergency Support</h4>
                    </div>
                    <p className="text-gray-600 mb-3">
                      For urgent certification issues outside business hours:
                    </p>
                    <p className="text-red-600 font-bold">
                      Emergency Line: +1 (555) 911-CERT
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* FAQ Teaser */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Common Questions Before Contacting
            </h2>
            <div className="grid md:grid-cols-2 gap-8 text-left">
              <div className="p-6 bg-gray-50 rounded-2xl">
                <h4 className="font-bold text-gray-900 mb-2">
                  What documents do I need?
                </h4>
                <p className="text-gray-600 text-sm">
                  Typically: Business registration, quality manual, process flowcharts, 
                  and previous audit reports if any.
                </p>
              </div>
              <div className="p-6 bg-gray-50 rounded-2xl">
                <h4 className="font-bold text-gray-900 mb-2">
                  How much does certification cost?
                </h4>
                <p className="text-gray-600 text-sm">
                  Costs vary based on company size, industry, and certification scope. 
                  Contact us for a customized quote.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;