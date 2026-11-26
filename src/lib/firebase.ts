/**
 * Firebase access. Data are written to the Realtime Database paths `events` and `scores`
 * (see sendExperimentData.ts and README.md). Participants are signed in anonymously.
 *
 * The configuration is read from VITE_FIREBASE_* environment variables (see .env.example).
 * Firebase web configuration is not secret; access is controlled by the database rules.
 */
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const env = import.meta.env;

if (!env.VITE_FIREBASE_DATABASE_URL) {
	throw new Error(
		'Firebase is not configured. Set the VITE_FIREBASE_* variables in .env (see .env.example) ' +
			'or, on GitHub, as repository secrets.'
	);
}

const app = initializeApp({
	apiKey: env.VITE_FIREBASE_API_KEY,
	authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
	databaseURL: env.VITE_FIREBASE_DATABASE_URL,
	projectId: env.VITE_FIREBASE_PROJECT_ID,
	storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
	messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
	appId: env.VITE_FIREBASE_APP_ID
});

export const db = getDatabase(app);
const auth = getAuth(app);

/** Signs the participant in anonymously and returns their Firebase user ID. */
export const getAuthAnonymousUser = async (): Promise<string> => {
	const { user } = await signInAnonymously(auth);
	return user.uid;
};
