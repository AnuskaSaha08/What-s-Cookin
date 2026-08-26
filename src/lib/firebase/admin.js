import * as admin from "firebase-admin";

const initAdmin = () => {
  if (admin.apps.length > 0) {
    return admin.app();
  }

  const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL;
  // Replace escaped newlines if they are present in the env string
  const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY
    ? process.env.FIREBASE_ADMIN_PRIVATE_KEY.replace(/\\n/g, "\n")
    : undefined;

  // We only initialize if we have the variables, avoiding crashes during build 
  // where env vars might not be present
  if (projectId && clientEmail && privateKey) {
    return admin.initializeApp({
      credential: admin.credential.cert({
        projectId,
        clientEmail,
        privateKey,
      }),
    });
  }
  
  console.warn("Firebase Admin missing credentials, skipping initialization.");
  return null;
};

const adminApp = initAdmin();

// We export a getter for the auth and db so we don't throw immediately if uninitialized
export const getAdminAuth = () => adminApp ? admin.auth() : null;
export const getAdminDb = () => adminApp ? admin.firestore() : null;
