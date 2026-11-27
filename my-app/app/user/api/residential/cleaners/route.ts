import { NextResponse } from 'next/server';
import { getAvailableCleaners } from '@/utils/db/actions';

export async function GET(request: Request) {
  try {
    const location = new URL(request.url).searchParams.get('location') ?? '';

    const cleaners = await getAvailableCleaners(location);
    return NextResponse.json(cleaners);
  } catch (error) {
    console.error('Error fetching cleaners:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
