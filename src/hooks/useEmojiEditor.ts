'use client';

import { useState, useCallback } from 'react';

export interface EmojiStyles {
  outline: { enabled: boolean; color: string; width: number };
  shadow: {
    enabled: boolean;
    color: string;
    blur: number;
    offsetX: number;
    offsetY: number;
  };
  border: { enabled: boolean; radius: number; color: string; width: number };
  padding: number;
}

export type EditorStep = 'upload' | 'processing' | 'editing';

const DEFAULT_STYLES: EmojiStyles = {
  outline: { enabled: true, color: '#ffffff', width: 4 },
  shadow: { enabled: false, color: 'rgba(0,0,0,0.3)', blur: 6, offsetX: 2, offsetY: 2 },
  border: { enabled: false, radius: 20, color: '#e5e7eb', width: 2 },
  padding: 20,
};

export function useEmojiEditor() {
  const [step, setStep] = useState<EditorStep>('upload');
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [removedBgBlob, setRemovedBgBlob] = useState<Blob | null>(null);
  const [progress, setProgress] = useState(0);
  const [progressMessage, setProgressMessage] = useState('');
  const [styles, setStyles] = useState<EmojiStyles>(DEFAULT_STYLES);

  const handleImageSelected = useCallback(async (file: File) => {
    const url = URL.createObjectURL(file);
    setOriginalImage(url);
    setStep('processing');
    setProgress(0);
    setProgressMessage('모델 로딩 중...');

    try {
      const { removeBackground } = await import('@imgly/background-removal');
      const blob = await removeBackground(file, {
        progress: (key: string, current: number, total: number) => {
          const pct = total > 0 ? Math.round((current / total) * 100) : 0;
          setProgress(pct);
          if (key.includes('fetch')) setProgressMessage('모델 다운로드 중...');
          else if (key.includes('compute')) setProgressMessage('배경 제거 중...');
        },
        output: { format: 'image/png', quality: 1 },
      });
      setRemovedBgBlob(blob);
      setStep('editing');
    } catch (err) {
      console.error('Background removal failed:', err);
      setStep('upload');
      setOriginalImage(null);
    }
  }, []);

  const updateStyles = useCallback((partial: Partial<EmojiStyles>) => {
    setStyles((prev) => ({ ...prev, ...partial }));
  }, []);

  const applyPreset = useCallback((preset: EmojiStyles) => {
    setStyles(preset);
  }, []);

  const reset = useCallback(() => {
    setStep('upload');
    setOriginalImage(null);
    setRemovedBgBlob(null);
    setProgress(0);
    setProgressMessage('');
    setStyles(DEFAULT_STYLES);
  }, []);

  return {
    step,
    originalImage,
    removedBgBlob,
    progress,
    progressMessage,
    styles,
    handleImageSelected,
    updateStyles,
    applyPreset,
    reset,
  };
}
