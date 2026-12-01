# hoony83.github.io

[ONE WAVE PRO](https://hoony83.github.io/one-wave-pro/) 계산기를 소개하는 루트 홈페이지입니다. 계산기 코드는 [one-wave-pro](https://github.com/hoony83/one-wave-pro) 저장소에서 따로 관리합니다.

이 저장소를 고칠 때 지킬 점:

- `index.html`의 네이버 소유확인 태그를 지우지 않습니다. 지우면 소유확인이 풀릴 수 있습니다.
- 올리기 전에 `node check.mjs`, 배포한 뒤에 `node check.mjs --live`로 검사합니다. `--live`는 계산기의 구글 태그와 인증 파일도 확인합니다. 하나라도 실패하면 먼저 고칩니다.
- `robots.txt`는 `hoony83.github.io` 아래의 모든 사이트에 적용됩니다.
- `CNAME`(커스텀 도메인)을 추가하면 계산기 주소도 바뀔 수 있으므로 추가하지 않습니다.
- 계산기와 브라우저 저장 공간을 함께 쓰므로 JavaScript와 서비스워커를 넣지 않습니다.
- `one-wave-pro` 폴더를 만들지 않습니다. 계산기 주소와 겹칩니다.
