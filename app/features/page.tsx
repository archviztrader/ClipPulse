import Link from 'next/link';
import { ArrowLeft, Zap, Clock, Shield, Sparkles, Video, Music, Image, Type, Palette, Download, Share2, Globe, Smartphone, Monitor, Crown } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';

export default function FeaturesPage() {
  const features = [
    {
      icon: <Zap className="h-8 w-8" />,
      title: 'Lightning Fast Generation',
      description: 'Create professional videos in under 2 minutes with our advanced AI processing.',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: '100% Copyright Safe',
      description: 'All generated content is completely copyright-free and safe for commercial use.',
      color: 'from-green-400 to-emerald-500'
    },
    {
      icon: <Video className="h-8 w-8" />,
      title: 'Multi-Platform Ready',
      description: 'Perfect aspect ratios for YouTube Shorts, Instagram Reels, TikTok, and more.',
      color: 'from-blue-400 to-indigo-500'
    },
    {
      icon: <Music className="h-8 w-8" />,
      title: 'AI Voice Narration',
      description: 'Choose from 10+ professional voices with customizable speed and tone.',
      color: 'from-purple-400 to-pink-500'
    },
    {
      icon: <Image className="h-8 w-8" />,
      title: 'Smart Visual Generation',
      description: 'AI creates relevant visuals, animations, and transitions automatically.',
      color: 'from-teal-400 to-cyan-500'
    },
    {
      icon: <Type className="h-8 w-8" />,
      title: 'Auto Captions & Text',
      description: 'Automatic subtitle generation with customizable fonts and animations.',
      color: 'from-red-400 to-pink-500'
    }
  ];

  const engines = [
    {
      name: 'InVideo AI',
      description: 'Professional video creation with advanced templates',
      features: ['Premium templates', 'Brand customization', 'High-quality exports']
    },
    {
      name: 'Runway Gen-4',
      description: 'Cutting-edge AI video generation technology',
      features: ['Realistic motion', 'Style transfer', '4K quality']
    },
    {
      name: 'Kling AI',
      description: 'Fast and efficient video processing',
      features: ['Quick generation', 'Multiple formats', 'Batch processing']
    },
    {
      name: 'Alibaba Qwen',
      description: 'Advanced language understanding for content',
      features: ['Smart analysis', 'Context awareness', 'Multi-language']
    },
    {
      name: 'Hailuo',
      description: 'Specialized in short-form content creation',
      features: ['Viral optimization', 'Trend analysis', 'Engagement boost']
    }
  ];

  const formats = [
    { name: 'YouTube Shorts', aspect: '9:16', size: '1080x1920', icon: Video },
    { name: 'Instagram Reels', aspect: '9:16', size: '1080x1920', icon: Smartphone },
    { name: 'TikTok', aspect: '9:16', size: '1080x1920', icon: Video },
    { name: 'YouTube Standard', aspect: '16:9', size: '1920x1080', icon: Monitor },
    { name: 'Instagram Post', aspect: '1:1', size: '1080x1080', icon: Globe },
    { name: 'Custom Size', aspect: 'Custom', size: 'Any', icon: Crown }
  ];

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
            Powerful{' '}
            <span className="bg-gradient-to-r from-primary-600 to-accent-400 bg-clip-text text-transparent">
              AI Features
            </span>
            {' '}for Video Creation
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to create scroll-stopping videos that drive engagement and growth across all platforms.
          </p>
        </div>

        {/* Core Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div key={index} className="card hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className={`bg-gradient-to-r ${feature.color} p-3 rounded-lg w-fit mb-4`}>
                <div className="text-white">
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-xl font-display font-semibold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* AI Engines Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">
              Multiple AI Engines
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose from 5 powerful AI engines, each optimized for different types of content and use cases.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {engines.map((engine, index) => (
              <div key={index} className="card hover:shadow-lg transition-shadow">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{engine.name}</h3>
                <p className="text-gray-600 mb-4">{engine.description}</p>
                <ul className="space-y-2">
                  {engine.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-700">
                      <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Video Formats Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">
              All Video Formats Supported
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Create videos optimized for every platform with perfect aspect ratios and quality settings.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {formats.map((format, index) => (
              <div key={index} className="card text-center hover:shadow-lg transition-shadow">
                <div className="bg-gradient-to-r from-primary-100 to-accent-100 p-4 rounded-lg w-fit mx-auto mb-4">
                  <format.icon className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{format.name}</h3>
                <p className="text-gray-600 mb-1">{format.aspect} aspect ratio</p>
                <p className="text-sm text-gray-500">{format.size}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Workflow Section */}
        <div className="card bg-gradient-to-r from-primary-50 to-accent-50 mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">
              Simple 3-Step Process
            </h2>
            <p className="text-xl text-gray-600">
              From content to viral video in minutes
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-600 to-accent-400 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Input Content</h3>
              <p className="text-gray-600">Paste a URL, upload files, or describe your video idea</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-600 to-accent-400 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Customize</h3>
              <p className="text-gray-600">Choose voice, engine, format, and edit the AI prompt</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-600 to-accent-400 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Generate & Share</h3>
              <p className="text-gray-600">AI creates your video, then download or publish directly</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">
            Ready to create your first video?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Start with 250 free credits. No credit card required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/create">
              <Button size="lg">
                Try Now - Free
              </Button>
            </Link>
            <Link href="/pricing">
              <Button size="lg" variant="secondary">
                View Pricing
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}