// 防灌單：Firebase App Check（搭配 reCAPTCHA Enterprise，客人不用點驗證圖）
// firebase-config.js 的 appCheckKey 留空時不啟用，網站照常運作。設定步驟見 README。
import {initializeAppCheck,ReCaptchaEnterpriseProvider} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app-check.js';
// 用 * 匯入：瀏覽器若還快取著沒有 appCheckKey 的舊設定檔，頁面也不會壞掉
import * as config from './firebase-config.js';

// reCAPTCHA 被擋（例如廣告阻擋器）時 SDK 會一直等下去，所以加上時限：
// 逾時就不帶驗證繼續送，由 Firebase 決定收或拒絕，客人才不會卡在「送出中…」
const WAIT=6000;
class Provider extends ReCaptchaEnterpriseProvider{
  getToken(){let t;const late=new Promise((_,no)=>{t=setTimeout(()=>no(new Error('reCAPTCHA 沒有回應')),WAIT)});
    return Promise.race([super.getToken(),late]).finally(()=>clearTimeout(t))}
}

// 要在使用登入與資料庫之前呼叫；回傳同一個 app，方便直接包住 initializeApp()
export function protect(app){
  if(config.appCheckKey){
    try{initializeAppCheck(app,{provider:new Provider(config.appCheckKey),isTokenAutoRefreshEnabled:true})}
    catch(e){console.warn('App Check 無法啟用',e)}
  }
  return app;
}
