import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, signInAnonymously, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, doc, setDoc, getDocs, collection, query, orderBy, limit, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  projectId: "game-suite-5d189",
  appId: "1:130023825617:web:a80707bcdc506f41cd25f0",
  apiKey: "AIzaSyDoZTc3Vftb_ZEDtGRBMgxlJiqT-5B-URA",
  authDomain: "game-suite-5d189.firebaseapp.com",
  storageBucket: "game-suite-5d189.firebasestorage.app",
  messagingSenderId: "130023825617",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

let currentUid = null;
let readyResolve;
let readyReject;
const readyPromise = new Promise((resolve, reject) => {
  readyResolve = resolve;
  readyReject = reject;
});

onAuthStateChanged(auth, (user) => {
  if (user) {
    currentUid = user.uid;
    readyResolve(user.uid);
  }
});

signInAnonymously(auth).catch((err) => {
  console.error("TokenMaxer cloud sign-in failed:", err);
  readyReject(err);
});

async function saveScore(displayName, data) {
  await readyPromise;
  const ref = doc(db, "leaderboard", currentUid);
  await setDoc(
    ref,
    {
      displayName: displayName || "Anonymous Burner",
      lifetimeTokens: data.lifetimeTokens,
      level: data.level,
      bestLevel: data.bestLevel,
      rebirths: data.rebirths,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}

async function fetchLeaderboard(count) {
  const q = query(collection(db, "leaderboard"), orderBy("lifetimeTokens", "desc"), limit(count || 20));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ uid: d.id, ...d.data() }));
}

window.TMCloud = {
  ready: readyPromise,
  saveScore,
  fetchLeaderboard,
  getUid: () => currentUid,
};
