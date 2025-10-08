import React, { useState, useEffect } from 'react';
import { X, Play, Download, Share2 } from 'lucide-react';
import { Button } from './button';

interface AdModalProps {
  isOpen: boolean;
  onClose: () => void;
  action: 'download' | 'publish';
  onComplete: () => void;
}

export default function AdModal({ isOpen, onClose, action, onComplete }: AdModalProps) {
  const [adProgress, setAdProgress] = useState(0);
  const [canSkip, setCanSkip] = useState(false);
  const [adCompleted, setAdCompleted] = useState(false);
  const adDuration = 15; // 15 seconds
  const skipThreshold = 0.7; // 70% of ad duration

  useEffect(() => {
    if (!isOpen) {
      setAdProgress(0);
      setCanSkip(false);
      setAdCompleted(false);
      return;
    }

    const interval = setInterval(() => {
      setAdProgress(prev => {
        const newProgress = prev + (100 / adDuration);
        
        if (newProgress >= skipThreshold * 100 && !canSkip) {
          setCanSkip(true);
        }
        
        if (newProgress >= 100) {
          setAdCompleted(true);
          clearInterval(interval);
          return 100;
        }
        
        return newProgress;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpen, skipThreshold]);

  const handleSkip = () => {
    if (canSkip || adCompleted) {
      onComplete();
      onClose();
    }
  };

  const handleClose = () => {
    if (adCompleted) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden">
        {/* Ad Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-gray-600">Advertisement</span>
          </div>
          <button
            onClick={handleClose}
            disabled={!adCompleted}
            className={`p-2 rounded-lg transition-colors ${
              adCompleted 
                ? 'text-gray-400 hover:text-gray-600 hover:bg-gray-100' 
                : 'text-gray-300 cursor-not-allowed'
            }`}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Ad Content */}
        <div className="aspect-video bg-gradient-to-br from-primary-600 to-accent-400 flex items-center justify-center relative">
          <div className="text-center text-white p-8">
            <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 w-20 h-20 mx-auto mb-6 flex items-center justify-center">
              <Play className="h-10 w-10" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Upgrade to ClipPulse Pro</h2>
            <p className="text-xl text-primary-100 mb-6">
              Skip ads forever and get unlimited HD exports
            </p>
            <div className="flex items-center justify-center space-x-6 text-primary-100">
              <div className="text-center">
                <div className="text-2xl font-bold">∞</div>
                <div className="text-sm">Credits</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">4K</div>
                <div className="text-sm">Quality</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">0</div>
                <div className="text-sm">Ads</div>
              </div>
            </div>
          </div>

          {/* Skip Button */}
          <button
            onClick={handleSkip}
            disabled={!canSkip && !adCompleted}
            className={`absolute bottom-4 right-4 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              canSkip || adCompleted
                ? 'bg-white/20 backdrop-blur-sm text-white hover:bg-white/30'
                : 'bg-gray-500/50 text-gray-300 cursor-not-allowed'
            }`}
          >
            {adCompleted ? 'Continue' : canSkip ? 'Skip Ad' : `Skip in ${Math.ceil((skipThreshold * 100 - adProgress) / (100 / adDuration))}s`}
          </button>
        </div>

        {/* Progress Bar */}
        <div className="h-1 bg-gray-200">
          <div 
            className="h-full bg-primary-600 transition-all duration-1000 ease-linear"
            style={{ width: `${adProgress}%` }}
          ></div>
        </div>

        {/* Action Buttons */}
        <div className="p-6 bg-gray-50">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">
                Ready to {action === 'download' ? 'download' : 'publish'}?
              </h3>
              <p className="text-sm text-gray-600">
                Your video is ready for {action === 'download' ? 'download' : 'publishing to social media'}
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="secondary" onClick={onClose}>
                Cancel
              </Button>
              <Button 
                onClick={handleSkip}
                disabled={!adCompleted}
                className="min-w-[120px]"
              >
                {action === 'download' ? (
                  <>
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </>
                ) : (
                  <>
                    <Share2 className="h-4 w-4 mr-2" />
                    Publish
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}