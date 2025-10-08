'use client';

import { useState, useCallback, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import Link from 'next/link';
import { Upload, Link as LinkIcon, ArrowLeft, Sparkles, Clock, Video, FileText, Image, Music, Settings, Play, Wand as Wand2, Monitor, Smartphone, Square, Youtube, Instagram, Volume2, Zap, CreditCard as Edit3, Download, Share2 } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import VoiceSelector from '@/components/ui/VoiceSelector';
import EngineSelector from '@/components/ui/EngineSelector';
import AdModal from '@/components/ui/AdModal';
import PipVideoAd from '@/components/ui/PipVideoAd';

export default function CreatePage() {
  const [step, setStep] = useState(1);
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [aiPrompt, setAiPrompt] = useState('');
  const [selectedVoice, setSelectedVoice] = useState('rachel');
  const [selectedEngine, setSelectedEngine] = useState('invideo');
  const [apiKeys, setApiKeys] = useState<Record<string, string>>({});
  const [videoFormat, setVideoFormat] = useState('youtube-shorts');
  const [customSize, setCustomSize] = useState({ width: 1920, height: 1080 });
  const [isProcessing, setIsProcessing] = useState(false);
  const [showAdModal, setShowAdModal] = useState(false);
  const [adAction, setAdAction] = useState<'download' | 'publish'>('download');
  const [generatedVideo, setGeneratedVideo] = useState<any>(null);
  const [showPipAd, setShowPipAd] = useState(false);

  // Show PiP ad after 10 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPipAd(true);
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  const videoFormats = [
    { id: 'youtube-shorts', name: 'YouTube Shorts', aspect: '9:16', size: '1080x1920', icon: Youtube, platform: 'YouTube' },
    { id: 'instagram-reels', name: 'Instagram Reels', aspect: '9:16', size: '1080x1920', icon: Instagram, platform: 'Instagram' },
    { id: 'tiktok', name: 'TikTok', aspect: '9:16', size: '1080x1920', icon: Video, platform: 'TikTok' },
    { id: 'youtube-standard', name: 'YouTube Standard', aspect: '16:9', size: '1920x1080', icon: Monitor, platform: 'YouTube' },
    { id: 'instagram-post', name: 'Instagram Post', aspect: '1:1', size: '1080x1080', icon: Square, platform: 'Instagram' },
    { id: 'custom', name: 'Custom Size', aspect: 'Custom', size: 'Custom', icon: Settings, platform: 'Custom' }
  ];

  const onDrop = useCallback((acceptedFiles: File[]) => {
    console.log(acceptedFiles);
    // Simulate content analysis
    setTimeout(() => {
      setAiPrompt("Create an engaging video about the uploaded content with dynamic visuals and clear narration.");
      setStep(2);
    }, 1000);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'video/*': ['.mp4', '.avi', '.mov', '.wmv'],
      'audio/*': ['.mp3', '.wav', '.aac'],
      'text/*': ['.txt', '.md'],
      'application/pdf': ['.pdf']
    },
    maxFiles: 1
  });

  const handleUrlSubmit = async () => {
    if (url.trim()) {
      setIsProcessing(true);
      // Simulate URL analysis
      setTimeout(() => {
        setAiPrompt(`Create an engaging video based on the content from: ${url}. Focus on the key points and make it visually appealing with smooth transitions.`);
        setTitle("Video from URL Content");
        setDescription("AI-generated video based on the provided URL content");
        setIsProcessing(false);
        setStep(2);
      }, 2000);
    }
  };

  const handleGenerate = () => {
    setIsProcessing(true);
    // Simulate video generation
    setTimeout(() => {
      setGeneratedVideo({
        id: 'generated-123',
        title: title || 'Generated Video',
        duration: '0:45',
        format: videoFormat,
        quality: '1080p'
      });
      setIsProcessing(false);
      setStep(3);
    }, 5000);
  };

  const handleDownload = () => {
    setAdAction('download');
    setShowAdModal(true);
  };

  const handlePublish = () => {
    setAdAction('publish');
    setShowAdModal(true);
  };

  const handleAdComplete = () => {
    if (adAction === 'download') {
      // Simulate download
      console.log('Downloading video...');
      alert('Video downloaded successfully!');
    } else {
      // Simulate publish
      console.log('Publishing video...');
      alert('Video published successfully!');
    }
  };

  if (isProcessing) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <div className="card max-w-lg mx-auto">
            <div className="animate-spin mx-auto mb-6 w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full"></div>
            <h2 className="text-2xl font-display font-bold text-gray-900 mb-4">
              {step === 1 ? 'Analyzing content...' : 'Creating your video...'}
            </h2>
            <p className="text-gray-600 mb-6">
              {step === 1 
                ? 'Our AI is analyzing your content and generating an optimized prompt.'
                : 'Our AI is generating a scroll-stopping video. This usually takes 2-3 minutes.'
              }
            </p>
            <div className="bg-gray-200 rounded-full h-2 mb-4">
              <div className="bg-gradient-to-r from-primary-600 to-accent-400 h-2 rounded-full w-2/3 transition-all duration-1000"></div>
            </div>
            <p className="text-sm text-gray-500">Processing... 67% complete</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/dashboard" className="inline-flex items-center text-gray-600 hover:text-primary-600 transition-colors mb-8">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Link>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4 mb-6">
            <div className={`flex items-center ${step >= 1 ? 'text-primary-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                step >= 1 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-600'
              }`}>
                1
              </div>
              <span className="ml-2 font-medium">Content</span>
            </div>
            <div className={`h-px w-16 ${step >= 2 ? 'bg-primary-600' : 'bg-gray-300'}`}></div>
            <div className={`flex items-center ${step >= 2 ? 'text-primary-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                step >= 2 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-600'
              }`}>
                2
              </div>
              <span className="ml-2 font-medium">Customize</span>
            </div>
            <div className={`h-px w-16 ${step >= 3 ? 'bg-primary-600' : 'bg-gray-300'}`}></div>
            <div className={`flex items-center ${step >= 3 ? 'text-primary-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                step >= 3 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-600'
              }`}>
                3
              </div>
              <span className="ml-2 font-medium">Generate</span>
            </div>
          </div>
        </div>

        {step === 1 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Content Input */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-display font-bold text-gray-900 mb-4">
                  What do you want to create a video about?
                </h1>
                <p className="text-gray-600">
                  Provide a YouTube link, web URL, or upload content and we'll transform it into an engaging short video.
                </p>
              </div>

              {/* URL Input */}
              <div className="card">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <LinkIcon className="h-5 w-5 mr-2 text-primary-600" />
                  From URL
                </h2>
                <div className="space-y-4">
                  <input
                    type="url"
                    placeholder="https://youtube.com/watch?v=... or any web URL"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-gray-900"
                  />
                  <Button onClick={handleUrlSubmit} className="w-full" disabled={!url.trim()}>
                    <Sparkles className="h-4 w-4 mr-2" />
                    Analyze URL & Generate AI Prompt
                  </Button>
                </div>
              </div>

              {/* File Upload */}
              <div className="card">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Upload className="h-5 w-5 mr-2 text-primary-600" />
                  Upload Content
                </h2>
                <div
                  {...getRootProps()}
                  className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                    isDragActive ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-primary-400'
                  }`}
                >
                  <input {...getInputProps()} />
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-lg font-medium text-gray-900 mb-2">
                    {isDragActive ? 'Drop your files here' : 'Drag & drop content here'}
                  </p>
                  <p className="text-gray-600 mb-4">
                    or click to browse your files
                  </p>
                  <p className="text-sm text-gray-500">
                    Supports: Videos, Audio, Text files, PDFs (Max 100MB)
                  </p>
                </div>
              </div>
            </div>

            {/* Preview/Examples */}
            <div className="space-y-6">
              <div className="card">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  What we can create:
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3 p-3 bg-primary-50 rounded-lg">
                    <Video className="h-5 w-5 text-primary-600 mt-1" />
                    <div>
                      <h3 className="font-medium text-gray-900">YouTube Video → Short</h3>
                      <p className="text-sm text-gray-600">Extract key moments and create viral clips</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 p-3 bg-accent-50 rounded-lg">
                    <FileText className="h-5 w-5 text-accent-600 mt-1" />
                    <div>
                      <h3 className="font-medium text-gray-900">Article → Video</h3>
                      <p className="text-sm text-gray-600">Transform blog posts into engaging visual stories</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
                    <Music className="h-5 w-5 text-green-600 mt-1" />
                    <div>
                      <h3 className="font-medium text-gray-900">Text → Narrated Video</h3>
                      <p className="text-sm text-gray-600">Convert any text into professional narrated content</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Customization Options */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-display font-bold text-gray-900 mb-4">
                  Customize your video
                </h1>
                <p className="text-gray-600">
                  Fine-tune the AI prompt, select voice, engine, and format settings.
                </p>
              </div>

              {/* AI Prompt Editor */}
              <div className="card">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Edit3 className="h-5 w-5 mr-2 text-primary-600" />
                  AI Prompt
                </h2>
                <textarea
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="Describe what kind of video you want to create..."
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-gray-900"
                />
                <p className="text-sm text-gray-500 mt-2">
                  Edit this prompt to customize how your video will be generated
                </p>
              </div>

              {/* Video Details */}
              <div className="card">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Video Details</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Enter video title..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Brief description of your video..."
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-gray-900"
                    />
                  </div>
                </div>
              </div>

              {/* Voice Selection */}
              <VoiceSelector 
                selectedVoice={selectedVoice}
                onVoiceChange={setSelectedVoice}
              />

              {/* Engine Selection */}
              <EngineSelector
                selectedEngine={selectedEngine}
                onEngineChange={setSelectedEngine}
                apiKeys={apiKeys}
                onApiKeyChange={(engineId, apiKey) => 
                  setApiKeys(prev => ({ ...prev, [engineId]: apiKey }))
                }
              />

              {/* Video Format */}
              <div className="card">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Video Format</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {videoFormats.map((format) => (
                    <button
                      key={format.id}
                      onClick={() => setVideoFormat(format.id)}
                      className={`p-4 border rounded-lg text-left transition-all ${
                        videoFormat === format.id 
                          ? 'border-primary-500 bg-primary-50 ring-2 ring-primary-500' 
                          : 'border-gray-300 hover:border-primary-300'
                      }`}
                    >
                      <div className="flex items-center space-x-3 mb-2">
                        <format.icon className="h-5 w-5 text-gray-600" />
                        <h3 className="font-medium text-gray-900">{format.name}</h3>
                      </div>
                      <p className="text-sm text-gray-600">{format.aspect} • {format.size}</p>
                      <p className="text-xs text-gray-500 mt-1">{format.platform}</p>
                    </button>
                  ))}
                </div>

                {videoFormat === 'custom' && (
                  <div className="mt-4 grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Width</label>
                      <input
                        type="number"
                        value={customSize.width}
                        onChange={(e) => setCustomSize(prev => ({ ...prev, width: parseInt(e.target.value) }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Height</label>
                      <input
                        type="number"
                        value={customSize.height}
                        onChange={(e) => setCustomSize(prev => ({ ...prev, height: parseInt(e.target.value) }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="flex space-x-4">
                <Button variant="secondary" onClick={() => setStep(1)} className="flex-1">
                  Back
                </Button>
                <Button onClick={handleGenerate} className="flex-1 group">
                  <Wand2 className="h-5 w-5 mr-2 group-hover:rotate-12 transition-transform" />
                  Generate Video
                </Button>
              </div>
            </div>

            {/* Live Preview */}
            <div className="space-y-6">
              <div className="card">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Preview</h2>
                <div className="aspect-[9/16] bg-gradient-to-br from-gray-900 to-gray-700 rounded-lg flex items-center justify-center relative overflow-hidden">
                  <Play className="h-16 w-16 text-white/70" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-black/50 backdrop-blur-sm rounded-lg p-3 text-white">
                      <h3 className="font-semibold text-sm">{title || 'Your Video Title'}</h3>
                      <div className="flex items-center justify-between mt-2 text-xs">
                        <span>{videoFormats.find(f => f.id === videoFormat)?.name}</span>
                        <span className="capitalize">{selectedVoice} Voice</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Sparkles className="h-5 w-5 mr-2 text-accent-400" />
                  AI Features
                </h2>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Auto-generated visuals from content</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Professional voice narration</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Smart scene transitions</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Copyright-free background music</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 3 && generatedVideo && (
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-display font-bold text-gray-900 mb-4">
                Your video is ready! 🎉
              </h1>
              <p className="text-gray-600">
                Your AI-generated video has been created successfully. You can now download or publish it.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Video Preview */}
              <div className="card">
                <div className="aspect-[9/16] bg-gradient-to-br from-gray-900 to-gray-700 rounded-lg flex items-center justify-center relative overflow-hidden mb-4">
                  <Play className="h-16 w-16 text-white/70" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-black/50 backdrop-blur-sm rounded-lg p-3 text-white">
                      <h3 className="font-semibold text-sm">{generatedVideo.title}</h3>
                      <div className="flex items-center justify-between mt-2 text-xs">
                        <span>{generatedVideo.duration} • {generatedVideo.quality}</span>
                        <span>{videoFormats.find(f => f.id === generatedVideo.format)?.name}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex space-x-3">
                  <Button onClick={handleDownload} className="flex-1">
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                  <Button onClick={handlePublish} variant="secondary" className="flex-1">
                    <Share2 className="h-4 w-4 mr-2" />
                    Publish
                  </Button>
                </div>
              </div>

              {/* Video Details */}
              <div className="space-y-6">
                <div className="card">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Video Details</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Title:</span>
                      <span className="font-medium">{generatedVideo.title}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-medium">{generatedVideo.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Quality:</span>
                      <span className="font-medium">{generatedVideo.quality}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Format:</span>
                      <span className="font-medium">{videoFormats.find(f => f.id === generatedVideo.format)?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Voice:</span>
                      <span className="font-medium capitalize">{selectedVoice}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Engine:</span>
                      <span className="font-medium">{selectedEngine}</span>
                    </div>
                  </div>
                </div>

                <div className="card">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Next Steps</h3>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 text-sm font-semibold mt-0.5">
                        1
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">Download or Publish</h4>
                        <p className="text-sm text-gray-600">Choose to download the video file or publish directly to social media</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 text-sm font-semibold mt-0.5">
                        2
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">Watch a Short Ad</h4>
                        <p className="text-sm text-gray-600">View a brief advertisement to unlock your video</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 text-sm font-semibold mt-0.5">
                        3
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">Enjoy Your Video</h4>
                        <p className="text-sm text-gray-600">Use your copyright-free video anywhere you want</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* PiP Video Ad */}
      {showPipAd && (
        <PipVideoAd
          onClose={() => setShowPipAd(false)}
          onComplete={() => setShowPipAd(false)}
        />
      )}

      {/* Ad Modal */}
      <AdModal
        isOpen={showAdModal}
        onClose={() => setShowAdModal(false)}
        action={adAction}
        onComplete={handleAdComplete}
      />
    </div>
  );
}