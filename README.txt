버도 로그라이크 - Cloudflare Pages 배포용

배포:
1. 이 폴더의 파일 전체를 Cloudflare Pages 프로젝트에 업로드하거나 Git 저장소에 반영합니다.
2. 빌드 명령은 비워 두고, 출력 디렉터리는 프로젝트 루트(index.html이 있는 폴더)로 설정합니다.
3. 로컬에서 확인할 때는 file://로 직접 열지 말고 로컬 정적 서버를 사용합니다.

파일 구조:
- index.html: 화면 구조
- css/style.css: 스타일
- js/main.js: 게임 진행 및 전투 로직
- js/data/game-data.js: 사건, 보스, 소속 등 게임 데이터

보스 등장 규칙:
- 1단계: 일반 사건 16~20개 후 관문 보스
- 2~4단계: 일반 사건 14~18개 후 선택형 일반 보스, 일반 사건 21~25개 후 필수 관문 보스
- 관문 보스 승리 시 다음 단계로 이동. 4단계 관문 보스 승리 시 클리어.
- 일반 보스는 이탈할 수 있으며, 이탈해도 해당 단계의 사건 카운트는 유지됩니다.
- 히든 보스는 기존 선택지 방식으로 유지됩니다.


조건부 보스 풀:
- 각 단계 bossStages 설정에서 normalConditionalPool / gateConditionalPool을 사용할 수 있습니다.
- 조건부 보스 항목 형식:
  { id: "boss_id", weight: 35, factionRequirement: "hunter_guild" }
  { id: "boss_id", weight: 30, traitRequirement: "광기" }
- factionRequirement / traitRequirement에는 문자열 또는 배열을 넣을 수 있습니다. 배열은 모두 충족해야 합니다.
- factionExclusion / traitExclusion도 지원하며, 지정한 소속/특성을 보유하지 않아야 후보에 포함됩니다.
- 기본 보스의 기본 가중치는 100, 조건부 보스의 기본 가중치도 100입니다.
- 현재 테스트용 예시로 헌터 길드 소속 관문 보스(가중치 35)와 광기 특성 일반 보스(가중치 30)가 추가되어 있습니다.
- 실제 보스가 준비되면 더미 보스 데이터와 조건부 풀 항목을 교체하거나 삭제하면 됩니다.
