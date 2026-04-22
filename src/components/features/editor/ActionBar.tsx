'use client';

import { useSession } from 'next-auth/react';

interface Props {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  onSaveToGallery: () => void;
  saving: boolean;
}

export default function ActionBar({ canvasRef, onSaveToGallery, saving }: Props) {
  const { data: session } = useSession();

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'emoji.png';
      a.click();
      URL.revokeObjectURL(url);
    }, 'image/png');
  };

  return (
    <div className="flex gap-3 justify-center">
      <button
        onClick={handleDownload}
        className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors"
      >
        PNG 다운로드
      </button>
      {session?.user && (
        <button
          onClick={onSaveToGallery}
          disabled={saving}
          className="rounded-lg border border-indigo-600 px-5 py-2.5 text-sm font-semibold text-indigo-600 hover:bg-indigo-50 transition-colors disabled:opacity-50"
        >
          {saving ? '저장 중...' : '갤러리에 저장'}
        </button>
      )}
    </div>
  );
}
