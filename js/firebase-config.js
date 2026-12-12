/**
 * Firebase Configuration for ComplaintBox
 *
 * To connect to your own Firebase project:
 * 1. Create a project at https://console.firebase.google.com/
 * 2. Enable Authentication (Email/Password provider).
 * 3. Create a Cloud Firestore database and deploy `firestore.rules`.
 * 4. (Optional) Enable Firebase Storage and deploy `storage.rules` for image uploads.
 * 5. Register a Web App in Project Settings and paste your public web config below.
 *
 * Note: Firebase Web API keys are public client identifiers, not secret keys.
 * Security is enforced by Firestore Security Rules (`firestore.rules`).
 * Never put service account JSON or admin private keys in frontend code.
 *
 * When `apiKey` is left as the placeholder value, ComplaintBox automatically
 * runs in local browser Demo Mode using localStorage.
 */

export const firebaseConfig = {
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

export function isFirebaseConfigured() {
  return (
    Boolean(firebaseConfig.apiKey) &&
    firebaseConfig.apiKey !== "YOUR_FIREBASE_API_KEY" &&
    Boolean(firebaseConfig.projectId) &&
    firebaseConfig.projectId !== "YOUR_PROJECT_ID"
  );
}
