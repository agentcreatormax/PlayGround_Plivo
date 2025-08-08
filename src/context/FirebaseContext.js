import React, { createContext, useContext, useEffect, useState } from 'react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInWithCustomToken, signInAnonymously, onAuthStateChanged } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Create a Context for Firebase services
const FirebaseContext = createContext(null);

// Custom hook to consume Firebase services
export const useFirebase = () => useContext(FirebaseContext);

// Firebase Provider component responsible for initialization
export const FirebaseProvider = ({ children }) => {
  const [firebaseApp, setFirebaseApp] = useState(null);
  const [auth, setAuth] = useState(null);
  const [db, setDb] = useState(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null); // To track the authenticated user

  useEffect(() => {
    // Access the Canvas-provided global variables explicitly using `window.`
    const appId = typeof window.__app_id !== 'undefined' ? window.__app_id : 'default-app-id';
    const firebaseConfig = typeof window.__firebase_config !== 'undefined' ? JSON.parse(window.__firebase_config) : {};
    const initialAuthToken = typeof window.__initial_auth_token !== 'undefined' ? window.__initial_auth_token : null;

    console.log("FirebaseContext: Starting Firebase initialization process...");
    let authInstance = null; // Declare authInstance here to ensure scope for cleanup

    try {
      // Initialize Firebase App
      const app = initializeApp(firebaseConfig);
      authInstance = getAuth(app); // Assign to authInstance
      const dbInstance = getFirestore(app);

      setFirebaseApp(app);
      setAuth(authInstance); // Set the auth state
      setDb(dbInstance);

      console.log("FirebaseContext: Firebase App, Auth, DB instances are set in state.");

      // Set up the onAuthStateChanged listener first
      // This listener will be the definitive source of the user state
      // and will signal when the authentication system is truly ready.
      const unsubscribeAuth = onAuthStateChanged(authInstance, (currentUser) => {
        setUser(currentUser);
        setLoading(false); // Crucially, set loading to false once the listener provides a state
        console.log("FirebaseContext: onAuthStateChanged - User state updated:", currentUser ? currentUser.uid : 'No user');
      });

      // Now attempt the initial sign-in (custom token or anonymous)
      const attemptInitialSignIn = async () => {
        try {
          if (initialAuthToken) {
            console.log("FirebaseContext: Attempting custom token sign-in...");
            await signInWithCustomToken(authInstance, initialAuthToken);
            console.log('Firebase signed in with custom token successfully.');
          } else {
            console.log("FirebaseContext: Attempting anonymous sign-in...");
            await signInAnonymously(authInstance);
            console.log('Firebase signed in anonymously successfully.');
          }
        } catch (error) {
          console.error('FirebaseContext: Error during initial Firebase sign-in attempt:', error.code, error.message);
          // Even if initial sign-in fails, onAuthStateChanged will still fire with null user
          // and setLoading(false) will be called within that listener.
        }
      };

      attemptInitialSignIn();

      // Return the unsubscribe function for cleanup
      return () => {
        console.log("FirebaseContext: Cleanup running. Unsubscribing auth listener.");
        unsubscribeAuth(); // Call the specific unsubscribe function
      };

    } catch (error) {
      console.error("FirebaseContext: Firebase initialization failed completely (check config):", error);
      setLoading(false); // If initialization itself throws, stop loading
    }

  }, []); // Empty dependency array ensures this runs only once on mount

  // The value provided to the context includes Firebase app, auth, db instances,
  // current user state, and loading status.
  return (
    <FirebaseContext.Provider value={{ firebaseApp, auth, db, user, loading }}>
      {children}
    </FirebaseContext.Provider>
  );
};
