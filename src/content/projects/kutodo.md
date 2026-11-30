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
order: 60
trace: {"input":"eCampus HTML + 로컬 Task","decision":"원본 비교 후 선택 반영","output":"개인 일정과 학업 일정 통합"}
hidden: false
logo: "/images/projects/kutodo/icon.png"
thumbnail: "/images/projects/kutodo/thumbnail.png"
technologies: ["Flutter","Dart","WebView","Drift / SQLite","HTML parsing","Kotlin"]
oneLine: "eCampus 학업 일정과 개인 할 일을 함께 관리하는 Android 앱"
summary: "DB 재설계·이관과 조회 개선, eCampus 원본 비교·선택 반영, 위젯 데이터 호환과 main 통합을 담당했습니다."
role: {"ko":"DB 재설계·이관·측정, eCampus 가져오기와 사용자 데이터 보존, 위젯 DB 호환·통합을 담당했습니다.","en":"Handled DB redesign, migration and measurement, eCampus import with user-data preservation, and widget data compatibility and integration."}
problem: "공개 API 없는 LMS 일정을 가져오면서 사용자 편집과 기존 데이터를 보존"
decision: "원본과 사용자 데이터를 분리하고, 읽기 전용 검토 후 선택한 변경만 transaction으로 반영"
result: "졸업 프로젝트 완료. v0.1.1 APK와 최종 발표 공개, S24 로그인·검토·선택 반영 확인 기록 보존"
demo: {"type":"apk","url":null}
links: {"demo":null,"source":"https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT","release":"https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/releases/tag/v0.1.1","video":"https://youtu.be/w-3K3oa7_xM","caseStudy":"https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/README.md"}
translations: {"en":{"oneLine":"An Android app for eCampus coursework and personal tasks.","summary":"Handled DB redesign, migration and query improvements, selective eCampus import, widget data compatibility, and main integration.","problem":"Import LMS tasks without a public API while preserving user edits and existing data.","decision":"Separate source data from user data; preview changes without writes and apply selected changes in a transaction.","result":"Graduation project completed. Published the v0.1.1 APK and final presentation, with recorded S24 sign-in, review, and selected-import checks.","trace":{"input":"eCampus HTML + local tasks","decision":"Compare source fields before import","output":"Academic + personal task management"}}}
---

## Overview

건국대학교 컴퓨터공학부 3인 졸업 프로젝트로, 2026년 1·2학기에 개발을 마쳤습니다. eCampus에서 가져온 학업 할 일과 개인 할 일을 로컬 DB에서 함께 관리합니다. 할 일 생성·수정·완료·휴지통, 폴더·목록·태그, 홈 조회와 월·주 캘린더, Android 오늘·주간·월간 위젯을 제공합니다.

공식 공개 API가 없어 사용자가 WebView로 로그인한 뒤 HTML을 수집합니다. 학교 원본을 수정하는 양방향 동기화가 아니라, 변경을 검토하고 로컬에 선택 반영하는 가져오기입니다.

## My Contribution

저는 eCampus 세션·HTML 수집·파싱, DB 재설계·migration·조회 측정, 원본 비교·검토·선택 반영과 공통 할 일 흐름을 담당했습니다. 팀원의 홈·캘린더·위젯을 DB v7 및 목록 계약에 맞춰 연결하고 main 통합과 문서화를 진행했습니다.

홈 UI와 오늘·주간 위젯은 이의빈, 앱 캘린더와 월간 위젯은 이유환의 담당입니다. 위젯 전체를 개인 구현으로 설명하지 않습니다. [학기별 성과와 역할](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/학기별%20개발%20성과와%20역할.md)에 작업 이력을 남겼습니다.

## eCampus Import

```mermaid
flowchart TB
  accTitle: KUTODO eCampus 가져오기 흐름
  accDescr: WebView 세션으로 HTML을 수집하고 원본 필드를 비교합니다. 읽기 전용 검토 후 선택한 변경을 transaction으로 저장하고 commit 뒤 알림과 위젯을 갱신합니다.
  L["WebView · eCampus 로그인"] -->|쿠키 세션| H["HTTP 수집 · HTML 파싱"]
  H --> C["sourceKey · 원본 필드 비교"]
  D[("Drift / SQLite · 로컬 Task")] -->|기존 항목| C
  C --> P["읽기 전용 preview · 선택 검토"]
  P -->|transaction · 선택 반영| D
  D -->|commit 이후| W["알림 · 위젯 갱신"]
```

`sourceKey`와 원본 필드로 NEW / CHANGED / MISSING을 비교합니다. 미리보기는 DB를 변경하지 않으며, 선택한 변경을 한 transaction으로 반영합니다. 알림 등 OS 호출은 commit 이후에 실행해 저장 실패와 외부 부수 효과를 분리했습니다.

학교 원본과 사용자 메모·목록·태그를 분리해 재가져오기 때 사용자 편집을 보존합니다. 수집·파싱 실패를 정상 빈 목록으로 오해해 기존 할 일을 완료 처리하지 않도록, 응답 완전성과 오류를 확인한 뒤 누락 항목을 검토합니다.

## Data Model & Migration

v5→v6에서는 원본과 사용자 데이터의 경계를 나누고, 관계 일괄 조회·transaction·외래키·이관 기록을 보완했습니다. 메모 덮어쓰기, 완료 해제 후 시각 잔존, 예상 밖 HTML 처리 문제를 고정 입력으로 재현해 수정 전후를 비교했습니다.

v6→v7에서는 폴더가 목록 그룹과 Task 저장 위치를 함께 담당하던 구조를 **폴더 → 목록 → 할 일**로 분리했습니다. 모든 Task에 목록 하나를 요구하고 태그는 별도로 연결했습니다. 기존 소속·완료·휴지통·원본 연결을 보존하며, 잘못된 소속과 실패 rollback을 검증했습니다. v7의 분류·이관 개선과 아래 v5→v6 성능 측정은 별개의 결과입니다.

## Query Performance

Task마다 관계를 추가 조회하던 경로를 ID 500개 단위 일괄 조회로 변경했습니다.

| 합성 Task 수 | 조회 중앙값: v5 → v6 | 조회당 SELECT: 전 → 후 |
| --- | --- | --- |
| 100 | 16.204 → 4.3145 ms | 201 → 3 |
| 1,000 | 96.2755 → 20.5745 ms | 2,001 → 5 |

동일 Windows 환경의 Drift 메모리 SQLite에서 크기별 예열 3회·반복 10회로 측정했습니다. 1,000개 기준 중앙값은 약 78.6% 줄었습니다. Android 전체 앱·디스크 DB·현재 v7 성능 측정은 아닙니다. [측정 조건·원본과 한계](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/검증%20및%20측정.md)를 공개했습니다.

## Validation & Results

- 11월 28일 통합 기준 Flutter 테스트 316건·Android 위젯 테스트 23건 통과 기록이 있습니다. 이후 상단 버튼 복원 후 홈 61건과 분석을 별도 확인했습니다. 서로 겹치는 테스트이므로 합산하지 않습니다.
- Galaxy S24의 11월 28일 빌드에서 로그인 → 검토 → 선택 반영을 확인했습니다. 기존 Task 8개를 보존하고 신규 2개를 과목 목록에 배치했으며, DB `integrity_check`는 `ok`였습니다. [비식별 검증 기록](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/evidence/integration/latest-main-20261128.json)을 근거로 합니다.
- v0.1.1 Android APK와 [최종 발표 영상](https://youtu.be/gma9HP5-IUY), [발표 PDF](https://github.com/GIRIBUIN/KU_GRADUATION_PROJECT/blob/main/docs/materials/final/KUTODO_2026_최종발표.pdf)를 공개했습니다. 위 Demo는 별도의 UI 시연 영상입니다.

## Limitations

프로젝트 완료와 모든 환경의 검증 완료는 구분합니다. v0.1.1은 release APK 빌드·서명·구성 확인 결과이며, 위 S24 가져오기 확인은 11월 28일의 이전 빌드 기준입니다. 최신 APK 자체의 전체 실기기 회귀 검증을 뜻하지 않습니다.

세션·쿠키 정리, WebView 종료 시 `MissingPluginException`, 런처별 위젯·자정·절전 갱신과 실제 알림은 후속 확인이 남았습니다. iOS·웹·기기 간 동기화·OCR·스토어 배포는 완료 범위에 포함하지 않습니다.
