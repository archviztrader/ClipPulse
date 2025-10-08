'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { 
  Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, 
  Download, Share2, ArrowLeft, Scissors, Type, Image,
  Music, Palette, Layers, RotateCcw, RotateCw, Save,
  Zap, Settings, Eye, EyeOff
} from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';

export default function EditorPage() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration] = useState(60);
  const [isMuted, setIsMuted] = useState(false);
  const [selectedTool, setSelectedTool] = useState('select');
  const [showTimeline, setShowTimeline] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const tools = [
    { id: 'select', name: 'Select', icon: Eye },
    { id: 'cut', name: 'Cut', icon: Scissors },
    { id: 'text', name: 'Text', icon: Type },
    { id: 'image', name: 'Images', icon: Image },
    { id: 'music', name: 'Music', icon: Music },
    { id: 'effects', name: 'Effects', icon: Palette },
  ];

  const timelineSegments = [
    { type: 'video', start: 0, end: 15, color: 'bg-blue-400', label: 'Intro' },
    { type: 'text', start: 15, end: 30, color: 'bg-green-400', label: 'Main Content' },
    { type: 'video', start: 30, end: 45, color: 'bg-blue-400', label: 'Examples' },
    { type: 'text', start: 45, end: 60, color: 'bg-purple-400', label: 'Call to Action' },
  ];

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newTime = (clickX / rect.width) * duration;
    setCurrentTime(newTime);
  };

  const handleExport = () => {
    // Handle export logic
    console.log('Exporting video...');
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      <Navbar />
      
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/create" className="text-gray-400 hover:text-white transition-colors">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <h1 className="text-lg font-semibold">Video Editor</h1>
            <span className="text-sm text-gray-400">10 JavaScript Tips Every Developer Should Know</span>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button variant="secondary" size="sm">
              <Save className="h-4 w-4 mr-2" />
              Save
            </Button>
            <Button size="sm" onClick={handleExport}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="secondary" size="sm">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex">
        {/* Sidebar Tools */}
        <div className="w-16 lg:w-64 bg-gray-800 border-r border-gray-700">
          <div className="p-4">
            <h2 className="font-semibold mb-4 hidden lg:block">Tools</h2>
            <div className="space-y-2">
              {tools.map((tool) => (
                <button
                  key={tool.id}
                  onClick={() => setSelectedTool(tool.id)}
                  className={`w-full p-3 rounded-lg transition-colors flex items-center ${
                    selectedTool === tool.id 
                      ? 'bg-primary-600 text-white' 
                      : 'text-gray-400 hover:text-white hover:bg-gray-700'
                  }`}
                  title={tool.name}
                >
                  <tool.icon className="h-5 w-5" />
                  <span className="ml-3 hidden lg:block">{tool.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Tool Options */}
          {selectedTool === 'text' && (
            <div className="p-4 border-t border-gray-700 hidden lg:block">
              <h3 className="font-medium mb-3">Text Options</h3>
              <div className="space-y-3">
                <Button variant="secondary" size="sm" className="w-full justify-start">
                  Add Title
                </Button>
                <Button variant="secondary" size="sm" className="w-full justify-start">
                  Add Subtitle
                </Button>
                <Button variant="secondary" size="sm" className="w-full justify-start">
                  Add Caption
                </Button>
              </div>
            </div>
          )}

          {selectedTool === 'effects' && (
            <div className="p-4 border-t border-gray-700 hidden lg:block">
              <h3 className="font-medium mb-3">Effects</h3>
              <div className="space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <div className="aspect-square bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-xs font-medium">
                    Fade
                  </div>
                  <div className="aspect-square bg-gradient-to-br from-green-500 to-teal-600 rounded-lg flex items-center justify-center text-xs font-medium">
                    Zoom
                  </div>
                  <div className="aspect-square bg-gradient-to-br from-red-500 to-pink-600 rounded-lg flex items-center justify-center text-xs font-medium">
                    Slide
                  </div>
                  <div className="aspect-square bg-gradient-to-br from-yellow-500 to-orange-600 rounded-lg flex items-center justify-center text-xs font-medium">
                    Spin
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Video Preview */}
          <div className="flex-1 bg-black relative flex items-center justify-center">
            <div className="relative max-w-sm lg:max-w-md aspect-[9/16] bg-gray-800 rounded-lg overflow-hidden shadow-2xl">
              {/* Mock video content */}
              <div className="w-full h-full bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900 flex items-center justify-center">
                <div className="text-center">
                  <h2 className="text-xl font-bold mb-2">10 JavaScript Tips</h2>
                  <p className="text-sm text-gray-300">Every Developer Should Know</p>
                </div>
              </div>
              
              {/* Video Controls Overlay */}
              <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors group">
                <button 
                  onClick={handlePlayPause}
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8 ml-1" />}
                </button>
              </div>
              
              {/* Progress Bar */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
                <div 
                  className="h-full bg-primary-500 transition-all duration-100"
                  style={{ width: `${(currentTime / duration) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Side Panel */}
            <div className="absolute top-4 right-4 space-y-2 hidden lg:block">
              <button className="w-10 h-10 bg-black/50 rounded-lg flex items-center justify-center hover:bg-black/70 transition-colors">
                <Settings className="h-5 w-5" />
              </button>
              <button 
                onClick={() => setShowTimeline(!showTimeline)}
                className="w-10 h-10 bg-black/50 rounded-lg flex items-center justify-center hover:bg-black/70 transition-colors"
              >
                {showTimeline ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Timeline */}
          {showTimeline && (
            <div className="bg-gray-800 border-t border-gray-700 p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <button 
                    onClick={handlePlayPause}
                    className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center hover:bg-primary-700 transition-colors"
                  >
                    {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 ml-0.5" />}
                  </button>
                  
                  <div className="flex items-center space-x-2">
                    <button className="p-2 text-gray-400 hover:text-white transition-colors">
                      <SkipBack className="h-4 w-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-white transition-colors">
                      <SkipForward className="h-4 w-4" />
                    </button>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-400">{formatTime(currentTime)}</span>
                    <span className="text-sm text-gray-600">/</span>
                    <span className="text-sm text-gray-400">{formatTime(duration)}</span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <button 
                    onClick={() => setIsMuted(!isMuted)}
                    className="p-2 text-gray-400 hover:text-white transition-colors"
                  >
                    {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </button>
                  
                  <div className="flex items-center space-x-2">
                    <button className="p-2 text-gray-400 hover:text-white transition-colors">
                      <RotateCcw className="h-4 w-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-white transition-colors">
                      <RotateCw className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Timeline Track */}
              <div className="relative">
                <div 
                  className="h-16 bg-gray-700 rounded-lg cursor-pointer relative overflow-hidden"
                  onClick={handleTimelineClick}
                >
                  {timelineSegments.map((segment, index) => (
                    <div
                      key={index}
                      className={`absolute top-0 bottom-0 ${segment.color} opacity-80 hover:opacity-100 transition-opacity border-r border-gray-600`}
                      style={{
                        left: `${(segment.start / duration) * 100}%`,
                        width: `${((segment.end - segment.start) / duration) * 100}%`
                      }}
                    >
                      <div className="p-2 text-xs font-medium text-white">
                        {segment.label}
                      </div>
                    </div>
                  ))}
                  
                  {/* Playhead */}
                  <div 
                    className="absolute top-0 bottom-0 w-0.5 bg-white z-10"
                    style={{ left: `${(currentTime / duration) * 100}%` }}
                  >
                    <div className="w-3 h-3 bg-white rounded-full -ml-1.5 -mt-1"></div>
                  </div>
                </div>
                
                {/* Time markers */}
                <div className="flex justify-between mt-2 text-xs text-gray-500">
                  <span>0:00</span>
                  <span>0:15</span>
                  <span>0:30</span>
                  <span>0:45</span>
                  <span>1:00</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}