// ===== הגדרות האפליקציה – זה הקובץ היחיד שצריך לערוך =====
// (שמות וקוד הבית מוזנים בתוך האפליקציה עצמה, לא כאן)

// 1) ההגדרות מ-Firebase: Project settings > General > Your apps > SDK setup and configuration > Config
//    כל עוד apiKey ריק, האפליקציה עובדת "במצב ניסיון": שומרת רק במכשיר הזה ולא מסנכרנת.
self.FIREBASE_CONFIG = {
  apiKey: "AIzaSyAjpg3QQpyDrSj30DHdiFt3uHdvAv0L6Ao",
  authDomain: "plants-neta-roy.firebaseapp.com",
  projectId: "plants-neta-roy",
  storageBucket: "plants-neta-roy.firebasestorage.app",
  messagingSenderId: "529742187155",
  appId: "1:529742187155:web:8a83f017d3b4a158ad1b66"
};

// 2) מפתח התזכורות (VAPID): Project settings > Cloud Messaging > Web Push certificates > Key pair
self.VAPID_KEY = "BHSKv2h-NnzIv8z_DFMtEu1-rO0JEh1SikWXWx8WUdZllOHLclB3qzDmBXqHdfP02_GEBOYsCexLI7UGXYs8x6I";
