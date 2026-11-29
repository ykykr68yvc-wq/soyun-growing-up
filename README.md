# 소윤이 키우기 - 공개 웹 배포

## 공개 주소 만들기 (Render + GitHub)

이 프로젝트는 실시간 기록 공유를 위해 Node.js 서버와 WebSocket을 사용합니다. HTML 파일만 올리는 정적 호스팅이 아니라 Web Service로 배포해야 합니다.

1. GitHub에 로그인하고 새 저장소(repository)를 만듭니다.
2. 이 ZIP의 압축을 푼 뒤, 파일 전체(package.json, server.js, render.yaml, public 폴더)를 저장소에 업로드합니다.
3. Render에 로그인한 뒤 **New → Web Service**를 선택하고 방금 만든 GitHub 저장소를 연결합니다.
4. `render.yaml` 설정을 확인하거나 다음 값으로 지정합니다.
   - Build Command: `npm install`
   - Start Command: `npm start`
5. **Deploy**를 누릅니다. 배포가 완료되면 Render가 `https://...onrender.com` 형태의 공개 주소를 제공합니다.
6. 그 주소를 친구들에게 보내면 각자 접속할 수 있습니다.

## 알아둘 점
- 실제 공개 주소는 Render가 배포를 완료한 뒤 생성합니다. 이 프로젝트 파일만으로 미리 주소를 정하거나 대신 계정에 배포할 수는 없습니다.
- 공개 URL에서 WebSocket은 자동으로 보안 연결을 사용합니다.
- 현재 랭킹 데이터는 서버 메모리에 있어 서버가 재시작되면 초기화됩니다. 장기간 보관하려면 PostgreSQL 등의 데이터베이스를 추가해야 합니다.
- 무료 호스팅은 일정 시간 사용하지 않으면 잠들거나 첫 접속이 느릴 수 있습니다.
- 배포 후 URL이 열리는지, 휴대폰과 다른 네트워크에서 접속되는지 확인하세요.

## 로컬 실행
Node.js 18 이상 설치 후:
```bash
npm install
npm start
```
브라우저에서 `http://localhost:3000` 접속.
