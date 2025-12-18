import { GlassCard } from '../components/GlassCard';
import { Building2, Stethoscope, FlaskConical, Smartphone, ArrowRight, Package } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Products() {
  const products = [
    {
      icon: Building2,
      name: 'Hospital Management System',
      description: 'Complete end-to-end hospital operations management including staff, inventory, billing, and patient management. Real-time dashboards and analytics for data-driven decisions.',
      features: ['Patient Management', 'Staff Scheduling', 'Inventory Control', 'Billing & Insurance'],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Stethoscope,
      name: 'Clinic / Dental ERP',
      description: 'Specialized ERP solution for clinics and dental practices. Manage appointments, treatments, and patient history with ease and precision.',
      features: ['Appointment Booking', 'Treatment Planning', 'Digital Records', 'Follow-up Management'],
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: FlaskConical,
      name: 'Lab Management Module',
      description: 'Streamline your laboratory operations with automated test tracking, result management, and quality control systems for accurate diagnostics.',
      features: ['Test Management', 'Result Tracking', 'Quality Control', 'Equipment Management'],
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: Smartphone,
      name: 'Patient App',
      description: 'Mobile application for patients to book appointments, view test results, access medical records, and communicate with healthcare providers seamlessly.',
      features: ['Book Appointments', 'View Reports', 'Telemedicine', 'Medication Reminders'],
      color: 'from-orange-500 to-red-500',
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 backdrop-blur-[32px] bg-white/[0.08] border border-white/20 rounded-full text-purple-300 text-sm font-medium mb-6 shadow-xl shadow-purple-500/10">
            <Package className="w-4 h-4" />
            Complete Healthcare Solutions
          </div>
          <h1 className="mb-6 bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
            Our Products
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed max-w-3xl mx-auto">
            Comprehensive suite of healthcare management modules designed to streamline your operations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {products.map((product, index) => {
            const Icon = product.icon;
            return (
              <GlassCard key={index} className="p-10 group" hover>
                <div className={`bg-gradient-to-br ${product.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-2xl shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-all duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="mb-4 text-white">{product.name}</h3>
                <p className="text-gray-400 mb-6 leading-relaxed">{product.description}</p>
                
                <div className="mb-8">
                  <p className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wide">Key Features</p>
                  <ul className="space-y-2">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="text-sm text-gray-300 flex items-center gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-400 to-purple-400" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-3">
                  <button className="w-full px-6 py-3.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-none hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-300 font-semibold inline-flex items-center justify-center gap-2">
                    View Details
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <Link to="/subscription" className="block">
                    <button className="w-full px-6 py-3.5 backdrop-blur-[24px] bg-white/5 border border-white/10 rounded-none hover:bg-white/10 hover:shadow-lg transition-all duration-300 text-white font-medium flex items-center justify-center">
                      Subscribe Now
                    </button>
                  </Link>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </div>
  );
}