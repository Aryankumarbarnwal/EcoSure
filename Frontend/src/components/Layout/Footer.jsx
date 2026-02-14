import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Facebook, Twitter, Linkedin, Instagram, 
  Mail, Phone, MapPin, ArrowUpRight,
  Globe, Shield, Users, Heart
} from 'lucide-react'

const Footer = () => {
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear())
  const [hoveredLink, setHoveredLink] = useState(null)
  
  const footerLinks = [
    {
      title: "Services",
      links: [
        { name: "ISO Certification", url: "/services#iso" },
        { name: "Training Programs", url: "/services#training" },
        { name: "Consulting", url: "/services#consulting" },
        { name: "Audit Services", url: "/services#audit" },
        { name: "Documentation", url: "/services#documentation" }
      ]
    },
    {
      title: "Industries",
      links: [
        { name: "Healthcare", url: "/industries#healthcare" },
        { name: "Manufacturing", url: "/industries#manufacturing" },
        { name: "Information Technology", url: "/industries#it" },
        { name: "Construction", url: "/industries#construction" },
        { name: "Education", url: "/industries#education" }
      ]
    },
    {
      title: "Company",
      links: [
        { name: "About Us", url: "/about" },
        { name: "Careers", url: "/careers" },
        { name: "Blog", url: "/blog" },
        { name: "Press", url: "/press" },
        { name: "Contact", url: "/contact" }
      ]
    },
    {
      title: "Legal",
      links: [
        { name: "Privacy Policy", url: "/privacy" },
        { name: "Terms of Service", url: "/terms" },
        { name: "Cookie Policy", url: "/cookies" },
        { name: "GDPR Compliance", url: "/gdpr" },
        { name: "Accessibility", url: "/accessibility" }
      ]
    }
  ]
  
  const socialLinks = [
    { icon: <Facebook className="w-5 h-5" />, url: "#", name: "Facebook" },
    { icon: <Twitter className="w-5 h-5" />, url: "#", name: "Twitter" },
    { icon: <Linkedin className="w-5 h-5" />, url: "#", name: "Linkedin" },
    { icon: <Instagram className="w-5 h-5" />, url: "#", name: "Instagram" }
  ]
  
  const certifications = [
    { name: "ISO 9001:2015", color: "bg-blue-500" },
    { name: "ISO 14001", color: "bg-green-500" },
    { name: "ISO 45001", color: "bg-orange-500" },
    { name: "ISO 27001", color: "bg-purple-500" }
  ]
  
  // Animated certification badges
  const CertificationBadge = ({ cert, index }) => {
    return (
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: index * 0.1, type: "spring", stiffness: 200 }}
        whileHover={{ scale: 1.1, rotate: 5 }}
        className="relative"
      >
        <div className={`w-12 h-12 rounded-full ${cert.color} flex items-center justify-center`}>
          <Shield className="w-6 h-6 text-white" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileHover={{ opacity: 1, y: 0 }}
          className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 bg-gray-900 text-white text-xs rounded-lg whitespace-nowrap"
        >
          {cert.name}
        </motion.div>
      </motion.div>
    )
  }
  
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                  <Globe className="w-7 h-7" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">OneCert<span className="text-blue-400">.</span></h2>
                  <p className="text-gray-400 text-sm">Global Certification Solutions</p>
                </div>
              </div>
              
              <p className="text-gray-400 mb-8">
                Providing world-class certification services across 50+ countries. 
                Trusted by industry leaders for quality, compliance, and excellence.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-4 mb-8">
                <a href="tel:+15551234567" className="flex items-center text-gray-300 hover:text-white transition-colors">
                  <Phone className="w-5 h-5 mr-3" />
                  +1 (555) 123-4567
                </a>
                <a href="mailto:info@onecert.com" className="flex items-center text-gray-300 hover:text-white transition-colors">
                  <Mail className="w-5 h-5 mr-3" />
                  info@onecert.com
                </a>
                <div className="flex items-start text-gray-300">
                  <MapPin className="w-5 h-5 mr-3 mt-1 flex-shrink-0" />
                  <span>123 Business Street, Suite 100<br />New York, NY 10001, USA</span>
                </div>
              </div>
              
              {/* Social Links */}
              <div className="flex space-x-4 mb-8">
                {socialLinks.map((social, idx) => (
                  <motion.a
                    key={idx}
                    href={social.url}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>
          
          {/* Links Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {footerLinks.map((column, colIdx) => (
              <motion.div
                key={colIdx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: colIdx * 0.1 }}
                viewport={{ once: true }}
              >
                <h3 className="text-lg font-semibold mb-6 text-white flex items-center">
                  {column.title}
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '2rem' }}
                    transition={{ delay: 0.3 }}
                    className="h-0.5 bg-blue-500 ml-3"
                  />
                </h3>
                <ul className="space-y-4">
                  {column.links.map((link, linkIdx) => (
                    <motion.li
                      key={linkIdx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: linkIdx * 0.05 + colIdx * 0.1 }}
                      viewport={{ once: true }}
                      onMouseEnter={() => setHoveredLink(link.name)}
                      onMouseLeave={() => setHoveredLink(null)}
                    >
                      <a
                        href={link.url}
                        className="flex items-center text-gray-400 hover:text-white group transition-colors"
                      >
                        <span className="mr-2">{link.name}</span>
                        <motion.div
                          animate={{
                            x: hoveredLink === link.name ? 5 : 0,
                            opacity: hoveredLink === link.name ? 1 : 0
                          }}
                          transition={{ duration: 0.2 }}
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </motion.div>
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
        
        {/* Certifications Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 pt-8 border-t border-gray-800"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="text-lg font-semibold mb-4 flex items-center">
                <Shield className="w-5 h-5 mr-2" />
                Accredited Certifications
              </h4>
              <div className="flex space-x-4">
                {certifications.map((cert, idx) => (
                  <CertificationBadge key={idx} cert={cert} index={idx} />
                ))}
              </div>
            </div>
            
            {/* Newsletter Signup */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="w-full md:w-auto"
            >
              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                <h4 className="font-semibold mb-3">Stay Updated</h4>
                <div className="flex">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-grow px-4 py-2 rounded-l-lg bg-gray-900 border border-gray-700 focus:outline-none focus:border-blue-500"
                  />
                  <button className="bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-2 rounded-r-lg font-semibold hover:opacity-90 transition-opacity">
                    Subscribe
                  </button>
                </div>
                <p className="text-gray-400 text-sm mt-3">
                  Get industry insights and updates
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
      
      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-gray-500 text-sm">
              © {currentYear} OneCert International. All rights reserved.
            </div>
            
            <div className="flex items-center space-x-6 text-sm">
              <motion.a
                href="/privacy"
                whileHover={{ scale: 1.05 }}
                className="text-gray-400 hover:text-white transition-colors"
              >
                Privacy Policy
              </motion.a>
              <motion.a
                href="/terms"
                whileHover={{ scale: 1.05 }}
                className="text-gray-400 hover:text-white transition-colors"
              >
                Terms of Service
              </motion.a>
              <motion.a
                href="/sitemap"
                whileHover={{ scale: 1.05 }}
                className="text-gray-400 hover:text-white transition-colors"
              >
                Sitemap
              </motion.a>
            </div>
            
            <div className="flex items-center text-gray-500 text-sm">
              <Heart className="w-4 h-4 mx-1 text-red-500 animate-pulse" />
              Made with passion for quality
            </div>
          </div>
          
          {/* Back to Top Button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-full flex items-center justify-center shadow-xl hover:shadow-2xl transition-all z-50"
            aria-label="Back to top"
          >
            <ArrowUpRight className="w-6 h-6 transform -rotate-45" />
          </motion.button>
        </div>
      </div>
    </footer>
  )
}

export default Footer