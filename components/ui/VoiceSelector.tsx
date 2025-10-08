'use client';

import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select';

interface Voice {
  id: string;
  name: string;
  gender: 'male' | 'female';
  accent: string;
  description: string;
}

interface VoiceSelectorProps {
  selectedVoice: string;
  onVoiceChange: (voiceId: string) => void;
}

const voices: Voice[] = [
  { id: 'rachel', name: 'Rachel', gender: 'female', accent: 'American', description: 'Warm and professional' },
  { id: 'drew', name: 'Drew', gender: 'male', accent: 'American', description: 'Confident and clear' },
  { id: 'clyde', name: 'Clyde', gender: 'male', accent: 'American', description: 'Mature and authoritative' },
  { id: 'paul', name: 'Paul', gender: 'male', accent: 'American', description: 'Friendly and conversational' },
  { id: 'domi', name: 'Domi', gender: 'female', accent: 'American', description: 'Young and energetic' },
  { id: 'dave', name: 'Dave', gender: 'male', accent: 'British', description: 'Sophisticated and articulate' },
  { id: 'fin', name: 'Fin', gender: 'male', accent: 'Irish', description: 'Charming and distinctive' },
  { id: 'sarah', name: 'Sarah', gender: 'female', accent: 'American', description: 'Professional and trustworthy' },
  { id: 'antoni', name: 'Antoni', gender: 'male', accent: 'American', description: 'Smooth and engaging' },
  { id: 'thomas', name: 'Thomas', gender: 'male', accent: 'American', description: 'Deep and resonant' },
  { id: 'emily', name: 'Emily', gender: 'female', accent: 'British', description: 'Elegant and refined' },
  { id: 'james', name: 'James', gender: 'male', accent: 'Australian', description: 'Friendly and approachable' },
  { id: 'sophia', name: 'Sophia', gender: 'female', accent: 'American', description: 'Clear and articulate' },
  { id: 'oliver', name: 'Oliver', gender: 'male', accent: 'British', description: 'Professional and authoritative' },
  { id: 'grace', name: 'Grace', gender: 'female', accent: 'American', description: 'Gentle and soothing' }
];

export default function VoiceSelector({ selectedVoice, onVoiceChange }: VoiceSelectorProps) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-900 dark:text-gray-100 mb-2">
          Voice
        </label>
        <Select value={selectedVoice} onValueChange={onVoiceChange}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select a voice" />
          </SelectTrigger>
          <SelectContent>
            {voices.map((voice) => (
              <SelectItem key={voice.id} value={voice.id}>
                <div className="flex flex-col">
                  <div className="font-medium">{voice.name}</div>
                  <div className="text-xs text-gray-500">
                    {voice.gender} • {voice.accent} • {voice.description}
                  </div>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
