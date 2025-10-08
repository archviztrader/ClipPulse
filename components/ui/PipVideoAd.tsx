import React, { useState, useEffect, useRef } from 'react';
import { X, Volume2, VolumeX, Maximize2, Minimize2, Play, Pause } from 'lucide-react';

interface PipVideoAdProps {
  onClose: () => void;
  onComplete: () => void;
}

export default function PipVideoAd({ onClose, onComplete }: PipVideoAdProps) {
  const [position, setPosition] = useState({ x: 20, y: window.innerHeight - 220 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isMuted, setIsMuted] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  
  const adRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressInterval = useRef<NodeJS.Timeout>();

  useEffect(() => {
    // Start progress timer
    progressInterval.current = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + (100 / 15); // 15 seconds total
        if (newProgress >= 100) {
          onComplete();
          return 100;
        }
        return newProgress;
      });
      
      setTimeLeft(prev => {
        const newTime = prev - 1;
        if (newTime <= 0) {
          return 0;
        }
        return newTime;
      });
    }, 1000);

    return () => {
      if (progressInterval.current) {
        clearInterval(progressInterval.current);
      }
    };
  }, [onComplete]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!adRef.current) return;
    
    const rect = adRef.current.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
    setIsDragging(true);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;

    const newX = Math.max(0, Math.min(window.innerWidth - (isExpanded ? 400 : 280), e.clientX - dragOffset.x));
    const newY = Math.max(0, Math.min(window.innerHeight - (isExpanded ? 300 : 200), e.clientY - dragOffset.y));
    
    setPosition({ x: newX, y: newY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragOffset, isExpanded]);

  const toggleMute = () => {
    setIsMuted(!isMuted);
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
    }
  };

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
    }
  };

  const width = isExpanded ? 400 : 280;
  const height = isExpanded ? 300 : 200;

  return (
    <div
      ref={adRef}
      className={`fixed z-50 bg-black/90 backdrop-blur-sm rounded-lg shadow-2xl border border-white/20 transition-all duration-300 hover:scale-105 hover:shadow-3xl ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      style={{
        left: position.x,
        top: position.y,
        width: width,
        height: height,
      }}
      onMouseDown={handleMouseDown}
    >
      {/* Video Content */}
      <div className="relative w-full h-full rounded-lg overflow-hidden">
        {/* Mock Video Background */}
        <div className="w-full h-full bg-gradient-to-br from-primary-600 via-purple-600 to-accent-400 flex items-center justify-center">
          <div className="text-center text-white">
            <div className="text-2xl font-bold mb-2">ClipPulse Pro</div>
            <div className="text-sm opacity-90">Create unlimited videos</div>
            <div className="text-xs opacity-75 mt-1">Remove ads forever</div>
          </div>
        </div>

        {/* Video Controls Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40">
          {/* Top Controls */}
          <div className="absolute top-2 right-2 flex items-center space-x-1">
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleExpand();
              }}
              className="p-1.5 bg-black/50 hover:bg-black/70 rounded-full transition-colors"
            >
              {isExpanded ? (
                <Minimize2 className="h-3 w-3 text-white" />
              ) : (
                <Maximize2 className="h-3 w-3 text-white" />
              )}
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              className="p-1.5 bg-black/50 hover:bg-red-500/70 rounded-full transition-colors"
            >
              <X className="h-3 w-3 text-white" />
            </button>
          </div>

          {/* Center Play/Pause */}
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              onClick={(e) => {
                e.stopPropagation();
                togglePlay();
              }}
              className="p-3 bg-black/50 hover:bg-black/70 rounded-full transition-all hover:scale-110"
            >
              {isPlaying ? (
                <Pause className="h-6 w-6 text-white" />
              ) : (
                <Play className="h-6 w-6 text-white ml-1" />
              )}
            </button>
          </div>

          {/* Bottom Controls */}
          <div className="absolute bottom-0 left-0 right-0 p-3">
            {/* Progress Bar */}
            <div className="mb-2">
              <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary-400 to-accent-400 transition-all duration-1000"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Controls Row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleMute();
                  }}
                  className="p-1 bg-black/50 hover:bg-black/70 rounded transition-colors"
                >
                  {isMuted ? (
                    <VolumeX className="h-3 w-3 text-white" />
                  ) : (
                    <Volume2 className="h-3 w-3 text-white" />
                  )}
                </button>
                <span className="text-xs text-white/80">
                  {timeLeft}s left
                </span>
              </div>
              
              <div className="text-xs text-white/60">
                Ad • ClipPulse Pro
              </div>
            </div>
          </div>
        </div>

        {/* Resize Handle */}
        <div className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize">
          <div className="absolute bottom-1 right-1 w-2 h-2 border-r-2 border-b-2 border-white/40" />
        </div>
      </div>
    </div>
  );
}