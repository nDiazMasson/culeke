import { adminDb } from '@/lib/firebaseAdmin';
import { Rule } from '@/lib/googleSheets';

export async function getRules(): Promise<Rule[]> {
    try {
        const snapshot = await adminDb.collection('rules').get();
        if (snapshot.empty) {
            console.log('No rules found in Firestore, fallback/sync might be needed.');
            return [];
        }
        const rules = snapshot.docs.map(doc => doc.data() as Rule);
        return rules;
    } catch (error) {
        console.error('Error fetching rules from Firestore:', error);
        return [];
    }
}
