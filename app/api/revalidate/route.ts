import { NextRequest, NextResponse } from 'next/server';
import { syncRulesFromSheet } from '@/lib/sync';

export async function POST(req: NextRequest) {
    const secret = req.nextUrl.searchParams.get('secret');

    if (secret !== process.env.REVALIDATION_SECRET) {
        return NextResponse.json({ message: 'Invalid token' }, { status: 401 });
    }

    try {
        const result = await syncRulesFromSheet();
        return NextResponse.json({ revalidated: true, count: result.count, now: Date.now() });
    } catch (err) {
        console.error(err);
        return NextResponse.json({ message: 'Error revalidating' }, { status: 500 });
    }
}
