import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/src/lib/auth';
import { unlink } from 'node:fs/promises';
import path from 'node:path';
import { prisma } from '@/src/lib/prisma';

// DELETE /api/emojis/[id] — 이모지 삭제
export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const emoji = await prisma.emoji.findUnique({ where: { id } });
  if (!emoji) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  // 소유자 확인
  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });
  if (!user || emoji.userId !== user.id) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  // 파일 삭제
  const filePath = path.join(process.cwd(), 'public', 'uploads', emoji.filename);
  try {
    await unlink(filePath);
  } catch {
    // 파일이 이미 없으면 무시
  }

  await prisma.emoji.delete({ where: { id } });

  return NextResponse.json({ success: true });
}
