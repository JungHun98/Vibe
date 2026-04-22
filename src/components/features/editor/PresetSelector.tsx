'use client';

import type { EmojiStyles } from '@/src/hooks/useEmojiEditor';

const PRESETS: { name: string; styles: EmojiStyles }[] = [
  {
    name: 'Clean',
    styles: {
      outline: { enabled: true, color: '#ffffff', width: 4 },
      shadow: { enabled: false, color: 'rgba(0,0,0,0.3)', blur: 6, offsetX: 2, offsetY: 2 },
      border: { enabled: false, radius: 20, color: '#e5e7eb', width: 2 },
      padding: 20,
    },
  },
  {
    name: 'Sticker',
    styles: {
      outline: { enabled: true, color: '#ffffff', width: 8 },
      shadow: { enabled: true, color: 'rgba(0,0,0,0.25)', blur: 10, offsetX: 3, offsetY: 3 },
      border: { enabled: false, radius: 20, color: '#e5e7eb', width: 2 },
      padding: 24,
    },
  },
  {
    name: 'Bubble',
    styles: {
      outline: { enabled: false, color: '#ffffff', width: 4 },
      shadow: { enabled: false, color: 'rgba(0,0,0,0.3)', blur: 6, offsetX: 2, offsetY: 2 },
      border: { enabled: true, radius: 80, color: '#a5b4fc', width: 3 },
      padding: 30,
    },
  },
  {
    name: 'Pop',
    styles: {
      outline: { enabled: true, color: '#000000', width: 6 },
      shadow: { enabled: false, color: 'rgba(0,0,0,0.3)', blur: 6, offsetX: 2, offsetY: 2 },
      border: { enabled: false, radius: 20, color: '#e5e7eb', width: 2 },
      padding: 16,
    },
  },
  {
    name: 'Glow',
    styles: {
      outline: { enabled: false, color: '#ffffff', width: 4 },
      shadow: { enabled: true, color: '#facc15', blur: 20, offsetX: 0, offsetY: 0 },
      border: { enabled: false, radius: 20, color: '#e5e7eb', width: 2 },
      padding: 30,
    },
  },
];

interface Props {
  onSelect: (styles: EmojiStyles) => void;
}

export default function PresetSelector({ onSelect }: Props) {
  return (
    <div className="flex gap-2 flex-wrap">
      {PRESETS.map((p) => (
        <button
          key={p.name}
          onClick={() => onSelect(p.styles)}
          className="px-3 py-1.5 text-sm rounded-full border border-gray-300 hover:border-indigo-400 hover:bg-indigo-50 transition-colors text-gray-700"
        >
          {p.name}
        </button>
      ))}
    </div>
  );
}
