// Firebase Configuration for TodoGym Pro
// This file contains the Firebase SDK configuration for client-side usage
// Used for: Push Notifications, Authentication, Storage, Analytics

import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDsYa6csd4sVUhIHVgiJzMbAeoIn2gV8hE",
  authDomain: "gymshark-e7acb.firebaseapp.com",
  projectId: "gymshark-e7acb",
  storageBucket: "gymshark-e7acb.firebasestorage.app",
  messagingSenderId: "420519304532",
  appId: "1:420519304532:web:23e42ae06efae78a9bfcc1",
  measurementId: "G-JZ86S2HXH1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
export const messaging = getMessaging(app);

// Request permission for push notifications
export const requestNotificationPermission = async () => {
  try {
    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      console.log('Notification permission granted.');
      
      // Get FCM token
      const token = await getToken(messaging, {
        vapidKey: 'YOUR_VAPID_KEY_HERE' // You'll need to generate this in Firebase Console
      });
      
      console.log('FCM Token:', token);
      return token;
    } else {
      console.log('Unable to get permission to notify.');
      return null;
    }
  } catch (error) {
    console.error('Error getting notification permission:', error);
    return null;
  }
};

// Listen for foreground messages
export const onMessageListener = () =>
  new Promise((resolve) => {
    onMessage(messaging, (payload) => {
      console.log('Message received in foreground:', payload);
      resolve(payload);
    });
  });

export default app;
