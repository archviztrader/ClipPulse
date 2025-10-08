'use client';

import React, { useState } from 'react';
import { Key, ExternalLink, Check, CircleAlert as AlertCircle } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select';
import { Button } from './button';
import { Input } from './input';

interface Engine {
  id: string;
  name: string;
  description: string;
  setupUrl: string;
  apiKeyRequired: boolean;
}

interface EngineSelectorProps {
  selectedEngine: string;
  onEngineChange: (engineId: string) => void;
  apiKeys: Record<string, string>;
  onApiKeyChange: (engineId: string, apiKey: string) => void;
}

const engines: Engine[] = [
  {
    id: 'invideo',
    name: 'InVideo AI',
    description: 'Professional video creation with templates',
    setupUrl: 'https://invideo.io/api',
    apiKeyRequired: true
  },
  {
    id: 'runway',
    name: 'Runway Gen-4',
    description: 'Cutting-edge generative AI',
    setupUrl: 'https://runwayml.com/api',
    apiKeyRequired: true
  },
  {
    id: 'synthesia',
    name: 'Synthesia',
    description: 'AI avatar video generation',
    setupUrl: 'https://www.synthesia.io/api',
    apiKeyRequired: true
  },
  {
    id: 'pictory',
    name: 'Pictory AI',
    description: 'Script to video in minutes',
    setupUrl: 'https://pictory.ai/api',
    apiKeyRequired: true
  },
  {
    id: 'lumen5',
    name: 'Lumen5',
    description: 'AI-powered video creation',
    setupUrl: 'https://lumen5.com/api',
    apiKeyRequired: true
  }
];

export default function EngineSelector({
  selectedEngine,
  onEngineChange,
  apiKeys,
  onApiKeyChange
}: EngineSelectorProps) {
  const [apiKeyInput, setApiKeyInput] = useState('');

  const selectedEngineData = engines.find(e => e.id === selectedEngine);
  const isConfigured = selectedEngineData && (!selectedEngineData.apiKeyRequired || !!apiKeys[selectedEngine]);

  const handleSaveApiKey = () => {
    if (apiKeyInput.trim() && selectedEngine) {
      onApiKeyChange(selectedEngine, apiKeyInput.trim());
      setApiKeyInput('');
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-900 dark:text-gray-100 mb-2">
          AI Engine
        </label>
        <Select value={selectedEngine} onValueChange={onEngineChange}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select an AI engine" />
          </SelectTrigger>
          <SelectContent>
            {engines.map((engine) => (
              <SelectItem key={engine.id} value={engine.id}>
                <div className="flex items-center justify-between w-full">
                  <div>
                    <div className="font-medium">{engine.name}</div>
                    <div className="text-xs text-gray-500">{engine.description}</div>
                  </div>
                  {apiKeys[engine.id] && (
                    <Check className="h-4 w-4 text-green-500 ml-2" />
                  )}
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {selectedEngineData && selectedEngineData.apiKeyRequired && !apiKeys[selectedEngine] && (
        <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
          <div className="flex items-center space-x-2 mb-3">
            <AlertCircle className="h-5 w-5 text-orange-600 dark:text-orange-400" />
            <h4 className="font-medium text-gray-900 dark:text-gray-100">API Key Required</h4>
          </div>
          <p className="text-sm text-gray-700 dark:text-gray-300 mb-4">
            To use {selectedEngineData.name}, you need to provide your API key.
            <a
              href={selectedEngineData.setupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-600 dark:text-primary-400 hover:underline ml-1 inline-flex items-center"
            >
              Get your API key here
              <ExternalLink className="h-3 w-3 ml-1" />
            </a>
          </p>
          <div className="flex space-x-2">
            <Input
              type="password"
              placeholder="Enter your API key..."
              value={apiKeyInput}
              onChange={(e) => setApiKeyInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleSaveApiKey();
                }
              }}
              className="flex-1"
            />
            <Button onClick={handleSaveApiKey} disabled={!apiKeyInput.trim()}>
              Save
            </Button>
          </div>
        </div>
      )}

      {selectedEngineData && apiKeys[selectedEngine] && (
        <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
          <div className="flex items-center space-x-2">
            <Check className="h-4 w-4 text-green-600 dark:text-green-400" />
            <span className="text-sm font-medium text-green-800 dark:text-green-200">
              {selectedEngineData.name} is configured and ready to use
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
