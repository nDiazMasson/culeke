import { getRulesFromSheet } from '@/lib/googleSheets';
import { adminDb } from '@/lib/firebaseAdmin';
import { revalidatePath } from 'next/cache';

export async function syncRulesFromSheet() {
    try {
        // 1. Fetch latest data from Sheets
        const rules = await getRulesFromSheet();

        // 2. Update Firestore Cache
        const batch = adminDb.batch();
        const rulesRef = adminDb.collection('rules');

        for (const rule of rules) {
            if (!rule.id) continue;
            const ref = rulesRef.doc(rule.id);
            batch.set(ref, rule, { merge: true });
        }

        await batch.commit();

        // 3. Revalidate Next.js cache
        revalidatePath('/');

        return { success: true, count: rules.length };
    } catch (error) {
        console.error('Error syncing rules:', error);
        throw error;
    }
}
