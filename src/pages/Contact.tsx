import { GlassCard } from '../components/GlassCard';
import { useState } from 'react';
import { Mail, Phone, MapPin, MessageCircle, Send, Clock } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="mb-6 bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
            Get in Touch
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto">
            Have questions? Our team is here to help you succeed
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <GlassCard className="p-8" hover>
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/30">
                <MapPin className="w-7 h-7 text-white" />
              </div>
              <h4 className="mb-3 text-white">Visit Us</h4>
              <p className="text-sm text-gray-400 leading-relaxed">
                Trivandrum<br />
                Kerala, India
              </p>
            </GlassCard>

            <GlassCard className="p-8" hover>
              <div className="bg-gradient-to-br from-purple-500 to-cyan-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-purple-500/30">
                <Mail className="w-7 h-7 text-white" />
              </div>
              <h4 className="mb-3 text-white">Email Us</h4>
              <p className="text-sm text-gray-400 leading-relaxed">
                connect@denstack.in
              </p>
            </GlassCard>

            <GlassCard className="p-8" hover>
              <div className="bg-gradient-to-br from-cyan-500 to-blue-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-cyan-500/30">
                <Phone className="w-7 h-7 text-white" />
              </div>
              <h4 className="mb-3 text-white">Call Us</h4>
              <p className="text-sm text-gray-400 leading-relaxed">
                +91 89438 65080
              </p>
            </GlassCard>

            <GlassCard className="p-8 bg-gradient-to-br from-green-900/20 to-emerald-900/20 border-green-500/20" hover>
              <div className="bg-gradient-to-br from-green-400 to-emerald-400 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-green-500/30">
                <MessageCircle className="w-7 h-7 text-white" />
              </div>
              <h4 className="mb-3 text-white">WhatsApp</h4>
              <p className="text-sm text-gray-400 leading-relaxed mb-4">
                Chat with us instantly for quick support
              </p>
              <a
                href="https://wa.me/918943865080"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-none hover:shadow-2xl hover:shadow-green-500/30 transition-all duration-300 text-sm font-medium"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </GlassCard>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <GlassCard className="p-10">
              <h2 className="mb-8 text-white">Send us a message</h2>

              {submitted ? (
                <div className="text-center py-16">
                  <div className="bg-gradient-to-br from-green-400 to-emerald-400 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-green-500/30">
                    <Send className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="mb-3 text-white">Message Sent Successfully!</h3>
                  <p className="text-gray-400 leading-relaxed max-w-md mx-auto">
                    Thank you for contacting us. Our team will get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3.5 backdrop-blur-[32px] bg-white/[0.08] border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent text-white placeholder-gray-500 transition-all"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3.5 backdrop-blur-[24px] bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent text-white placeholder-gray-500 transition-all"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3.5 backdrop-blur-[24px] bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent text-white placeholder-gray-500 resize-none transition-all"
                      placeholder="How can we help you?"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-none hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-300 flex items-center justify-center gap-2 font-semibold"
                  >
                    <Send className="w-5 h-5" />
                    Send Message
                  </button>
                </form>
              )}
            </GlassCard>

            <GlassCard className="mt-6 p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-white">Business Hours</h4>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-white/5 rounded-xl">
                  <span className="text-sm text-gray-400">Monday - Friday:</span>
                  <span className="text-sm text-white font-semibold">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white/5 rounded-xl">
                  <span className="text-sm text-gray-400">Saturday:</span>
                  <span className="text-sm text-white font-semibold">10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white/5 rounded-xl">
                  <span className="text-sm text-gray-400">Sunday:</span>
                  <span className="text-sm text-white font-semibold">Closed</span>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}