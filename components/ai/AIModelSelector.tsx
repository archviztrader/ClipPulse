'use client';

import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Brain, ExternalLink } from 'lucide-react';

interface AIModel {
  id: string;
  name: string;
  description: string;
  provider: string;
  freeQuota?: string;
  watermark: boolean;
  apiEndpoint?: string;
  notes?: string;
}

interface AIModelSelectorProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  models: AIModel[];
}

export default function AIModelSelector({ value, onChange, label = "AI Model", models }: AIModelSelectorProps) {
  const selectedModel = models.find(m => m.id === value);

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-900 dark:text-gray-100 flex items-center mb-2">
          <Brain className="h-4 w-4 mr-2 text-primary-600" />
          {label}
        </label>
        <Select value={value} onValueChange={onChange}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder={`Select ${label}`} />
          </SelectTrigger>
          <SelectContent>
            {models.map((model) => (
              <SelectItem key={model.id} value={model.id}>
                <div className="flex flex-col">
                  <div className="font-medium">{model.name}</div>
                  <div className="text-xs text-gray-500">{model.description}</div>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {selectedModel && (selectedModel.freeQuota || selectedModel.apiEndpoint || selectedModel.notes) && (
        <div className="p-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg">
          <div className="space-y-1 text-xs text-gray-600 dark:text-gray-400">
            {selectedModel.freeQuota && (
              <p><span className="font-medium text-gray-700 dark:text-gray-300">Free Quota:</span> {selectedModel.freeQuota}</p>
            )}
            {selectedModel.watermark !== undefined && (
              <p><span className="font-medium text-gray-700 dark:text-gray-300">Watermark:</span> {selectedModel.watermark ? 'Yes' : 'None'}</p>
            )}
            {selectedModel.apiEndpoint && (
              <p className="font-mono break-all">
                <span className="font-medium text-gray-700 dark:text-gray-300">API:</span> {selectedModel.apiEndpoint}
              </p>
            )}
            {selectedModel.notes && (
              <p><span className="font-medium text-gray-700 dark:text-gray-300">Notes:</span> {selectedModel.notes}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export const ANALYSIS_MODELS: AIModel[] = [
  { id: 'chatgpt', name: 'ChatGPT (GPT-4)', description: 'OpenAI - Most capable model', provider: 'openai', watermark: false },
  { id: 'deepseek', name: 'DeepSeek R1', description: 'DeepSeek - Advanced reasoning', provider: 'deepseek', watermark: false },
  { id: 'kimi', name: 'Kimi', description: 'Moonshot AI - Long context', provider: 'moonshot', watermark: false },
  { id: 'mistral', name: 'Mistral Large', description: 'Mistral AI - Fast & efficient', provider: 'mistral', watermark: false },
  { id: 'llama', name: 'LLaMA 3', description: 'Meta - Open source', provider: 'meta', watermark: false },
  { id: 'qwen', name: 'Qwen 2.5', description: 'Alibaba - Multilingual', provider: 'alibaba', watermark: false },
  { id: 'grok', name: 'Grok', description: 'xAI - Real-time knowledge', provider: 'xai', watermark: false },
  { id: 'claude', name: 'Claude 3.5 Sonnet', description: 'Anthropic - Thoughtful analysis', provider: 'anthropic', watermark: false }
];

export const VOICE_MODELS: AIModel[] = [
  { id: 'elevenlabs', name: 'ElevenLabs', description: 'Natural & expressive voices', provider: 'elevenlabs', watermark: false },
  { id: 'playht', name: 'Play.ht', description: 'Ultra-realistic AI voices', provider: 'playht', watermark: false },
  { id: 'azure', name: 'Azure TTS', description: 'Microsoft - Enterprise grade', provider: 'microsoft', watermark: false },
  { id: 'google', name: 'Google Cloud TTS', description: 'WaveNet voices', provider: 'google', watermark: false },
  { id: 'murf', name: 'Murf AI', description: 'Professional voiceovers', provider: 'murf', watermark: false }
];

export const VIDEO_MODELS: AIModel[] = [
  {
    id: 'qwen-vl',
    name: 'Qwen-VL / Qwen-2.5-Max',
    description: 'Alibaba Cloud - Best free option',
    provider: 'alibaba',
    freeQuota: '≈1,000 calls/day via OpenRouter; 1M tokens on Alibaba Cloud',
    watermark: false,
    apiEndpoint: 'https://openrouter.ai/api/v1/chat/completions or https://dashscope.aliyuncs.com/api/v1',
    notes: 'Best true-free deal right now; 5–6 min/gen'
  },
  {
    id: 'dreamlux',
    name: 'Dreamlux AI',
    description: 'Fast video generation',
    provider: 'dreamlux',
    freeQuota: '≈5–8 clips/day (resets daily)',
    watermark: false,
    apiEndpoint: 'https://dreamlux.ai/api/v1/generate',
    notes: '4–8s, 720p, MP4 direct link'
  },
  {
    id: 'easemate',
    name: 'EaseMate AI',
    description: 'Multiple model support',
    provider: 'easemate',
    freeQuota: '30 credits (≈6×5-s videos)',
    watermark: false,
    apiEndpoint: 'https://api.easemate.ai/v1/video/create',
    notes: 'Veo-3, Kling, Runway selectable'
  },
  {
    id: 'kie-veo3',
    name: 'KIE.AI Veo-3 Wrapper',
    description: 'Google Veo-3 wrapper',
    provider: 'kie',
    freeQuota: '≈10×8-s clips/day',
    watermark: false,
    apiEndpoint: 'https://kie.ai/api/veo3',
    notes: 'Uses Google Veo-3; webhook or poll for result'
  },
  {
    id: 'google-veo2',
    name: 'Google AI Studio Veo-2',
    description: 'Fast Google model',
    provider: 'google',
    freeQuota: '2 generations/day',
    watermark: false,
    apiEndpoint: 'https://generativelanguage.googleapis.com/v1beta',
    notes: 'Fast (≤1 min) but hard-capped at 2'
  }
];
