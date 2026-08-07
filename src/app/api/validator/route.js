// [FRONTEND] src/app/api/revalidate/route.js
import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

export async function POST(request) {
  const secret = request.headers.get('x-revalidate-secret');

  if (secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ message: 'Invalid secret' }, { status: 401 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: 'Invalid JSON body' }, { status: 400 });
  }

  const { slugUrl } = body || {};

  if (!slugUrl) {
    return NextResponse.json({ message: 'slugUrl is required' }, { status: 400 });
  }

  try {
    revalidatePath(`/${slugUrl}`);
    return NextResponse.json({ revalidated: true, path: `/${slugUrl}` });
  } catch (err) {
    return NextResponse.json(
      { message: 'Error revalidating', error: err.message },
      { status: 500 }
    );
  }
}