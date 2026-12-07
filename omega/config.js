// Firebase 실시간 공유 설정.
// 비워 두면(null) 각자 브라우저에 저장되고, "공유 링크 복사"로 조합을 주고받을 수 있어요.
// Firebase 콘솔의 웹 앱 설정값을 아래에 붙여 넣으면 실시간 공유가 켜져요. (README.md 참고)
window.FIREBASE_CONFIG = {
  projectId: "omega-summit",
  databaseURL: "https://omega-summit-default-rtdb.firebaseio.com"
};
/* 예시:
window.FIREBASE_CONFIG = {
  apiKey: "...",
  authDomain: "...firebaseapp.com",
  databaseURL: "https://...firebasedatabase.app",
  projectId: "...",
  appId: "..."
};
*/
