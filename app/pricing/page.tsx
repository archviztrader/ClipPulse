'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check, ArrowLeft, Zap, Crown, Star, Rocket } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: 'Free',
      icon: Zap,
      price: { monthly: 0, yearly: 0 },
      description: 'Perfect for getting started',
      features: [
        '250 credits per month',
        'HD exports',
        'Basic templates',
        'Community support',
        'Watermark on videos'
      ],
      limitations: [
        'Limited to 720p quality',
        'ClipPulse watermark'
      ],
      color: 'from-gray-500 to-gray-600',
      popular: false
    },
    {
      name: 'Pro',
      icon: Crown,
      price: { monthly: 19, yearly: 15 },
      description: 'Best for content creators',
      features: [
        '2,500 credits per month',
        'Full HD & 4K exports',
        'Premium templates',
        'Priority support',
        'No watermark',
        'Custom branding',
        'Advanced AI features',
        'Bulk export'
      ],
      limitations: [],
      color: 'from-primary-500 to-primary-600',
      popular: true
    },
    {
      name: 'Agency',
      icon: Rocket,
      price: { monthly: 49, yearly: 39 },
      description: 'For teams and agencies',
      features: [
        '10,000 credits per month',
        'Everything in Pro',
        'Team collaboration',
        'White-label solution',
        'API access',
        'Custom integrations',
        'Dedicated account manager',
        'SLA guarantee'
      ],
      limitations: [],
      color: 'from-purple-500 to-purple-600',
      popular: false
    },
    {
      name: 'Enterprise',
      icon: Star,
      price: { monthly: 'Custom', yearly: 'Custom' },
      description: 'For large organizations',
      features: [
        'Unlimited credits',
        'Everything in Agency',
        'Custom deployment',
        'Advanced security',
        'Custom AI training',
        'Premium integrations',
        '24/7 phone support',
        'Success manager'
      ],
      limitations: [],
      color: 'from-gradient-to-r from-orange-500 to-red-500',
      popular: false
    }
  ];

  const faqs = [
    {
      question: 'What are credits and how do they work?',
      answer: 'Credits are used to generate videos. Each video creation uses credits based on length and complexity. A typical 60-second video uses about 10 credits.'
    },
    {
      question: 'Can I change my plan anytime?',
      answer: 'Yes, you can upgrade or downgrade your plan anytime. Changes take effect immediately, and we\'ll prorate any differences.'
    },
    {
      question: 'Are the videos really copyright-free?',
      answer: 'Absolutely! All generated content, including music, images, and text, is 100% copyright-free and safe for commercial use.'
    },
    {
      question: 'Do unused credits roll over?',
      answer: 'Pro and Agency plans include credit rollover for up to 6 months. Free plan credits reset monthly.'
    },
    {
      question: 'Is there a free trial?',
      answer: 'Yes! Every new account starts with 250 free credits, and you can create videos immediately without a credit card.'
    }
  ];

  const getPrice = (plan: typeof plans[0]) => {
    if (typeof plan.price.monthly === 'string') return plan.price.monthly;
    return isYearly ? plan.price.yearly : plan.price.monthly;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/" className="inline-flex items-center text-gray-600 hover:text-primary-600 transition-colors mb-8">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Link>

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-6">
            Choose your{' '}
            <span className="bg-gradient-to-r from-primary-600 to-accent-400 bg-clip-text text-transparent">
              perfect plan
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Start free, upgrade as you grow. All plans include our core AI video generation features.
          </p>
          
          {/* Toggle */}
          <div className="inline-flex items-center bg-gray-200 rounded-lg p-1">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                !isYearly 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all relative ${
                isYearly 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Yearly
              <span className="absolute -top-2 -right-2 bg-accent-400 text-white text-xs px-2 py-0.5 rounded-full">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {plans.map((plan, index) => (
            <div 
              key={plan.name} 
              className={`card hover:shadow-2xl transition-all duration-300 relative ${
                plan.popular ? 'ring-2 ring-primary-500 lg:scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-primary-600 to-accent-400 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                </div>
              )}
              
              <div className="text-center mb-6">
                <div className={`bg-gradient-to-r ${plan.color} p-3 rounded-lg w-fit mx-auto mb-4`}>
                  <plan.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-display font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-600 mb-4">{plan.description}</p>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-gray-900">
                    {typeof getPrice(plan) === 'string' ? getPrice(plan) : `$${getPrice(plan)}`}
                  </span>
                  {typeof getPrice(plan) !== 'string' && (
                    <span className="text-gray-600">/{isYearly ? 'year' : 'month'}</span>
                  )}
                </div>
                {isYearly && typeof plan.price.monthly === 'number' && plan.price.monthly > 0 && (
                  <p className="text-sm text-gray-500">
                    ${plan.price.monthly}/month billed annually
                  </p>
                )}
              </div>
              
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Button 
                className={`w-full ${plan.popular ? '' : 'variant-secondary'}`}
                variant={plan.popular ? 'default' : 'secondary'}
              >
                {plan.name === 'Free' ? 'Get Started' : 
                 plan.name === 'Enterprise' ? 'Contact Sales' : 'Start Free Trial'}
              </Button>
              
              {plan.limitations.length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-xs text-gray-500 mb-2">Limitations:</p>
                  <ul className="space-y-1">
                    {plan.limitations.map((limitation, limitIndex) => (
                      <li key={limitIndex} className="text-xs text-gray-500">
                        • {limitation}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Features Comparison */}
        <div className="card mb-16">
          <h2 className="text-2xl font-display font-bold text-gray-900 mb-8 text-center">
            Compare all features
          </h2>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Feature</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-900">Free</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-900">Pro</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-900">Agency</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-900">Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {[
                  ['Monthly Credits', '250', '2,500', '10,000', 'Unlimited'],
                  ['HD Exports', '✓', '✓', '✓', '✓'],
                  ['4K Exports', '✗', '✓', '✓', '✓'],
                  ['No Watermark', '✗', '✓', '✓', '✓'],
                  ['Premium Templates', '✗', '✓', '✓', '✓'],
                  ['API Access', '✗', '✗', '✓', '✓'],
                  ['Team Collaboration', '✗', '✗', '✓', '✓'],
                  ['Priority Support', '✗', '✓', '✓', '✓'],
                  ['Custom Branding', '✗', '✓', '✓', '✓'],
                  ['White Label', '✗', '✗', '✓', '✓'],
                ].map(([feature, free, pro, agency, enterprise], index) => (
                  <tr key={index}>
                    <td className="py-3 px-4 text-gray-900">{feature}</td>
                    <td className="py-3 px-4 text-center text-gray-600">{free}</td>
                    <td className="py-3 px-4 text-center text-gray-600">{pro}</td>
                    <td className="py-3 px-4 text-center text-gray-600">{agency}</td>
                    <td className="py-3 px-4 text-center text-gray-600">{enterprise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-display font-bold text-gray-900 text-center mb-12">
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">
            Ready to create viral videos?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Start with 250 free credits. No credit card required.
          </p>
          <Link href="/create">
            <Button size="lg">
              Get Started Free
            </Button>
          </Link>
          <p className="text-sm text-gray-500 mt-4">
            Upgrade or cancel anytime. No long-term contracts.
          </p>
        </div>
      </div>
    </div>
  );
}