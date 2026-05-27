import { initializeApp } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-analytics.js";

export const firebaseConfig = {
    apiKey: 'AIzaSyAGQyxz9u9Ci_OAvmB55g0qF5VATqEuRjE',
    authDomain: 'detaitotnghiep-34fc3.firebaseapp.com',
    projectId: 'detaitotnghiep-34fc3',
    storageBucket: 'detaitotnghiep-34fc3.firebasestorage.app',
    messagingSenderId: '798894224515',
    appId: '1:798894224515:web:8e030049deeb8f11ff17b6',
    measurementId: 'G-W7PG4M5R5S'
};

export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);

export function initFirebase() {
    console.log('Firebase initialized.');
}

window.firebaseConfig = firebaseConfig;
window.firebaseApp = app;
initFirebase();
