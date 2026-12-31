import { NextResponse } from 'next/server';
import { getCorsHeaders } from '@/lib/cors';

export async function OPTIONS(req: Request) {
  return new NextResponse(null, {
    status: 204,
    headers: getCorsHeaders(req.headers.get('origin')),
  });
}

export async function GET(req: Request) {
  return NextResponse.json(
    {
      ok: true,
      configured: Boolean(process.env.GMAIL_APP_PASSWORD),
    },
    {
      headers: getCorsHeaders(req.headers.get('origin')),
    }
  );
}
