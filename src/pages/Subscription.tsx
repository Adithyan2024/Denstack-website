import { GlassCard } from '../components/GlassCard';
import { Check, Sparkles, Crown, Zap, CreditCard } from 'lucide-react';
import { useState } from 'react';

export function Subscription() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const plans = [
    {
      name: 'Basic Plan',
      price: '$49',
      popular: false,
      icon: Zap,
      description: 'Perfect for small clinics',
      features: [
        'Up to 50 patients',
        'Basic appointment scheduling',
        'Patient portal access',
        'Email support',
        '5 GB storage',
        'Monthly reports',
      ],
    },
    {
      name: 'Professional Plan',
      price: '$149',
      popular: true,
      icon: Sparkles,
      description: 'Ideal for growing practices',
      features: [
        'Up to 500 patients',
        'Advanced scheduling & reminders',
        'Lab management module',
        'Priority support',
        '50 GB storage',
        'Real-time analytics',
        'Mobile app access',
        'API integration',
      ],
    },
    {
      name: 'Enterprise Plan',
      price: '$349',
      popular: false,
      icon: Crown,
      description: 'For large healthcare facilities',
      features: [
        'Unlimited patients',
        'All Professional features',
        'Multi-location support',
        'Dedicated account manager',
        '500 GB storage',
        'Custom integrations',
        'White-label option',
        'Advanced security features',
        'Training sessions',
      ],
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 backdrop-blur-[32px] bg-white/[0.08] border border-white/20 rounded-full text-green-300 text-sm font-medium mb-6 shadow-xl shadow-green-500/10">
            <CreditCard className="w-4 h-4" />
            Flexible Pricing Plans
          </div>
          <h1 className="mb-6 bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
            Choose Your Plan
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed max-w-3xl mx-auto">
            Select the perfect subscription plan for your healthcare facility
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {plans.map((plan, index) => {
            const IconComponent = plan.icon;
            return (
              <GlassCard
                key={index}
                className={`p-8 relative ${plan.popular ? 'ring-2 ring-blue-400/50 shadow-2xl shadow-blue-500/20 scale-105' : ''}`}
                hover
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="bg-gradient-to-r from-blue-500 to-purple-500 px-6 py-2 rounded-full flex items-center gap-2 shadow-xl shadow-blue-500/30">
                      <Sparkles className="w-4 h-4 text-white" />
                      <span className="text-sm font-semibold text-white">Most Popular</span>
                    </div>
                  </div>
                )}

                <div className="text-center mb-8">
                  <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-500/30">
                    <IconComponent className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="mb-2 text-white">{plan.name}</h3>
                  <p className="text-sm text-gray-400 mb-4">{plan.description}</p>
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="text-white text-5xl font-bold">{plan.price}</span>
                    <span className="text-gray-400">/month</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => setSelectedPlan(plan.name)}
                  className={`w-full py-4 rounded-none transition-all duration-300 font-semibold flex items-center justify-center ${
                    plan.popular
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-2xl hover:shadow-blue-500/30'
                      : 'backdrop-blur-[24px] bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:shadow-lg'
                  }`}
                >
                  Choose {plan.name}
                </button>
              </GlassCard>
            );
          })}
        </div>

        {selectedPlan && (
          <GlassCard className="p-10 text-center bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/20">
            <div className="bg-gradient-to-br from-green-400 to-emerald-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-green-500/30">
              <Check className="w-8 h-8 text-white" />
            </div>
            <h3 className="mb-3 text-white">Thank you for choosing {selectedPlan}!</h3>
            <p className="text-gray-400 leading-relaxed max-w-2xl mx-auto">
              Our team will contact you shortly to complete your subscription setup and get you started with DENSTACK.
            </p>
          </GlassCard>
        )}

        <div className="mt-12 text-center">
          <GlassCard className="p-6 inline-block">
            <p className="text-sm text-gray-400">
              <span className="text-white font-semibold">14-day free trial</span> • No credit card required • Cancel anytime • <span className="text-white font-semibold">Money-back guarantee</span>
            </p>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}