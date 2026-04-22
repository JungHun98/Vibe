import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/src/lib/auth';
import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { prisma } from '@/src/lib/prisma';

// POST /api/emojis — 이모지 저장
export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });
  if (!user) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 });
  }

  const formData = await req.formData();
  const file = formData.get('file') as File | null;
  const width = Number(formData.get('width') || 512);
  const height = Number(formData.get('height') || 512);

  if (!file) {
    return NextResponse.json({ error: 'No file' }, { status: 400 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const filename = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.png`;
  const uploadDir = path.join(process.cwd(), 'public', 'uploads');

  await mkdir(uploadDir, { recursive: true });
  await writeFile(path.join(uploadDir, filename), buffer);

  const emoji = await prisma.emoji.create({
    data: {
      userId: user.id,
      filename,
      width,
      height,
      fileSize: buffer.length,
    },
  });

  return NextResponse.json(emoji, { status: 201 });
}

// GET /api/emojis — 이모지 목록 조회
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const cursor = searchParams.get('cursor');
  const take = 20;

  const emojis = await prisma.emoji.findMany({
    take: take + 1,
    ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
    orderBy: { createdAt: 'desc' },
    include: { user: { select: { name: true, image: true } } },
  });

  const hasMore = emojis.length > take;
  if (hasMore) emojis.pop();

  return NextResponse.json({
    emojis,
    nextCursor: hasMore ? emojis[emojis.length - 1].id : null,
  });
}
