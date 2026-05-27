import { getDatabase, ref, push, set, get, child } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-database.js";
import { app } from './firebase-config.js';

const db = getDatabase(app);

export async function pushData(path, data) {
    const newRef = push(ref(db, path));
    await set(newRef, data);
    return {
        key: newRef.key,
        fullPath: `${path}/${newRef.key}`
    };
}

export async function getData(path) {
    const dbRef = ref(db);
    const snapshot = await get(child(dbRef, path));
    return snapshot.exists() ? snapshot.val() : null;
}

export function getDatabasePath(path) {
    return ref(db, path);
}

window.pushDataToFirebase = pushData;
window.getDataFromFirebase = getData;
