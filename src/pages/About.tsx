import { GlassCard } from '../components/GlassCard';
import { Target, Eye, CheckCircle, Users, Shield, Zap, Award, Building } from 'lucide-react';

export function About() {
  const reasons = [
    {
      icon: Users,
      title: 'User-Friendly Interface',
      description: 'Intuitive design that requires minimal training for maximum productivity',
    },
    {
      icon: Shield,
      title: 'Secure & Compliant',
      description: 'HIPAA compliant with enterprise-grade security and data protection',
    },
    {
      icon: Zap,
      title: 'Fast & Reliable',
      description: '99.9% uptime guarantee with lightning-fast performance',
    },
    {
      icon: Award,
      title: '24/7 Premium Support',
      description: 'Dedicated support team always ready to assist you',
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 backdrop-blur-[32px] bg-white/[0.08] border border-white/20 rounded-full text-cyan-300 text-sm font-medium mb-6 shadow-xl shadow-cyan-500/10">
            <Building className="w-4 h-4" />
            Healthcare Innovation Leaders
          </div>
          <h1 className="mb-6 bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
            About DENSTACK
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed max-w-3xl mx-auto">
            Empowering healthcare providers with intelligent software solutions
          </p>
        </div>

        <div className="space-y-16">
          {/* Company Introduction */}
          <div>
            <h3 className="mb-6 text-white">Who We Are</h3>
            <p className="text-gray-300 leading-relaxed text-lg">
              DENSTACK is a leading provider of cloud-based healthcare management solutions. 
              Founded by healthcare professionals and technology experts, we understand the unique 
              challenges faced by hospitals, clinics, and healthcare providers in today's fast-paced 
              environment. Our mission is to simplify healthcare operations through intelligent, 
              user-friendly software that empowers providers to focus on what matters most: delivering exceptional patient care.
            </p>
          </div>

          {/* Vision & Mission */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <GlassCard className="p-8" hover>
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/30">
                <Eye className="w-7 h-7 text-white" />
              </div>
              <h4 className="mb-4 text-white">Our Vision</h4>
              <p className="text-gray-300 leading-relaxed">
                To become the global standard for healthcare management software, enabling 
                healthcare providers worldwide to deliver exceptional patient care through 
                seamless digital transformation and innovation.
              </p>
            </GlassCard>

            <GlassCard className="p-8" hover>
              <div className="bg-gradient-to-br from-purple-500 to-cyan-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-purple-500/30">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h4 className="mb-4 text-white">Our Mission</h4>
              <p className="text-gray-300 leading-relaxed">
                To provide accessible, affordable, and comprehensive healthcare management 
                solutions that streamline operations, reduce administrative burden, and 
                improve patient outcomes through cutting-edge technology.
              </p>
            </GlassCard>
          </div>

          {/* Problem We Solve */}
          <div>
            <h3 className="mb-8 text-white">The Challenges We Address</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-blue-500/5 border border-blue-500/10 rounded-2xl">
                <CheckCircle className="w-6 h-6 text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-semibold mb-1">Fragmented Systems</p>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Healthcare providers often juggle multiple disconnected systems. We provide a unified, all-in-one solution that integrates seamlessly.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-purple-500/5 border border-purple-500/10 rounded-2xl">
                <CheckCircle className="w-6 h-6 text-purple-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-semibold mb-1">Manual Processes</p>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Time-consuming paperwork and manual data entry slow operations. We automate workflows for maximum efficiency and accuracy.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-cyan-500/5 border border-cyan-500/10 rounded-2xl">
                <CheckCircle className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-semibold mb-1">Limited Patient Engagement</p>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Traditional systems lack modern patient portals. We enable seamless patient-provider communication and engagement.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-green-500/5 border border-green-500/10 rounded-2xl">
                <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-semibold mb-1">High Operational Costs</p>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Enterprise solutions are prohibitively expensive. We offer flexible subscription plans for facilities of all sizes.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="mt-12">
        <h2 className="mb-10 text-center text-white">Why Choose DENSTACK</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <GlassCard key={index} className="p-8" hover>
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/30">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h4 className="mb-3 text-white">{reason.title}</h4>
                <p className="text-sm text-gray-400 leading-relaxed">{reason.description}</p>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </div>
  );
}