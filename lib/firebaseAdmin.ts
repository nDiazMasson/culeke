import { initializeApp, getApps, getApp, cert, ServiceAccount } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

function getAdminDb() {
    if (!getApps().length) {
        // Verify env vars are present before initializing to avoid crash
        if (!process.env.FIREBASE_PROJECT_ID || !process.env.FIREBASE_CLIENT_EMAIL || !process.env.FIREBASE_PRIVATE_KEY) {
            console.error("Missing Firebase Admin environment variables");
            throw new Error("Missing Firebase Admin environment variables");
        }

        const serviceAccount: ServiceAccount = {
            projectId: process.env.FIREBASE_PROJECT_ID,
            clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
            privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
        };

        initializeApp({
            credential: cert(serviceAccount),
        });
    } else {
        getApp();
    }
    return getFirestore();
}

const adminDb = getAdminDb();

export { adminDb };
