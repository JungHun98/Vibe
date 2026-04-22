'use client';

interface ProcessingViewProps {
  progress: number;
  message: string;
}

export default function ProcessingView({ progress, message }: ProcessingViewProps) {
  return (
    <div className="w-full max-w-lg mx-auto flex flex-col items-center gap-6 py-12">
      <div className="relative w-20 h-20">
        <svg className="animate-spin w-20 h-20" viewBox="0 0 80 80">
          <circle
            cx="40"
            cy="40"
            r="34"
            stroke="#e5e7eb"
            strokeWidth="6"
            fill="none"
          />
          <circle
            cx="40"
            cy="40"
            r="34"
            stroke="#6366f1"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 34}`}
            strokeDashoffset={`${2 * Math.PI * 34 * (1 - progress / 100)}`}
            className="transition-[stroke-dashoffset] duration-300"
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-gray-700">
          {progress}%
        </span>
      </div>
      <p className="text-gray-600 text-sm">{message}</p>
      {progress < 30 && (
        <p className="text-xs text-gray-400 max-w-xs text-center">
          처음 사용 시 모델 파일을 다운로드합니다. 이후에는 캐시되어 빠르게 처리됩니다.
        </p>
      )}
    </div>
  );
}
