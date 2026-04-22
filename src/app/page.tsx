'use client';

import Link from 'next/link';
import { useSession } from 'next-auth/react';

export default function HomePage() {
  const { data: session, status } = useSession();

  if (status === 'loading') {
    return (
      <main className="min-h-[calc(100vh-3.5rem)] bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Loading...</p>
      </main>
    );
  }

  return (
    <main className="min-h-[calc(100vh-3.5rem)] bg-gray-50 flex flex-col items-center justify-center p-4 text-center">
      <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
        Emoji Maker
      </h1>
      <p className="text-lg text-gray-500 max-w-md mb-8">
        이미지를 업로드하면 배경을 자동 제거하고,
        <br />
        스타일을 입혀 나만의 이모지를 만들어 보세요.
      </p>

      <div className="flex gap-4">
        <Link
          href="/editor"
          className="rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors"
        >
          이모지 만들기
        </Link>
        <Link
          href="/gallery"
          className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-100 transition-colors"
        >
          갤러리 보기
        </Link>
      </div>

      {!session && (
        <p className="mt-6 text-sm text-gray-400">
          로그인하면 만든 이모지를 갤러리에 저장할 수 있습니다.
        </p>
      )}
    </main>
  );
}
