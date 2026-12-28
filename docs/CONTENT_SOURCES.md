# 콘텐츠와 재사용 자산의 근거

외부 원본은 읽기 전용으로 확인했습니다. 현재 작업 폴더는 D:/_workspace/repos/portfolio/portfolio-v2입니다.

## 프로젝트

| 프로젝트 | 읽은 근거 | 반영 범위 |
| --- | --- | --- |
| ZZZ | Career DB/04_Portfolio/projects/EXP-014_ZZZ.md; 기존 github.io | 전체 구조·DB·Express와 AWS 통합, 수업 시연, 역할·운영 검증 한계 |
| KUROOM | Career DB/04_Portfolio/projects/EXP-032_KUROOM.md | 시간표 정제·직접 조회·반응형 UI·시간대·계산 결과 비교, 검증된 데이터 규모 |
| KUTODO | Career DB/02_Details/[EXP-016] KU Todo 상세 기록; D:/10_proj/kutodo의 명세·코드 | 명시적 WebView 로그인, HTML 파싱, sourceKey·원본 필드 비교, preview·선택 반영, Drift/SQLite |
| 발주콜 | Career DB/02_Details/[EXP-019] 발주콜 상세 기록 | 매장 발주·납품·지급·원장, AI 활용, 보류·미사용, 보존본 debug 빌드와 실패 테스트 |
| ct | Career DB/04_Portfolio/projects/EXP-031_ct.md | Go CLI·템플릿·파일 보존·환경 진단·registry·v0.3.1 배포 |
| Review Analyzer | Career DB/04_Portfolio/projects/EXP-007_Review_Analyzer.md; 기존 github.io | MySQL·Flask session/routes·library·통합, 팀 담당 분리·local GUI 범위·schema 불일치 |
| Smart Parking | Career DB/04_Portfolio/projects/EXP-015_Smart_Parking.md; 기존 github.io | RPi3 중앙 노드·MQTT·SQLite·Flask·kernel status·heartbeat·AP 통합 |

Convoary 추가(2026-10-21): D:/_workspace/repos/chatgpt-explorer의 README.md, docs/SYNC.md, SECURITY.md, package.json, public/manifest.json, src/models/types.ts, src/storage/index.ts, src/sync/payload.ts를 확인했습니다. 탐색기형 ChatGPT 대화 정리·로컬 저장·선택적 Dropbox 암호화 동기화·v0.1 alpha 범위를 반영했습니다. README의 YouTube 영상(8-YvxsedAxQ)을 상세에 연결했습니다. 사용자가 제공한 C:/Users/healt/Videos/convorary/demo.mkv를 음성·부가 스트림 제거, H.264/yuv420p·30fps·CRF 28·faststart로 변환해 public/videos/projects/convoary/demo.mp4에 연결했습니다. 카드에는 사용자가 dist/images/projects/covoary/thumbnail.png로 제공한 1280×720 공통 썸네일을 public/images/projects/convoary/thumbnail.png로 복사해 기본 표시합니다. 호버 시 영상을 재생하고 벗어나면 썸네일로 복귀합니다. dark/light 파일을 나누지 않았습니다. 원본 영상과 원본 프로젝트는 수정하지 않았습니다.

Career DB 루트: D:/99_career_scan/00_Career DB.

KUTODO에서 읽은 로컬 자료:

- docs/이캠퍼스 연동 구조 분석.md
- docs/데이터 모델.md
- docs/specifications/e-campus 동기화 명세.md
- lib/data/local/app_database.dart
- lib/data/services/ecampus_todo_parser.dart
- lib/data/services/ecampus_sync_classifier.dart

확인된 저장소는 @DriftDatabase 기반이므로 Room을 기술로 추가하지 않았습니다. NEW/CHANGED/REMOVED 개념을 현재 코드의 상태 이름과 혼동하지 않으며, 사라진 미래 마감 항목의 제한적 자동 완료 정책과 live E2E 미검증을 상세에 기록했습니다. 세션은 매 동기화 직후 반드시 종료된다고 주장하지 않습니다. PDF의 표현보다 실제로 읽은 코드·명세의 좁은 확인 범위를 우선했습니다.

발주콜은 구현본과 UI가 존재하지만 실제 기기·매장 사용·외부 배포는 없습니다. 2026-09-28 보존본 검증은 debug APK 성공, 552 통과·1 제외·57 실패입니다. 보류 상태와 AI 생성·제안 코드 활용을 명시했으며 비공개 source를 공개 링크로 노출하지 않았습니다.

## 프로필과 PDF

| V2 복사본 | 읽기 전용 원본 |
| --- | --- |
| public/files/resume-public.pdf | 공개용 한국어 이력서 `resume-public-ko.pdf` |
| public/files/resume-public-en.pdf | 공개용 영어 이력서 `resume-public-en.pdf` |
| public/images/profile/jeonggil.jpg | D:/10_proj/GIRIBUIN.github.io/public/imgs/profile.jpg |

공개용 이력서 두 파일은 원본 그대로 사용합니다. 기존 포트폴리오 PDF는 공개 파일과 다운로드 목록에서 제거했습니다. 학력은 공개 이력서와 기존 resume.ts의 건국대학교 컴퓨터공학부·2027년 2월 졸업 예정 정보를 사용했습니다. 이메일은 공개 이력서와 기존 사이트의 giribuin@gmail.com을 사용합니다.

GitHub·LinkedIn·Velog URL은 기존 사이트에서 확인한 값을 공통 config로 옮겼습니다. Instagram·Discord는 null로 두었습니다. 기존 프로젝트 참고 이미지의 현재 경로와 출처는 docs/ASSETS.md에 기록합니다.

## Skills와 개발 원칙

- src/data/skills.ts: V2 프로젝트 tech와 원본 src/data/resume.ts·projects/entries/review-analyzer.ts에서 확인한 기술만 사용했습니다. Docker는 Review Analyzer 개발 환경·배포 시도 경험이며 운영 성공을 의미하지 않습니다. 근거 없는 Java·Kotlin·Oracle Cloud·C++는 추가하지 않았습니다.
- src/data/buildPrinciples.ts: 원칙의 자기소개 문장은 포트폴리오용으로 정리한 표현입니다. 프로젝트 사례는 기존 7개 Markdown의 검증된 범위만 사용합니다. AI 활용과 미검증 범위도 함께 남겼습니다.
- Hero는 제공된 githubprofile.png, About은 jeonggil.jpg를 사용합니다. me.jpg는 연결하지 않았습니다.

## 홈 카드 정보 재검증 (2026-10-13)

- 최종 문구·ownership/teamSize·category·cardTech·action·빈 정보는 [HOME_CARD_AUDIT.md](HOME_CARD_AUDIT.md)에 기록했습니다.
- EXP Fact Sheet 5개와 EXP-016·EXP-019 상세 기록, workspace README·구현 명세 및 기존 github.io project data를 읽기 전용으로 대조했습니다.
- 이동된 발주콜 보존본은 D:/99_career_scan/reconstruction_archive/github_temp/EXP-019_order-app의 CURRENT_FLOW_DESIGN.md 및 SQLite schema로 확인했습니다. MoaOrder의 서버 기술 계획을 발주콜 기술로 사용하지 않았습니다.
- KUTODO는 Flutter·WebView·Drift/SQLite이며 category는 Android입니다. 공개 중간 beta URL을 Release에 연결했습니다.
- Review Analyzer는 기존 github.io에 영상 URL이 있지만 EXP-007은 공개 영상 미확인으로 기록하므로 신규 action을 추가하지 않았습니다.
- Case Study는 7개 모두 null이며 명시적 URL이 있을 때만 자동 노출합니다. 상세 body와 기존 notes는 보존합니다.
- 기존 제공 썸네일 6개와 KUTODO null을 유지했으며 이미지 제작·교체·배포는 하지 않았습니다.

## Deep Dive 본문 재작성 (2026-10-15)

- 수정 대상은 projects의 한국어 본문 7개와 project-notes/en의 영어 본문 7개다. 프로젝트 frontmatter는 수정 전 SHA-256과 비교해 보존 여부를 확인한다.
- 원본 사이트의 src/data/projects/entries/zzz.ts, smart-parking.ts, review-analyzer.ts와 Portfolio PDF를 읽기 전용으로 대조했다.
- Career DB의 02_Details에서 EXP-007·014·015·016·019·031·032 상세 기록을 확인했다. EXP-007·014·015·031·032는 04_Portfolio/projects의 Fact Sheet도 함께 사용했다.
- 한국어는 작성자가 직접 배경·담당 범위·구현을 설명하는 합니다/했습니다 문장으로, 영어는 같은 사실 범위의 1인칭 설명으로 정리했다. 자료에 없는 장애 경험·감정·성과·독자 설계 서사는 추가하지 않았다.
- 공개 본문의 조사자 시점 표현과 Career DB·로컬 경로 나열을 제거했다. 출처와 충돌 판단은 이 문서에서 관리하며, 테스트 시점·팀 기여 경계·미완성 상태는 본문에도 유지했다.

| 프로젝트 | 본문에서 풀어 쓴 내용 | 유지한 사실 경계 |
| --- | --- | --- |
| ZZZ | 수집·저장·처리·서비스, 단계적 AWS 확장, Google Health 전환, 규칙 계산과 설명 생성 | 팀원 수집기·prediction 담당, 광범위한 AI 활용, 수업 시연 범위, live 데이터·운영 검증 한계 |
| Smart Parking | RPi3 broker·저장·대시보드, MQTT 구독, heartbeat·커널 상태 인터페이스, AP 통합 | RPi1·RPi2 드라이버는 팀원 담당, RPi3 단일 장애 지점, 수업용 모형 |
| Review Analyzer | 분석과 라이브러리 관계, 세션·라우트·화면 통합, Linux/NKS 배포 시도의 한계 | 저장 중복 처리와 request-time cache 구분, 크롤러·Gemini 팀 담당, recommended_info 스키마 불일치 |
| ct | 기존 파일 보존, doctor/setup 분리, registry 쓰기 보호, 릴리스 | 개인 실사용, 2026-10-13 검증과 editor stub, 모든 OS 설치 재현·외부 성과 미확인 |
| KUROOM | 정적 JSON 흐름, 직접 조회, 주간·시간대 경계, Python/TypeScript 비교 | 시간표 정보와 실제 점유 구분, 2026-10-13 릴리스·테스트 수치, 공개 주소 미확정 |
| KUTODO | WebView·HTML·sourceKey, 공통 Task와 원본 필드, preview·선택 반영, 누락 항목 방어 정책 | PDF의 즉시 세션 종료 설명을 사용하지 않음, Drift/SQLite, 2026-09-22 테스트와 후속 위젯 통합 빌드 실패 구분, 실제 계정 E2E 미검증 |
| 발주콜 | 실제 업무 요구, AI 반복 구현, 매장별 DB·주문 snapshot·납품·지급·선금 | 독자 설계 서사 없음, 2026-09-28의 552 통과·1 제외·57 실패, 실제 설치·현장 사용 없음, 보류와 MoaOrder 후속 기획 구분 |

Career DB·원본 사이트·PDF·프로젝트 코드에는 쓰기 작업을 하지 않았다. 프로젝트 자체의 재실행·학교 서버 접근·새 배포 없이 기존 검증 기록을 시점과 함께 사용했다.

## Deep Dive 구조도 간소화 (2026-10-15)

- 공개 본문의 ASCII 흐름도를 Mermaid로 교체했다. 각 프로젝트는 입력·핵심 처리·저장·사용자 접점의 큰 관계만 한 장으로 표현한다.
- 세부 파일명·변경하기 쉬운 테스트 수치·기능 나열은 줄이고 배경, 담당 범위, 핵심 판단, 현재 상태를 남겼다. 자료에 없는 관계나 비어 있는 항목은 추가하지 않는다.
- Mermaid는 Markdown 빌드 시 SVG로 렌더링한다. 한국어·영어 본문에 각각 접근성 제목과 설명을 포함하며, 브라우저용 Mermaid 스크립트는 추가하지 않는다.
- 프로젝트 frontmatter, 홈 카드, 상세 route와 YouTube 재생 방식은 유지한다.

## 구조도 및 상세 제목 재검토 (2026-10-15)

- EXP-014·015·007·032 Fact Sheet, EXP-016 상세와 원본 portfolio entries를 다시 대조했다. ZZZ의 기존 zzz-cloud.png와 KUROOM의 kuroom_architecture.mmd도 읽기 전용으로 확인했다.
- ZZZ는 AWS 시연 단계의 센서 수집(IoT Core·Lambda), Google Health 수집, RDS, API Gateway·Lambda API, EC2 Express 경로를 구분했다. 규칙 계산과 Groq 설명의 역할은 본문에 남겼다. 구버전 로컬 구성이나 계획 리소스를 현재 운영 구성처럼 합치지 않았다.
- Smart Parking은 감지·제어 장치와 RPi3 내부 broker·subscriber·SQLite·Flask를 구분하고 RPi2의 만차 상태 구독을 표현했다.
- Review Analyzer는 JavaScript UI, Flask, Facade, Selenium·BeautifulSoup, Gemini, MySQL 사이의 요청·호출 관계로 수정했다. 미구현 request cache와 실패한 Cloud 배포는 구조도에 추가하지 않았다.
- KUROOM은 Python 데이터 준비와 TypeScript 브라우저 조회를 분리했다. Python 기준 엔진과 비교 테스트는 본문으로 설명한다.
- KUTODO는 WebView 로그인 세션, HTTP 수집·파싱, 기존 Task 비교, preview와 선택 반영의 동기화 흐름을 표현했다. 자동 동기화나 완성되지 않은 위젯 연동은 포함하지 않는다.
- ct와 발주콜은 본문만으로 설명 가능한 단순 도식을 제거했다. 구조도는 선택 사항이며 없는 프로젝트에 빈 섹션을 만들지 않는다.
- 상세 제목을 프로젝트 소개·개발 배경·시스템 아키텍처·담당 역할과 주요 설계 결정·현재 상태 등으로 정리했다. 그래프의 자연 크기를 유지해 모바일에서는 그래프 내부만 가로 스크롤된다.

## 남은 제작·판단

- 제공받은 프로젝트 썸네일 6쌍을 public/images/projects/[slug]/에 정리하고 dark 버전을 카드에 연결했습니다. ORDER는 발주콜, PARKING LOT은 Smart Parking에 연결했습니다. KUTODO 썸네일과 프로젝트별 logo, 새 라이브 Demo는 아직 없으며 KUTODO는 텍스트 fallback을 표시합니다.
- 영어 문구는 읽은 근거의 번역·요약이며 사용자 최종 검토가 필요합니다.
- 대표작 순서·선정, 카드 높이와 미리보기 비율, 모바일 Header의 두 줄 배치를 실제 사용감으로 판단할 수 있습니다.
- PDF는 원문을 보존했으므로, 사이트의 기술·검증 범위·연락처와 PDF 문구의 최종 일치는 사람이 별도 검토할 수 있습니다.

## 프로젝트 아이콘·썸네일 추가 (2026-10-21)

- 사용자가 제공한 zzz, parking, ct, kuroom 저장소의 assets/icon.png·thumbnail.png를 public/images/projects/[slug]/에 원본 그대로 복사했습니다. parking은 smart-parking slug에 연결했습니다.
- 아이콘은 기존 logo 필드에, 썸네일은 thumbnail 필드에 연결했습니다. 기존 MP4 호버 재생과 상세 YouTube 링크를 유지하며 dark/light 구분은 없습니다.
- Review Analyzer·KUTODO·발주콜에는 새 자산을 추가하지 않았습니다.

## systems-track 설계 반영 (2026-11-10)

읽은 문서:

- `D:/_workspace/systems-track/backend-systems/spool/_planning/01_project.md`
- `D:/_workspace/systems-track/backend-systems/spool/_planning/02_project_capabilities.md`
- `D:/_workspace/systems-track/backend-systems/spool/_planning/todo.md`
- `D:/_workspace/systems-track/backend-systems/spool/README.md`, `go.mod`, `cmd/spool/main.go`
- `D:/_workspace/systems-track/ai-systems/KVcompact/01_project.md`
- `D:/_workspace/systems-track/ai-systems/KVcompact/02_project_capabilities.md`

Spool은 Q/D/C·manifest·내구성 ack·입장 제한·재전송·회수 순서, 독립 receipt/ledger와 fault injection, 동일 내구성의 group commit 비교를 설계 내용으로 정리했습니다. 실제 코드는 fmt.Println 진입점이며 내부 구현 파일은 확인되지 않았습니다. In Progress를 유지하되 core 구현·crash 검증·benchmark·운영 완료를 주장하지 않습니다.

KVCompact는 4-bit packed blocks/BF16 residual·타일 복원·Qwen2 adapter·독립 oracle·비교 실험·GPU feasibility gate를 계획으로 정리했습니다. 문서의 이론 계산·완료 목표·예상 역량을 실측 성과로 옮기지 않았습니다. 계획한 Python/PyTorch/Triton 등은 본문에서 명시하고 사용 경험 metadata로 올리지 않았습니다. 코드·baseline 실행·GPU 실측·품질 결과가 없다는 원문의 경계를 유지합니다.

공통 전략·취업·진학 평가·Strong/Moderate 등급과 일정 추정은 공개 프로젝트 설명에서 제외했습니다. 원본 작업 폴더는 읽기만 했으며 수정하지 않았습니다. 공개 URL이 확인된 기존 Spool GitHub 링크만 유지하고 내부 설계 파일 경로를 사이트 링크로 만들지 않았습니다.

## KUTODO 완료 반영 (2026-11-30)

- 사용자 완료 확인과 `D:/_workspace/repos/kutodo`의 README, `docs/학기별 개발 성과와 역할.md`, `docs/검증 및 측정.md`, `docs/다음 작업.md`, `docs/media/README.md`, `docs/evidence/integration/latest-main-20261128.json`을 확인했습니다.
- GitHub API로 main `96a397a3115ba6fab9b7c19b2c6338c5c0b49059`가 로컬과 일치함을 확인하고, 공개 v0.1.1 릴리스·APK·UI 시연·최종 발표 링크를 반영했습니다. 저장소는 읽기만 했습니다.
- status는 completed, validation은 tested를 유지합니다. DB·가져오기·통합은 본인 역할, 홈·캘린더·위젯 구현은 팀 역할과 구분했습니다. v5→v6의 100/1,000 Task 조회 측정 원본 JSON과 현재 관계 500개 단위 조회·transaction·v7 migration 코드를 대조했습니다.
- 316 Flutter·23 Android 테스트는 통합 기준, 이후 홈 61건은 겹치는 별도 검사이며 합산하지 않습니다. S24 확인은 11월 28일 source `1995de4`·versionCode 9 기준입니다. 공개 v0.1.1(versionCode 10)의 빌드·서명·구성 확인을 전체 실기기 검증으로 확대하지 않습니다.
- 기존 영어 문서는 과거 기록으로 보존하고 `notes.en: en/kutodo-current`로 최신 한·영 내용을 연결합니다. 사용자가 수정한 기존 썸네일은 교체하지 않았습니다.

## 판단과 경험 중심 본문 보강 (2026-12-28)

- 기존 한·영 상세의 구현·링크·검증 범위를 보존하고 상황, 선택의 비용과 다음 작업의 기준을 보강했습니다. 개발 당시의 개인적 의도와 현재 코드에서 설명할 수 있는 장단점을 동일하게 취급하지 않습니다.
- ZZZ의 PROJECT_STRUCTURE.md·DECISION_LOG.md, parking의 README·MQTT 주제, ct의 README·기존 생성/registry 코드 근거, kuroom의 루트·web README·경계 테스트, convoary의 README·docs/SYNC.md, Kokchack의 project-definition.md, kutodo의 DB 비교·학기별 역할·가져오기 명세를 로컬에서 읽었습니다. Review Analyzer는 GitHub README를 API로 확인했습니다.
- KUTODO는 기존 Flutter 앱을 유지하며 Kotlin 비교본의 일부 데이터 규칙을 가져온 기록을 연결했습니다. 최초 Flutter 선택 이유와 프레임워크 성능 우열은 추정하지 않습니다. Spool·KVCompact는 기존 systems-track의 단일 범위·모델 선택·검증 설계와 비용을 사용하며 구현 경험으로 바꾸지 않습니다.
- 공개 본문의 회고는 다음 작업의 기준으로 정리한 초안입니다. 작성자의 당시 감정이나 이미 달성한 역량을 생성하지 않습니다. 실제 선택 주체·검토 대안·버전 이유 등 확인이 필요한 질문과 이력서 문장 후보는 Git 추적에서 제외한 로컬 작업 문서에 있습니다. 원본 앱·PDF를 수정하거나 새 앱 벤치마크를 실행하지 않았습니다.
- 기존 project-notes/en의 OS 쓰기 제한은 유지돼 새 영어 본문 5개를 project-translations/en/*-story.md에 두고 notes.en으로 선택합니다. 프로젝트 metadata는 계속 projects 컬렉션 한 곳에서 관리합니다.

## 폴더·자산 정리 (2026-10-21)

- 두 참고 이미지를 프로젝트별 reference.png로 이동했고 파일 내용은 유지했습니다.
- 미사용 dark/light SVG 12개, 이전 Smart Parking cover.webp, 미사용 me.jpg와 마이그레이션 전용 검증 스크립트를 제거했습니다.
- 출처와 원본·생성물의 구분은 ASSETS.md에서 관리합니다. 기존 제작 계획은 과거 기록으로 표시했습니다.
