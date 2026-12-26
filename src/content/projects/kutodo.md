---
slug: "kutodo"
title: "KUTODO"
ownership: {"type":"team","teamSize":3}
category: "Android"
cardTech: ["Flutter","WebView","Drift / SQLite"]
featured: true
status: completed
origin: null
validation: tested
tags: ["Android","Selective import","Data migration"]
notes: {"en":"en/kutodo-current"}
section: "work"
order: 12
trace: {"input":"eCampus HTML + 로컬 Task","decision":"원본 비교 후 선택 반영","output":"개인 일정과 학업 일정 통합"}
hidden: false
logo: "/images/projects/kutodo/icon.png"
thumbnail: "/images/projects/kutodo/thumbnail.png"
technologies: ["Flutter","Dart","WebView","Drift / SQLite","HTML parsing","Kotlin"]
oneLine: "eCampus 일정과 개인 할 일을 관리하는 Android 앱"
summary: "DB를 재설계하고 학교 일정 가져오기를 맡았습니다. 합성 일정 1,000건을 읽는 데 필요한 SELECT를 2,001회에서 5회로 줄였습니다."
role: {"ko":"2026년 3~12월, 3인 졸업 프로젝트에서 DB 재설계·이관과 eCampus 가져오기를 맡고 팀원의 홈·캘린더·위젯을 새 DB에 연결했습니다.","en":"On a three-person capstone team (March–December 2026), I redesigned and migrated the database, built eCampus imports and integrated my teammates’ home screen, calendar and widgets."}
problem: "일정마다 태그와 학교 원본을 따로 읽었습니다. 학교의 비정상 응답은 과제 누락으로 처리돼 기존 일정까지 바뀔 수 있었습니다."
decision: "일정 ID를 500개씩 묶어 관련 데이터를 읽었습니다. 가져오기는 미리보기와 저장을 나눠 사용자가 선택한 변경만 한 트랜잭션에 반영했습니다."
result: "SELECT 2,001회 → 5회, 조회 시간 중앙값 78.6% 감소. Windows 인메모리 SQLite에서 합성 일정 1,000건을 조회한 v5와 v6의 비교입니다."
demo: {"type":"apk","url":null}
links: {"demo":null,"source":"https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT","release":"https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/releases/tag/v0.1.1","video":"https://youtu.be/w-3K3oa7_xM","caseStudy":"https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/README.md"}
translations: {"en":{"oneLine":"An Android planner for eCampus coursework and personal tasks.","summary":"I redesigned the database and built eCampus imports. Loading 1,000 synthetic tasks went from 2,001 SELECT statements to 5.","problem":"Each task triggered two more queries. Incomplete eCampus responses could also make assignments appear missing and change existing tasks.","decision":"I fetched related records in batches of 500 task IDs. A read-only import preview lets users select changes to apply in one transaction.","result":"SELECTs fell from 2,001 to 5 and median read time fell 78.6% (v5 to v6, 1,000 synthetic tasks, in-memory SQLite on Windows).","trace":{"input":"eCampus HTML + local tasks","decision":"Compare source fields before import","output":"Academic + personal task management"}}}
---

## 일정 1,000건을 SELECT 5회로 읽는 방법

목록을 한 번 읽은 뒤 일정마다 태그와 학교 원본을 따로 조회했습니다. 이 N+1 구조에서는 일정이 하나 늘 때마다 SELECT가 두 번 늘어납니다.

[조회 코드](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/lib/data/repositories/drift_task_repository.dart#L86-L104)에서 일정 ID를 500개씩 묶고 각 묶음의 태그와 원본을 한 번씩 읽어 메모리에서 연결했습니다. 1,000건이면 목록 1회에 두 묶음 각각 2회가 더해집니다.

| 버전 | SELECT | 조회 중앙값 |
| --- | ---: | ---: |
| [v5 원시값](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/evidence/db/task-list-2026-10-29T14-17-14-061288Z.json) | 2,001 | 96.28 ms |
| [v6 원시값](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/evidence/db/task-list-2026-10-29T15-37-43-034316Z.json) | 5 | 20.57 ms |

Windows의 Drift 인메모리 SQLite에 활성 상태의 합성 개인 일정 1,000건을 넣고 버전별로 3회 예열 후 10회 측정했습니다. [측정 대상](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/검증%20및%20측정.md)은 관계 데이터와 모델을 불러오는 `getTasks()` 호출입니다. 중앙값은 **78.6% 감소**했습니다. 스키마와 조회 코드가 함께 바뀌어 일괄 조회만의 효과는 분리할 수 없습니다. 디스크 접근과 Android 화면 렌더링은 측정에서 제외했습니다.

## 미리보기에서 기존 일정이 완료 처리되던 문제

공개 API가 없어 WebView 로그인 세션으로 HTML을 읽습니다. 비정상 응답을 빈 목록으로 해석하면 기존 일정을 모두 누락으로 판단할 수 있었습니다. 이전에는 검토 단계에서도 누락된 일정의 완료 상태가 바뀌었습니다.

```mermaid
flowchart TB
  accTitle: KUTODO eCampus 가져오기 흐름
  accDescr: WebView 세션으로 HTML을 수집하고 원본 필드를 비교합니다. 읽기 전용 검토 후 선택한 변경을 transaction으로 저장하고 commit 뒤 알림과 위젯을 갱신합니다.
  L["WebView · eCampus 로그인"] -->|쿠키 세션| H["HTTP 수집 · HTML 파싱"]
  H --> C["sourceKey · 원본 필드 비교"]
  D[("Drift / SQLite · 로컬 Task")] -->|기존 항목| C
  C --> P["읽기 전용 미리보기"]
  P -->|선택 항목 일괄 저장| D
  D -->|커밋 이후| W["알림 · 위젯 갱신"]
```

수집·파싱 오류와 페이지 누락을 먼저 검사하고 학교 원본의 식별값과 필드를 비교합니다. 제목을 고쳐도 같은 과제를 찾을 수 있고, 다시 가져와도 개인 메모·태그·목록을 유지합니다. 누락된 항목은 기본적으로 남겨 둡니다.

[저장 실패 테스트](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/test/data/services/ecampus_review_v6_test.dart#L313-L369)에서는 일정 두 건을 완료 처리하면서 SQLite 트리거로 두 번째 변경을 중단시켰습니다. 두 건 모두 미완료 상태로 남았고 가져오기 이력과 알림 예약도 생기지 않았습니다. 알림과 위젯 갱신은 커밋 뒤에 실행합니다.

## DB 이관과 위젯 호환성

v6에서는 폴더가 목록을 묶는 동시에 할 일도 직접 담았습니다. v7에서는 각 할 일이 목록 하나에 속하도록 기존 폴더를 같은 ID의 목록으로 옮기고, 소속이 없던 항목은 미지정 목록에 넣었습니다. 기존 완료·휴지통 상태와 학교 원본 연결을 유지하고 팀원의 위젯도 새 목록 기준으로 읽도록 맞췄습니다. 위 성능 비교는 이 이관 이전의 결과입니다.

[학기별 역할](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/학기별%20개발%20성과와%20역할.md) · [실기기 기록](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/evidence/integration/latest-main-20261128.json) · [최종 발표](https://youtu.be/gma9HP5-IUY)

## 실기기에서 확인한 범위

2026년 11월 28일 통합 빌드로 Galaxy S24에서 로그인부터 선택 반영까지 확인했습니다. 기존 8건을 유지하고 신규 2건을 과목 목록에 추가했으며 DB 무결성 검사도 통과했습니다. 이후 배포한 v0.1.1 APK의 전체 실기기 회귀 검사는 남아 있습니다.
