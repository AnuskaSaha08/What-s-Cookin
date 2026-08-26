/**
 * One-time CLI script to set custom admin claim on a Firebase Auth user
 * Usage: node scripts/set-admin.js <USER_UID>
 */

const admin = require("firebase-admin");

if (!process.argv[2]) {
  console.error("Usage: node scripts/set-admin.js <USER_UID>");
  process.exit(1);
}

const targetUid = process.argv[2];

// Initialize Firebase Admin SDK if not initialized
if (admin.apps.length === 0) {
  admin.initializeApp({
    credential: admin.credential.applicationDefault(),
  });
}

async function setAdminClaim(uid) {
  try {
    await admin.auth().setCustomUserClaims(uid, { admin: true });
    console.log(`Successfully granted admin privileges to user UID: ${uid}`);
    process.exit(0);
  } catch (error) {
    console.error("Error setting admin claim:", error);
    process.exit(1);
  }
}

setAdminClaim(targetUid);
