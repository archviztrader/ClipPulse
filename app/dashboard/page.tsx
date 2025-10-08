'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Play, Plus, Search, Filter, MoveHorizontal as MoreHorizontal, Download, Share2, Eye, Heart, MessageCircle, TrendingUp, Clock, CreditCard, ChartBar as BarChart3, Users, Video, Zap } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import PipVideoAd from '@/components/ui/PipVideoAd';

export default function DashboardPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showPipAd, setShowPipAd] = useState(false);

  // Show PiP ad after 15 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPipAd(true);
    }, 15000);

    return () => clearTimeout(timer);
  }, []);

  const stats = [
    { label: 'Total Videos', value: '47', icon: Video, change: '+12%', color: 'from-blue-500 to-blue-600' },
    { label: 'Total Views', value: '1.2M', icon: Eye, change: '+23%', color: 'from-green-500 to-green-600' },
    { label: 'Engagement Rate', value: '8.4%', icon: TrendingUp, change: '+5.2%', color: 'from-purple-500 to-purple-600' },
    { label: 'Credits Left', value: '186', icon: CreditCard, change: '-24', color: 'from-orange-500 to-orange-600' },
  ];

  const recentVideos = [
    {
      id: 1,
      title: '10 JavaScript Tips Every Developer Should Know',
      thumbnail: '/api/placeholder/280/160',
      duration: '0:45',
      status: 'published',
      views: 12500,
      likes: 890,
      comments: 64,
      createdAt: '2 hours ago',
      platform: 'YouTube'
    },
    {
      id: 2,
      title: 'React Hooks Explained in 60 Seconds',
      thumbnail: '/api/placeholder/280/160',
      duration: '1:02',
      status: 'processing',
      views: 0,
      likes: 0,
      comments: 0,
      createdAt: '1 day ago',
      platform: 'TikTok'
    },
    {
      id: 3,
      title: 'CSS Grid vs Flexbox: When to Use Which',
      thumbnail: '/api/placeholder/280/160',
      duration: '0:38',
      status: 'published',
      views: 8900,
      likes: 567,
      comments: 32,
      createdAt: '3 days ago',
      platform: 'Instagram'
    },
    {
      id: 4,
      title: 'Building Your First API with Node.js',
      thumbnail: '/api/placeholder/280/160',
      duration: '1:15',
      status: 'draft',
      views: 0,
      likes: 0,
      comments: 0,
      createdAt: '5 days ago',
      platform: 'YouTube'
    },
    {
      id: 5,
      title: 'TypeScript vs JavaScript: Key Differences',
      thumbnail: '/api/placeholder/280/160',
      duration: '0:52',
      status: 'published',
      views: 15600,
      likes: 1230,
      comments: 89,
      createdAt: '1 week ago',
      platform: 'TikTok'
    },
    {
      id: 6,
      title: 'Web Performance Optimization Tips',
      thumbnail: '/api/placeholder/280/160',
      duration: '1:08',
      status: 'published',
      views: 6700,
      likes: 445,
      comments: 28,
      createdAt: '1 week ago',
      platform: 'Instagram'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return 'bg-green-100 text-green-800';
      case 'processing': return 'bg-yellow-100 text-yellow-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'YouTube': return 'bg-red-100 text-red-800';
      case 'TikTok': return 'bg-black text-white';
      case 'Instagram': return 'bg-pink-100 text-pink-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-1">Manage your video library and track performance</p>
          </div>
          <Link href="/create">
            <Button size="lg" className="group">
              <Plus className="h-5 w-5 mr-2 group-hover:rotate-90 transition-transform duration-200" />
              Create New Video
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="card hover:shadow-lg transition-shadow duration-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className={`text-sm font-medium mt-1 ${
                    stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.change} from last month
                  </p>
                </div>
                <div className={`bg-gradient-to-r ${stat.color} p-3 rounded-lg`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search videos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          >
            <option value="all">All Status</option>
            <option value="published">Published</option>
            <option value="processing">Processing</option>
            <option value="draft">Draft</option>
          </select>
        </div>

        {/* Videos Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentVideos.map((video) => (
            <div key={video.id} className="card hover:shadow-lg transition-all duration-200 group">
              <div className="relative mb-4 overflow-hidden rounded-lg">
                <div className="aspect-video bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                  <Play className="h-12 w-12 text-gray-500" />
                </div>
                <div className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                  {video.duration}
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <Play className="h-16 w-16 text-white drop-shadow-lg" />
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-gray-900 line-clamp-2 group-hover:text-primary-600 transition-colors">
                    {video.title}
                  </h3>
                  <button className="p-1 text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </div>
                
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(video.status)}`}>
                    {video.status}
                  </span>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPlatformColor(video.platform)}`}>
                    {video.platform}
                  </span>
                </div>
                
                {video.status === 'published' && (
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <div className="flex items-center space-x-4">
                      <span className="flex items-center">
                        <Eye className="h-4 w-4 mr-1" />
                        {video.views.toLocaleString()}
                      </span>
                      <span className="flex items-center">
                        <Heart className="h-4 w-4 mr-1" />
                        {video.likes}
                      </span>
                      <span className="flex items-center">
                        <MessageCircle className="h-4 w-4 mr-1" />
                        {video.comments}
                      </span>
                    </div>
                  </div>
                )}
                
                <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                  <span className="text-sm text-gray-500 flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {video.createdAt}
                  </span>
                  <div className="flex items-center space-x-2">
                    <button className="p-1 text-gray-400 hover:text-primary-600 transition-colors">
                      <Download className="h-4 w-4" />
                    </button>
                    <button className="p-1 text-gray-400 hover:text-primary-600 transition-colors">
                      <Share2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button variant="secondary" size="lg">
            Load More Videos
          </Button>
        </div>
      </div>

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