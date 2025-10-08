'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { Play, ArrowRight, Check, Star, Zap, Clock, Shield, Sparkles } from 'lucide-react';
import PipVideoAd from '@/components/ui/PipVideoAd';

export default function HomePage() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [showPipAd, setShowPipAd] = useState(false);
  
  const testimonials = [
    { name: 'Sarah Chen', role: 'Content Creator', text: 'ClipPulse helped me grow from 1K to 100K followers in 3 months!', avatar: '/api/placeholder/40/40' },
    { name: 'Mike Torres', role: 'Marketing Manager', text: 'Our engagement rates increased by 340% using ClipPulse videos.', avatar: '/api/placeholder/40/40' },
    { name: 'Anna Williams', role: 'Influencer', text: 'I create 10 viral-ready videos in the time it used to take for 1.', avatar: '/api/placeholder/40/40' },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Show PiP ad after 20 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPipAd(true);
    }, 20000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-accent-50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left fade-in">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-gray-900 leading-tight">
                Create{' '}
                <span className="bg-gradient-to-r from-primary-600 to-accent-400 bg-clip-text text-transparent">
                  Scroll-Stopping
                </span>
                {' '}Shorts in{' '}
                <span className="bg-gradient-to-r from-accent-400 to-primary-600 bg-clip-text text-transparent">
                  2 Minutes
                </span>
                {' '}– Free.
              </h1>
              <p className="mt-6 text-xl text-gray-600 max-w-2xl">
                Transform any link into copyright-free, viral-ready videos. Our AI analyzes content and creates engaging short-form videos that drive views, engagement, and growth.
              </p>
              
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/create">
                  <Button size="lg" className="group">
                    Try Now – No CC Required
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Button variant="secondary" size="lg" className="group">
                  <Play className="mr-2 h-5 w-5" />
                  Watch Demo
                </Button>
              </div>
              
              <div className="mt-8 flex items-center justify-center lg:justify-start space-x-6 text-sm text-gray-500">
                <div className="flex items-center">
                  <Check className="h-4 w-4 text-green-500 mr-2" />
                  No signup required
                </div>
                <div className="flex items-center">
                  <Check className="h-4 w-4 text-green-500 mr-2" />
                  Copyright-free
                </div>
                <div className="flex items-center">
                  <Check className="h-4 w-4 text-green-500 mr-2" />
                  Export in HD
                </div>
              </div>
            </div>
            
            <div className="relative lg:pl-8">
              <div className="relative bg-white rounded-2xl shadow-2xl p-8 lg:scale-110 transform">
                <div className="aspect-video bg-gradient-to-br from-primary-100 to-accent-100 rounded-lg mb-6 flex items-center justify-center">
                  <div className="bg-white rounded-full p-4 shadow-lg">
                    <Play className="h-8 w-8 text-primary-600" />
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-6 -right-6 bg-accent-400 text-white px-4 py-2 rounded-full text-sm font-semibold animate-bounce">
                <Sparkles className="h-4 w-4 inline mr-1" />
                AI Powered
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-display font-bold text-gray-900 mb-4">
              Everything you need to go viral
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our AI-powered platform handles the entire video creation process, from content analysis to final export.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="h-8 w-8" />,
                title: 'Lightning Fast',
                description: 'Generate professional videos in under 2 minutes. Our AI processes content instantly.',
                color: 'from-yellow-400 to-orange-500'
              },
              {
                icon: <Shield className="h-8 w-8" />,
                title: 'Copyright Safe',
                description: 'All generated content is 100% copyright-free. Use anywhere without worries.',
                color: 'from-green-400 to-emerald-500'
              },
              {
                icon: <Clock className="h-8 w-8" />,
                title: 'Time Saving',
                description: 'Replace hours of editing with 2 minutes of AI magic. Focus on what matters.',
                color: 'from-blue-400 to-indigo-500'
              },
              {
                icon: <Star className="h-8 w-8" />,
                title: 'Viral Ready',
                description: 'Optimized for all platforms. Perfect aspect ratios and engaging hooks.',
                color: 'from-purple-400 to-pink-500'
              },
              {
                icon: <Sparkles className="h-8 w-8" />,
                title: 'AI Enhanced',
                description: 'Smart content analysis, auto-captions, and trending music suggestions.',
                color: 'from-primary-400 to-accent-400'
              },
              {
                icon: <ArrowRight className="h-8 w-8" />,
                title: 'Easy Export',
                description: 'Download in multiple formats. Share directly to social platforms.',
                color: 'from-teal-400 to-cyan-500'
              }
            ].map((feature, index) => (
              <div key={index} className="group card hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className={`bg-gradient-to-r ${feature.color} p-3 rounded-lg w-fit mb-4 group-hover:scale-110 transition-transform duration-200`}>
                  <div className="text-white">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-xl font-display font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">
              Trusted by 50,000+ creators
            </h2>
            <div className="flex items-center justify-center space-x-1 mb-8">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
              ))}
              <span className="ml-2 text-gray-600">4.9/5 from 12,000+ reviews</span>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="flex items-center justify-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-lg text-gray-700 mb-6 italic">
                "{testimonials[currentTestimonial].text}"
              </p>
              <div className="flex items-center justify-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-primary-400 to-accent-400 rounded-full flex items-center justify-center text-white font-semibold">
                  {testimonials[currentTestimonial].name.charAt(0)}
                </div>
                <div className="text-left">
                  <p className="font-semibold text-gray-900">{testimonials[currentTestimonial].name}</p>
                  <p className="text-sm text-gray-500">{testimonials[currentTestimonial].role}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-r from-primary-600 to-accent-500">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-display font-bold text-white mb-6">
            Ready to create your first viral video?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Join thousands of creators who are already using ClipPulse to grow their audience and engagement.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/create">
              <Button size="lg" variant="secondary" className="bg-white text-primary-600 hover:bg-gray-50">
                Try Now – No CC Required
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary-600">
              View Pricing
            </Button>
          </div>
          
          <p className="mt-6 text-primary-100 text-sm">
            No credit card required • 250 free credits • Cancel anytime
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/features" className="hover:text-white transition-colors">Features</Link></li>
                <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
                <li><Link href="/examples" className="hover:text-white transition-colors">Examples</Link></li>
                <li><Link href="/changelog" className="hover:text-white transition-colors">Changelog</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/docs" className="hover:text-white transition-colors">Documentation</Link></li>
                <li><Link href="/help" className="hover:text-white transition-colors">Help Center</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                <li><Link href="/status" className="hover:text-white transition-colors">Status</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
                <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
                <li><Link href="/careers" className="hover:text-white transition-colors">Careers</Link></li>
                <li><Link href="/press" className="hover:text-white transition-colors">Press</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link></li>
                <li><Link href="/terms" className="hover:text-white transition-colors">Terms</Link></li>
                <li><Link href="/cookies" className="hover:text-white transition-colors">Cookies</Link></li>
                <li><Link href="/gdpr" className="hover:text-white transition-colors">GDPR</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 sm:mb-0">
              <div className="bg-gradient-to-r from-primary-600 to-accent-400 p-2 rounded-lg">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <span className="font-display font-bold text-xl">ClipPulse</span>
            </div>
            <p className="text-gray-400 text-sm">
              © 2025 ClipPulse. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* PiP Video Ad */}
      {showPipAd && (
        <PipVideoAd
          onClose={() => setShowPipAd(false)}
          onComplete={() => setShowPipAd(false)}
        />
      )}
    </div>
  );
}