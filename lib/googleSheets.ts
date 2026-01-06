import { google } from 'googleapis';
import { z } from 'zod';

// Define the schema for a Rule, validating and normalizing input from the generic Sheet
const RuleSchema = z.object({
    id: z.string().default(''),
    title: z.string().default(''),
    description: z.string().default(''),
    difficulty: z.string()
        .transform((val) => {
            // Normalize: Trim, lowercase check, then map to Title Case
            const normalized = val.trim().toLowerCase();
            if (normalized.includes('veterano')) return 'Veterano';
            if (normalized.includes('profesional')) return 'Profesional';
            if (normalized.includes('amateur')) return 'Amateur';
            return 'Amateur'; // Default fallback
        }),
    lastUpdated: z.string().default(() => new Date().toISOString()),
    category: z.string().default('General').transform(val => val.trim() || 'General'),
});

export type Rule = z.infer<typeof RuleSchema>;

export async function getRulesFromSheet(): Promise<Rule[]> {
    try {
        const scopes = ['https://www.googleapis.com/auth/spreadsheets.readonly'];
        const jwt = new google.auth.JWT(
            process.env.GOOGLE_SHEETS_CLIENT_EMAIL,
            undefined,
            process.env.GOOGLE_SHEETS_PRIVATE_KEY?.replace(/\\n/g, '\n'),
            scopes
        );

        const sheets = google.sheets({ version: 'v4', auth: jwt });
        const response = await sheets.spreadsheets.values.get({
            spreadsheetId: process.env.GOOGLE_SHEET_ID,
            range: 'Reglas!A:F',
        });

        const rows = response.data.values;
        if (!rows || rows.length === 0) {
            return [];
        }

        // Skip header if present
        const dataRows = rows.slice(1);

        return dataRows.map((row) => {
            // Map array indices to object keys strictly
            const ruleData = {
                id: row[0],
                title: row[1],
                description: row[2],
                difficulty: row[3], // Column D
                lastUpdated: row[4],
                category: row[5], // Column F
            };

            // Parse with Zod to enforce types and transforms
            return RuleSchema.parse(ruleData);
        });

    } catch (error: any) {
        console.error('Error fetching from Google Sheets:', error);
        if (error.response) {
            console.error('Google API Error Response:', error.response.data);
        }
        return [];
    }
}
