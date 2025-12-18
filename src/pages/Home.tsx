import { GlassCard } from '../components/GlassCard';
import { Hospital, Calendar, User, FileText, ArrowRight, Shield, Zap, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Home() {
  const features = [
    {
      icon: Hospital,
      title: 'Hospital Management',
      description: 'Complete hospital operations management with real-time insights and analytics',
    },
    {
      icon: Calendar,
      title: 'Appointment Scheduling',
      description: 'Smart scheduling system with automated reminders and patient notifications',
    },
    {
      icon: User,
      title: 'Patient Portal',
      description: 'Secure patient access to medical records, reports, and health information',
    },
    {
      icon: FileText,
      title: 'Lab & Reports',
      description: 'Digital lab management with instant report generation and delivery',
    },
  ];

  const benefits = [
    'HIPAA Compliant & Secure',
    '99.9% Uptime Guarantee',
    '24/7 Premium Support',
    'Easy Integration',
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        {/* Enhanced Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-950/30 to-purple-950/30" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-cyan-500/5 rounded-full blur-[150px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-block">
                <span className="px-5 py-2.5 backdrop-blur-[32px] bg-white/[0.08] border border-white/20 rounded-full text-sm text-gray-300 shadow-xl shadow-blue-500/10">
                  ✨ Healthcare Management Redefined
                </span>
              </div>
              <h1 className="mb-6 bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
                Modern Healthcare Management with DENSTACK
              </h1>
              <p className="mb-4 text-gray-300 text-lg leading-relaxed">
                Transform your healthcare facility with our comprehensive SaaS platform. Streamline operations, enhance patient care, and drive efficiency.
              </p>
              
              <div className="grid grid-cols-2 gap-3 mb-8">
                {benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-gray-400">
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-3">
                <Link to="/products" className="block">
                  <button className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-none hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-300 font-semibold flex items-center justify-center">
                    Explore Products
                  </button>
                </Link>
                <div className="grid grid-cols-2 gap-3">
                  <Link to="/subscription" className="block">
                    <button className="w-full px-6 py-4 backdrop-blur-[24px] bg-white/5 border border-white/10 rounded-none hover:bg-white/10 hover:shadow-lg transition-all duration-300 text-white font-medium flex items-center justify-center">
                      View Pricing
                    </button>
                  </Link>
                  <Link to="/patient-register" className="block">
                    <button className="w-full px-6 py-4 backdrop-blur-[24px] bg-white/5 border border-white/10 rounded-none hover:bg-white/10 hover:shadow-lg transition-all duration-300 text-white font-medium flex items-center justify-center">
                      Get Started
                    </button>
                  </Link>
                </div>
              </div>
            </div>
            <div className="relative h-full min-h-[500px] lg:min-h-[600px]">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 mix-blend-overlay z-10"></div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1720180246349-584d40758674?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3NwaXRhbCUyMGludGVyaW9yfGVufDF8fHx8MTc2NTg3ODYyOXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Modern Hospital Interior"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-400/20 rounded-full text-purple-300 text-sm font-medium mb-6">
            <Shield className="w-4 h-4" />
            Trusted by Healthcare Professionals
          </div>
          <h2 className="mb-4 text-white">Comprehensive Healthcare Solutions</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Everything you need to run a modern healthcare facility efficiently
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <GlassCard key={index} className="p-8 group" hover>
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50 transition-all duration-300">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="mb-3 text-white">{feature.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
              </GlassCard>
            );
          })}
        </div>
      </section>

      {/* Image Showcase Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <GlassCard className="overflow-hidden group" hover>
            <div className="relative h-80 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent z-10"></div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1762190102324-116a615896da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwcHJvZmVzc2lvbmFsJTIwdGVhbXxlbnwxfHx8fDE3NjU5NjgyNzd8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Medical Professional Team"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-8">
              <h3 className="mb-3 text-white">Expert Healthcare Teams</h3>
              <p className="text-sm text-gray-400 leading-relaxed mb-4">
                Empower your medical professionals with tools designed for excellence in patient care and operational efficiency.
              </p>
              <Link to="/about" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm font-medium">
                Learn More
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </GlassCard>

          <GlassCard className="overflow-hidden group" hover>
            <div className="relative h-80 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent z-10"></div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758691463610-3c2ecf5fb3fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwdGVjaG5vbG9neSUyMHRhYmxldHxlbnwxfHx8fDE3NjU5NjgyNzd8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Healthcare Technology"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-8">
              <h3 className="mb-3 text-white">Advanced Technology</h3>
              <p className="text-sm text-gray-400 leading-relaxed mb-4">
                Cutting-edge digital solutions that integrate seamlessly with your existing workflows and infrastructure.
              </p>
              <Link to="/products" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm font-medium">
                View Products
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Call to Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <GlassCard className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-cyan-600/10"></div>
          <div className="relative p-12 lg:p-16 text-center">
            <h2 className="mb-6 text-white">Ready to Transform Your Healthcare Operations?</h2>
            <p className="mb-10 text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
              Join thousands of healthcare providers worldwide who trust DENSTACK for their daily operations and patient management.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/subscription" className="inline-block">
                <button className="px-10 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-none hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-300 inline-flex items-center gap-3 font-semibold">
                  Start Free Trial
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
              <Link to="/contact" className="inline-block">
                <button className="px-10 py-4 backdrop-blur-[24px] bg-white/5 border border-white/10 rounded-none hover:bg-white/10 hover:shadow-lg transition-all duration-300 text-white font-medium flex items-center justify-center">
                  Contact Sales
                </button>
              </Link>
            </div>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}