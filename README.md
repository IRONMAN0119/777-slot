# 777 +슬롯채우기 GAME

- 웹으로 플레이: https://ironman0119.github.io/777-slot/
- 게임 본체는 `index.html` 한 파일입니다. 이 파일을 고치면 웹과 앱 모두에 반영됩니다.

## 안드로이드 앱

`main`에 올릴 때마다 GitHub Actions가 앱을 자동으로 빌드합니다 (Actions 탭 → "Android 앱 빌드").

| 결과물 | 용도 |
|---|---|
| [slot777.apk](https://github.com/IRONMAN0119/777-slot/releases/download/test/slot777.apk) | 휴대폰에서 눌러 받아 바로 설치 (빌드할 때마다 최신으로 교체) |
| `slot777-playstore-aab` | Play Console에 업로드 (업로드 키를 등록한 뒤부터 생성) |

앱 버전에서 달라지는 점 (`scripts/app-shim.js`, `scripts/build-www.mjs`)
- 글꼴을 앱 안에 넣어서 인터넷 없이도 그대로 보임
- 진동은 안드로이드 진동으로, 공유는 안드로이드 공유창(카카오톡 등)으로
- 뒤로가기 버튼: 열린 창 닫기 → 홈 화면 → 앱 내리기
- 앱이 백그라운드로 가면 AUTO 자동 정지
- 세로 화면 고정

### Play 스토어용 서명 키 등록 (한 번만)

저장소 Settings → Secrets and variables → Actions 에 아래 4개를 추가하면 `.aab`가 함께 만들어집니다.

- `ANDROID_KEYSTORE_BASE64` — 업로드 키 파일(.jks)을 base64로 바꾼 글자
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS`
- `ANDROID_KEY_PASSWORD`

키 파일과 비밀번호는 잃어버리면 안 되니 안전한 곳에 따로 보관하세요. 저장소에 직접 올리면 안 됩니다.

### 직접 빌드하려면 (선택)

```
npm ci
npm run sync          # www/ 생성 후 android/에 복사
npx cap open android  # Android Studio에서 열기
```

아이콘을 바꾸려면 `assets/`의 그림을 바꾸고 `npm run icons`.
