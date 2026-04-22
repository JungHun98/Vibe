'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import { useEmojiEditor } from '@/src/hooks/useEmojiEditor';
import DropZone from '@/src/components/features/editor/DropZone';
import ProcessingView from '@/src/components/features/editor/ProcessingView';
import StyleControls from '@/src/components/features/editor/StyleControls';
import PresetSelector from '@/src/components/features/editor/PresetSelector';
import ActionBar from '@/src/components/features/editor/ActionBar';
import { renderEmoji } from '@/src/lib/canvas/renderEmoji';

export default function EditorPage() {
  const {
    step,
    removedBgBlob,
    progress,
    progressMessage,
    styles,
    handleImageSelected,
    updateStyles,
    applyPreset,
    reset,
  } = useEmojiEditor();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [saving, setSaving] = useState(false);

  // Canvas 렌더링 - 스타일 변경 시마다 업데이트
  useEffect(() => {
    if (!removedBgBlob || step !== 'editing') return;

    let cancelled = false;
    renderEmoji(removedBgBlob, styles).then((rendered) => {
      if (cancelled) return;
      const container = previewRef.current;
      if (!container) return;

      // 기존 캔버스 제거 후 새 캔버스 삽입
      container.innerHTML = '';
      rendered.style.maxWidth = '100%';
      rendered.style.maxHeight = '384px';
      rendered.style.objectFit = 'contain';
      container.appendChild(rendered);
      canvasRef.current = rendered;
    });

    return () => {
      cancelled = true;
    };
  }, [removedBgBlob, styles, step]);

  const handleSaveToGallery = useCallback(async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    setSaving(true);
    try {
      const blob = await new Promise<Blob | null>((res) =>
        canvas.toBlob(res, 'image/png'),
      );
      if (!blob) return;

      const formData = new FormData();
      formData.append('file', blob, 'emoji.png');
      formData.append('width', String(canvas.width));
      formData.append('height', String(canvas.height));

      const res = await fetch('/api/emojis', { method: 'POST', body: formData });
      if (!res.ok) throw new Error('Save failed');
      alert('갤러리에 저장되었습니다!');
    } catch (err) {
      console.error(err);
      alert('저장에 실패했습니다.');
    } finally {
      setSaving(false);
    }
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Emoji Maker</h1>
          <p className="text-gray-500 mt-2">
            이미지를 업로드하면 배경을 제거하고 이모티콘으로 만들어 드립니다
          </p>
        </div>

        {step === 'upload' && (
          <DropZone onImageSelected={handleImageSelected} />
        )}

        {step === 'processing' && (
          <ProcessingView progress={progress} message={progressMessage} />
        )}

        {step === 'editing' && removedBgBlob && (
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">
                스타일 편집
              </h2>
              <button
                onClick={reset}
                className="text-sm text-gray-500 hover:text-gray-700 underline"
              >
                다시 시작
              </button>
            </div>

            {/* 프리셋 */}
            <div className="mb-4">
              <p className="text-sm text-gray-500 mb-2">프리셋</p>
              <PresetSelector onSelect={applyPreset} />
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
              {/* Canvas 미리보기 */}
              <div className="flex-1 flex items-center justify-center bg-[repeating-conic-gradient(#e5e7eb_0%_25%,transparent_0%_50%)] bg-[length:20px_20px] rounded-lg min-h-[300px]">
                <div ref={previewRef} className="flex items-center justify-center" />
              </div>

              {/* 스타일 컨트롤 */}
              <div className="lg:w-72 shrink-0">
                <StyleControls styles={styles} onChange={updateStyles} />
              </div>
            </div>

            {/* 액션 바 */}
            <div className="mt-6">
              <ActionBar
                canvasRef={canvasRef}
                onSaveToGallery={handleSaveToGallery}
                saving={saving}
              />
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
