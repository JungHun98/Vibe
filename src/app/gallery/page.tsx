'use client';

import { useEffect, useState, useCallback } from 'react';
import { useSession } from 'next-auth/react';
import Image from 'next/image';

interface EmojiItem {
  id: string;
  filename: string;
  name: string | null;
  width: number;
  height: number;
  createdAt: string;
  user: { name: string | null; image: string | null };
  userId: string;
}

export default function GalleryPage() {
  const { data: session } = useSession();
  const [emojis, setEmojis] = useState<EmojiItem[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchEmojis = useCallback(async (cursor?: string) => {
    setLoading(true);
    try {
      const url = cursor ? `/api/emojis?cursor=${cursor}` : '/api/emojis';
      const res = await fetch(url);
      const data = await res.json();
      setEmojis((prev) => (cursor ? [...prev, ...data.emojis] : data.emojis));
      setNextCursor(data.nextCursor);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEmojis();
  }, [fetchEmojis]);

  const handleDelete = async (id: string) => {
    if (!confirm('삭제하시겠습니까?')) return;
    const res = await fetch(`/api/emojis/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setEmojis((prev) => prev.filter((e) => e.id !== id));
    }
  };

  const handleDownload = (filename: string) => {
    const a = document.createElement('a');
    a.href = `/uploads/${filename}`;
    a.download = filename;
    a.click();
  };

  return (
    <main className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Gallery</h1>
          <p className="text-gray-500 mt-2">만들어진 이모지 모음</p>
        </div>

        {emojis.length === 0 && !loading && (
          <p className="text-center text-gray-400 py-20">
            아직 저장된 이모지가 없습니다.
          </p>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {emojis.map((emoji) => (
            <div
              key={emoji.id}
              className="group relative bg-white rounded-xl border border-gray-200 p-3 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="aspect-square relative bg-[repeating-conic-gradient(#f3f4f6_0%_25%,transparent_0%_50%)] bg-[length:16px_16px] rounded-lg overflow-hidden">
                <Image
                  src={`/uploads/${emoji.filename}`}
                  alt={emoji.name || 'emoji'}
                  fill
                  className="object-contain"
                  sizes="(max-width:640px) 50vw, (max-width:1024px) 25vw, 20vw"
                />
              </div>

              {/* 호버 시 액션 버튼 */}
              <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/60 rounded-xl">
                <button
                  onClick={() => handleDownload(emoji.filename)}
                  className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                >
                  다운로드
                </button>
                {session?.user?.id === emoji.userId && (
                  <button
                    onClick={() => handleDelete(emoji.id)}
                    className="rounded-lg bg-red-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-600"
                  >
                    삭제
                  </button>
                )}
              </div>

              {/* 작성자 정보 */}
              <div className="mt-2 flex items-center gap-1.5">
                {emoji.user.image && (
                  <Image
                    src={emoji.user.image}
                    alt=""
                    width={18}
                    height={18}
                    className="rounded-full"
                  />
                )}
                <span className="text-xs text-gray-500 truncate">
                  {emoji.user.name || '익명'}
                </span>
              </div>
            </div>
          ))}
        </div>

        {nextCursor && (
          <div className="text-center mt-8">
            <button
              onClick={() => fetchEmojis(nextCursor)}
              disabled={loading}
              className="rounded-lg border border-gray-300 px-6 py-2 text-sm text-gray-700 hover:bg-gray-100 disabled:opacity-50"
            >
              {loading ? '로딩 중...' : '더 보기'}
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
