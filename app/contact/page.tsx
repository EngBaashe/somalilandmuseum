"use client";

import { useState } from "react";
import { 
  FiMapPin, FiPhone, FiMail, FiClock, FiSend, 
  FiFacebook, FiTwitter, FiInstagram, FiYoutube 
} from "react-icons/fi";
import { useLanguage } from "../components/LanguageProvider";

export default function ContactPage() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log("Form submitted:", formData);
      setSubmitStatus({ type: 'success', message: 'Thank you! Your message has been sent. We will reply within 48 hours.' });
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      setSubmitStatus({ type: 'error', message: 'Something went wrong. Please try again or call us directly.' });
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 6000);
    }
  };

  const departments = [
    { name: "General Inquiries", email: "info@somalilandmuseum.org", phone: "+252 63 1234567" },
    { name: "Research & Collections", email: "research@somalilandmuseum.org", phone: "+252 63 1234568" },
    { name: "Education & Tours", email: "education@somalilandmuseum.org", phone: "+252 63 1234569" },
    { name: "Press & Media", email: "media@somalilandmuseum.org", phone: "+252 63 1234570" },
  ];

  const socialLinks = [
    { icon: FiFacebook, href: "https://facebook.com", label: "Facebook" },
    { icon: FiTwitter, href: "https://twitter.com", label: "Twitter" },
    { icon: FiInstagram, href: "https://instagram.com", label: "Instagram" },
    { icon: FiYoutube, href: "https://youtube.com", label: "YouTube" },
  ];

  const mapSrc = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3958.550230851141!2d44.062585!3d9.560000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x162c4c8a4e5b8c1f%3A0x8e1b9c0b7c1f8a3!2sHargeisa%2C%20Somaliland!5e0!3m2!1sen!2s!4v1712345678901!5m2!1sen!2s";

  return (
    <div className="bg-white text-gray-800">
      {/* Hero Section with Background Image */}
      <section className="relative bg-gradient-to-r from-green-900 to-green-700 text-white py-16 md:py-20 overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('/images/heroimage.jpg')" }}
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/30" />
        
        <div className="container-custom relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-4">
            {t("contact.title")}
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-green-50">
            We're here to help. Reach out to us for inquiries, partnerships, or to plan your visit.
          </p>
        </div>
      </section>

      <div className="container-custom py-12 md:py-16">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden h-fit lg:sticky lg:top-24">
            <div className="bg-green-800 px-6 py-4">
              <h2 className="text-2xl font-serif font-bold text-white">Send a Message</h2>
            </div>
            <div className="p-6">
              {submitStatus && (
                <div className={`mb-4 p-3 rounded-md text-sm ${
                  submitStatus.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {submitStatus.message}
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
                    placeholder="Inquiry topic"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition resize-none"
                    placeholder="Your message..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary flex items-center justify-center gap-2 py-3 disabled:opacity-70"
                >
                  {isSubmitting ? "Sending..." : <><FiSend /> Send Message</>}
                </button>
              </form>
            </div>
          </div>

          {/* Right Column: Info, Departments, Social, Map */}
          <div className="space-y-8">
            {/* Main Contact Card */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
              <h2 className="text-2xl font-serif font-bold text-green-800 mb-4">Get in Touch</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <FiMapPin className="text-red-500 text-xl mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-800">Main Location</p>
                    <p className="text-gray-600">Independence Avenue, Hargeisa, Somaliland</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FiPhone className="text-red-500 text-xl mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-800">Phone</p>
                    <p className="text-gray-600">+252 63 1234567</p>
                    <p className="text-xs text-gray-400">Mon-Fri, 9am - 5pm</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FiMail className="text-red-500 text-xl mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-800">Email</p>
                    <p className="text-gray-600">info@somalilandmuseum.org</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FiClock className="text-red-500 text-xl mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-800">Opening Hours</p>
                    <p className="text-gray-600">Tuesday – Sunday: 9:00 AM – 5:00 PM</p>
                    <p className="text-gray-600">Closed on Mondays</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Department Contacts */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
              <h2 className="text-2xl font-serif font-bold text-green-800 mb-4">Department Contacts</h2>
              <div className="space-y-3">
                {departments.map((dept, idx) => (
                  <div key={idx} className="border-b border-gray-100 pb-3 last:border-0">
                    <p className="font-semibold text-gray-800">{dept.name}</p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm mt-1">
                      <a href={`mailto:${dept.email}`} className="text-red-600 hover:underline">{dept.email}</a>
                      <span className="text-gray-400">|</span>
                      <a href={`tel:${dept.phone}`} className="text-gray-600">{dept.phone}</a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
              <h2 className="text-2xl font-serif font-bold text-green-800 mb-4">Follow Us</h2>
              <div className="flex gap-4">
                {socialLinks.map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-green-100 text-green-700 flex items-center justify-center hover:bg-green-700 hover:text-white transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon size={20} />
                  </a>
                ))}
              </div>
            </div>

            {/* Map */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="relative pb-[56.25%] h-0 overflow-hidden">
                <iframe
                  src={mapSrc}
                  className="absolute top-0 left-0 w-full h-full"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="Museum location map"
                ></iframe>
              </div>
              <div className="p-4 bg-gray-50 text-center text-sm text-gray-500">
                <FiMapPin className="inline mr-1" /> Located in central Hargeisa, near the Independence Monument
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}