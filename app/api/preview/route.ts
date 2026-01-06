import { NextResponse } from 'next/server';
import { getRulesFromSheet } from '@/lib/googleSheets';

export const dynamic = 'force-dynamic';

export async function GET() {
    const rules = await getRulesFromSheet();
    return NextResponse.json(rules);
}
