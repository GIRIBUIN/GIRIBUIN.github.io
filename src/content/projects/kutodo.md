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
summary: "eCampus 가져오기와 로컬 DB를 맡았습니다. 사용자가 고친 과제 제목은 유지하고 학교에서 바꾼 마감일만 반영할 수 있습니다."
role: {"ko":"2026년 3~12월, 3인 졸업 프로젝트에서 DB 재설계·이관과 eCampus 가져오기를 맡고 팀원의 홈·캘린더·위젯을 새 DB에 연결했습니다.","en":"On a three-person capstone team (March–December 2026), I redesigned and migrated the database, built eCampus imports and integrated my teammates’ home screen, calendar and widgets."}
problem: "학교에서 바꾼 내용과 사용자가 고친 내용을 구분해야 했습니다. 학교 목록에서 과제가 사라졌다는 이유만으로 완료 처리할 수도 없었습니다."
decision: "이전 학교 원본과 새 원본을 비교해 미리보기에 표시하고, 사용자가 확인한 내용만 한 트랜잭션에 저장합니다."
result: "제목과 마감일을 따로 선택하는 네 가지 경우에 개인 메모와 분류가 유지됐습니다. 두 번째 저장이 실패한 테스트에서는 두 과제 모두 미완료로 남았습니다."
demo: {"type":"apk","url":null}
links: {"demo":null,"source":"https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT","release":"https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/releases/tag/v0.1.1","video":"https://youtu.be/w-3K3oa7_xM","caseStudy":"https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/README.md"}
translations: {"en":{"oneLine":"An Android planner for eCampus coursework and personal tasks.","summary":"I worked on imports and the local database. Students can accept a new deadline from eCampus and keep their own assignment title.","problem":"The app needed to distinguish school updates from personal edits. A missing assignment alone was also too little evidence to mark it complete.","decision":"The app compares successive school records in a read-only preview and saves the user’s confirmed choices in one transaction.","result":"All four combinations of title and deadline choices preserved notes, tags and list membership in tests. When the second of two updates failed, both assignments stayed active.","trace":{"input":"eCampus HTML + local tasks","decision":"Compare source fields before import","output":"Academic + personal task management"}}}
---

## 학교 원본과 내 일정을 따로 저장하는 이유

사용자가 ‘과제 1’을 ‘DB 과제’로 고친 뒤 학교에서 마감일만 바꾼 경우, 앱에 보이는 제목을 학교 원본과 비교하면 제목도 변경된 것처럼 보입니다. KUTODO는 `sourceKey`로 같은 과제를 찾고 [지난번 학교 원본과 새 원본](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/lib/data/services/ecampus_sync_classifier.dart#L61-L85)을 비교합니다. 이 경우 미리보기에는 마감일 변경만 표시됩니다.

사용자가 **기존 마감일 유지**를 선택해 저장해도 [비교용 원본은 갱신합니다](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/lib/data/services/ecampus_sync_apply_service.dart#L190-L232). 그래야 다음에 같은 변경을 다시 검토할 필요가 없습니다. 학교가 마감일을 한 번 더 바꾸면 그때 새 변경으로 표시됩니다.

[제목과 마감일 선택을 조합한 네 가지 테스트](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/test/data/services/ecampus_review_v6_test.dart#L157-L183)는 사용자가 볼 값과 다음 비교에 쓸 원본을 각각 확인합니다. 어느 쪽을 선택해도 개인 메모·태그·목록은 유지됩니다.

## 목록에서 사라진 과제를 자동 완료하던 문제

[5월 구현](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/commit/a0429f52bf940a507a928c8c8273cff633204b7e)에서는 마감 전인 과제가 학교 목록에서 사라지면 미리보기 단계에서 완료로 처리했습니다. 목록만으로는 사용자가 제출했는지, 학교에서 과제를 삭제했는지 알 수 없었습니다. 앱이 예상과 다른 HTML을 빈 목록으로 읽어도 기존 과제가 완료되는 문제가 있었습니다.

[10월 30일](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/commit/d35b1c0d4e52295e14905c3d9579e7c996a62cb2)에는 미리보기를 읽기 전용으로 바꾸고, 사라진 과제도 사용자가 완료나 삭제를 선택하기 전까지 유지했습니다. [다음 날](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/commit/55c7cc905dc546126d52c0467cb976f92fb504bd)에는 전체 목록을 읽었는지 확인하는 조건을 추가했습니다. 일부 페이지만 읽었다면 확인된 항목은 가져올 수 있지만 보이지 않는 과제는 누락 후보에 넣지 않습니다.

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

선택한 변경은 한 번에 저장하고 알림과 위젯은 저장이 끝난 뒤 갱신합니다. [저장 도중 두 번째 변경을 중단한 테스트](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/test/data/services/ecampus_review_v6_test.dart#L313-L369)에서는 첫 번째 변경도 취소됐고 가져오기 이력이나 알림 예약이 남지 않았습니다. 반대로 [저장 후 알림 예약만 실패한 테스트](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/test/data/services/ecampus_review_v6_test.dart#L220-L235)에서는 새 마감일이 유지됐습니다.

## 일정을 가져올 때마다 로그인하는 이유

졸업 후에도 팀이 학교 계정과 인증 정보를 관리하는 서버를 계속 운영할 수 있을지 고민했습니다. 학교 연동 제약, 서버 운영 비용과 세 명이 유지할 수 있는 범위를 함께 고려했습니다.

5월에는 사용자 동의를 받아 [앱을 열 때 한 번 자동으로 가져오는 방식](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/commit/994e2adf6ea80025996f26523f49cd05c90d20e6)도 검토했습니다. 최종 앱에서는 사용자가 기기에서 WebView로 로그인합니다. 공개 API가 없어 로그인 세션으로 학교의 HTML을 읽고 선택한 일정은 기기에 저장합니다. 가져오기가 끝나면 세션을 정리하므로 다음에 변경 사항을 확인하려면 다시 로그인해야 합니다.

## Kotlin 실험에서 Flutter 개선으로

처음에는 Android와 iOS를 함께 지원하려고 Flutter를 선택했습니다. AI를 활용하면서 복잡해진 코드를 다시 이해하고 싶었고 네이티브 Android 개발에도 관심이 생겨 Kotlin을 검토했습니다. 당시 iOS 테스트가 불편했던 점도 영향을 줬습니다.

[두 개발본을 비교한 기록](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/specifications/DB%20재설계%20비교와%20적용안.md)을 보면 Flutter 앱에 Kotlin 개발본의 원본 분리, 읽기 전용 미리보기, 선택 항목 일괄 저장 방식을 적용했습니다. 기존 앱에서 쓰던 일정 ID와 우선순위, 휴지통 상태는 보존해야 했습니다.

## DB 이관과 위젯 호환성

v6에서는 폴더가 목록을 묶는 동시에 할 일도 직접 담았습니다. v7에서는 각 할 일이 목록 하나에 속하도록 기존 폴더를 같은 ID의 목록으로 옮기고, 소속이 없던 항목은 미지정 목록에 넣었습니다. 완료·휴지통 상태와 학교 원본 연결은 유지했습니다.

저는 팀원이 만든 오늘·주간 위젯이 새 목록 구조를 읽도록 연결했습니다. 예를 들어 ‘운영체제’ 목록에 속한 일정을 미지정으로 옮기면 ‘과제’ 태그는 남아도 위젯의 목록명은 사라져야 합니다. [두 위젯의 표시 데이터 테스트](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/test/data/services/widget_list_snapshot_test.dart#L35-L116)에서 목록 이름과 색상을 변경하고 일정을 옮겼을 때 이 동작을 확인합니다.

## 일정 1,000건을 SELECT 5회로 읽는 방법

이 측정은 v7 이관 전의 v5와 v6을 비교한 결과입니다. v5는 목록을 한 번 읽은 뒤 일정마다 태그와 학교 원본을 따로 조회했습니다. 이 N+1 구조에서는 일정이 하나 늘 때마다 SELECT가 두 번 늘어납니다.

[조회 코드](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/lib/data/repositories/drift_task_repository.dart#L86-L104)에서 일정 ID를 500개씩 묶고 각 묶음의 태그와 원본을 한 번씩 읽어 메모리에서 연결했습니다. 1,000건이면 목록 1회에 두 묶음 각각 2회가 더해집니다.

| 버전 | SELECT | 조회 중앙값 |
| --- | ---: | ---: |
| [v5 원시값](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/evidence/db/task-list-2026-10-29T14-17-14-061288Z.json) | 2,001 | 96.28 ms |
| [v6 원시값](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/evidence/db/task-list-2026-10-29T15-37-43-034316Z.json) | 5 | 20.57 ms |

Windows의 Drift 인메모리 SQLite에 활성 상태의 합성 개인 일정 1,000건을 넣고 버전별로 3회 예열 후 10회 측정했습니다. [측정 대상](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/검증%20및%20측정.md)은 관계 데이터와 모델을 불러오는 `getTasks()` 호출입니다. 중앙값은 **78.6% 감소**했습니다. 스키마와 조회 코드가 함께 바뀌어 일괄 조회만의 효과는 분리할 수 없습니다. 디스크 접근과 Android 화면 렌더링은 측정에서 제외했습니다.

[학기별 역할](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/학기별%20개발%20성과와%20역할.md) · [실기기 기록](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/evidence/integration/latest-main-20261128.json) · [최종 발표](https://youtu.be/gma9HP5-IUY)

## 실기기에서 확인한 범위

2026년 11월 28일 통합 빌드로 Galaxy S24에서 로그인부터 선택 반영까지 확인했습니다. 기존 8건을 유지하고 신규 2건을 과목 목록에 추가했으며 DB 무결성 검사도 통과했습니다. 이후 배포한 v0.1.1 APK의 전체 실기기 회귀 검사는 남아 있습니다. 특히 절전 상태에서도 실제 알림이 제때 도착하는지, 위젯이 오랜 시간 최신 일정을 유지하는지까지는 확인하지 못했습니다.

## 다음 작업에 남길 기준

AI와 대화하며 설계를 구체화할수록 서비스가 커져도 제가 그 동작을 설명할 수 있을지 걱정됐습니다. 요구사항과 데이터 구조, 변경 이유를 기록한 가장 큰 이유는 제 스스로 프로젝트 전체 흐름을 이해하기 위해서였습니다.

이 경험에서 다음 설계에 가져가고 싶은 기준은 사용자가 내린 선택이 다음 실행에도 유지되는지 확인하는 것입니다. 기존 마감일을 유지한 사용자에게 같은 변경을 다시 제안한다면, 화면에 보이는 값만 확인해서는 그 문제를 찾기 어렵습니다.

성능도 마찬가지입니다. 당시 측정한 DB 조회 시간만으로는 실제 사용자가 얼마나 기다리는지 알 수 없습니다. 다음에는 기기에서 일정을 읽기 시작할 때부터 화면에 표시될 때까지 측정하고 싶습니다.
