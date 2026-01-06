'use server';

import { syncRulesFromSheet } from '@/lib/sync';

export async function publishChanges() {
    try {
        console.log('Publishing changes via Server Action...');
        await syncRulesFromSheet();
        return { success: true };
    } catch (error) {
        console.error('Error in publishChanges action:', error);
        return { success: false, error: error instanceof Error ? error.message : String(error) };
    }
}
