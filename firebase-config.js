// 把 Firebase 主控台「專案設定 → 你的應用程式 → SDK 設定」裡的 firebaseConfig 貼在這裡，取代下面的內容。
// 這些值放在公開網站上是正常的（它們不是密碼）；資料安全是靠 firestore.rules 保護。
export const firebaseConfig = {
  apiKey: "AIzaSyCUlrZueekCuPs4sfsSDWVAt9ESUjuDQ-8",
  authDomain: "yunjing-perfume.firebaseapp.com",
  projectId: "yunjing-perfume",
  storageBucket: "yunjing-perfume.firebasestorage.app",
  messagingSenderId: "476475377869",
  appId: "1:476475377869:web:67f065c887769682bbc184"
};

// 防灌單用的 reCAPTCHA Enterprise「網站金鑰」（公開的，不是密碼；請不要貼「密鑰 secret」）。
// 留空＝不啟用。設定步驟見 README 的「防灌單」。
export const appCheckKey = "";
