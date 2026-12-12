import 'dotenv/config';
import {
  initializeApp,
  cert,
  getApps,
  applicationDefault,
} from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import config from '../firebase-applet-config.json';
export const adminConfigured = Boolean(
  process.env.FIREBASE_SERVICE_ACCOUNT_JSON ||
    process.env.GOOGLE_APPLICATION_CREDENTIALS,
);
export function adminServices() {
  if (!adminConfigured) throw new Error('ADMIN_NOT_CONFIGURED');
  let app = getApps()[0];
  if (!app) {
    try {
      app = initializeApp({
        credential: process.env.FIREBASE_SERVICE_ACCOUNT_JSON
          ? cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON))
          : applicationDefault(),
        projectId: process.env.FIREBASE_PROJECT_ID || config.projectId,
      });
    } catch { throw new Error('FIREBASE_ADMIN_CONFIGURATION_INVALID'); }
  }
  return {
    auth: getAuth(app),
    db: getFirestore(
      app,
      process.env.FIREBASE_DATABASE_ID ||
        config.firestoreDatabaseId ||
        '(default)',
    ),
  };
}
export async function requestUser(req: any) {
  const token = req.headers.authorization?.match(/^Bearer (.+)$/)?.[1];
  if (!token) throw new Error('UNAUTHORIZED');
  return adminServices().auth.verifyIdToken(token, true);
}
