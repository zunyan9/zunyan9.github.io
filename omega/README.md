# OMEGA SUMMIT 조합 짜기

주소: https://zunyan9.github.io/omega/

- 맵별로 Dev(골키퍼), zunyang·Nissi(포워드)의 조합을 짤 수 있어요.
- 한국어 / English / 日本語 전환 가능.
- 설정 없이도 **"공유 링크 복사"** 버튼으로 지금 짠 조합 전체를 링크로 보낼 수 있어요. 받은 사람이 링크를 열면 "불러오기" 버튼이 떠요.

## 실시간 공유 켜기 (Firebase, 무료)

1. https://console.firebase.google.com 에서 **프로젝트 추가** (Google 애널리틱스는 꺼도 돼요).
2. 왼쪽 메뉴 **빌드 → Realtime Database → 데이터베이스 만들기**. 위치는 아무 곳이나, **테스트 모드**로 시작.
3. **규칙** 탭에 아래를 붙여 넣고 **게시**:

   ```json
   {
     "rules": {
       "omega-summit": { ".read": true, ".write": true }
     }
   }
   ```

   이 주소를 아는 사람은 누구나 읽고 쓸 수 있어요. 팀 조합 정도라면 괜찮지만, 비밀 정보는 넣지 마세요.
4. 프로젝트 설정(톱니바퀴) → **내 앱 → 웹(</>)** 으로 앱 등록 → 나오는 `firebaseConfig` 값을 복사.
5. 이 폴더의 `config.js`에서 `window.FIREBASE_CONFIG = null;`을 그 값으로 바꾸기. `databaseURL`이 꼭 들어 있어야 해요.

   ```js
   window.FIREBASE_CONFIG = {
     apiKey: "...",
     authDomain: "....firebaseapp.com",
     databaseURL: "https://....firebasedatabase.app",
     projectId: "...",
     appId: "..."
   };
   ```

6. 커밋하면 1~2분 뒤 사이트 오른쪽 위에 **실시간 공유 중**이 떠요. 각자 오른쪽 위에서 "나는…"을 골라 두면 누가 바꿨는지 표시돼요.

## 출처

- 맵 정보·이미지: Omega Strikers Wiki (omegastrikers.wiki.gg, CC BY-SA)
- 캐릭터 이미지: TierMaker Omega Strikers 템플릿
