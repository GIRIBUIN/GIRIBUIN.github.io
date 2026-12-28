---
slug: "review-analyzer"
title: "Review Analyzer"
ownership: {"type":"team","teamSize":3}
category: "Web"
cardTech: ["Python","Flask","MySQL"]
featured: false
status: completed
origin: null
validation: prototype
notes: {"en":"en/review-analyzer-story"}
tags: ["Web","Data integration"]
section: "tools"
order: 30
trace: {"input":"상품 URL + 관심 키워드","decision":"분석 결과와 개인 저장 관계 분리","output":"리뷰 요약 + 개인 라이브러리"}
technologies: ["Python","Flask","MySQL","JavaScript"]
summary: "Flask 세션과 MySQL 라이브러리를 맡아 같은 분석 결과를 여러 사용자가 각자 저장할 수 있게 했습니다."
visual: {"url":"/images/projects/review-analyzer/reference.png","alt":"기존 포트폴리오의 Review Analyzer 상품 URL 및 키워드 입력 참고 화면","caption":"초기 프로토타입의 상품·키워드 입력 화면"}
links: {"demo":null,"source":"https://github.com/GIRIBUIN/Review-Analyzer","release":null,"video":"https://youtu.be/s0NdfQGYFL4","caseStudy":null}
logo: "/images/projects/review-analyzer/icon.png"
thumbnail: "/images/projects/review-analyzer/thumbnail.png"
hidden: false
oneLine: "상품 URL과 키워드로 리뷰의 장단점을 요약하고 저장하는 웹 프로토타입"
problem: "여러 사람이 같은 결과를 저장해도 한 사람이 라이브러리에서 지운 항목이 다른 사람에게는 남아야 했습니다."
decision: "분석 본문과 사용자별 저장 관계를 별도 테이블로 나누고 사용자 ID와 분석 ID를 복합 기본 키로 묶었습니다."
result: "수업에서는 로컬 GUI 환경에서 실제 상품 리뷰 수집과 Gemini 요약을 시연했습니다. NHN Cloud의 GUI 없는 Linux 환경에서는 브라우저 실행이 불안정해 운영 배포까지 이어지지 않았습니다."
translations: {"en":{"oneLine":"A web prototype that summarizes product reviews by keyword and saves results to a personal library.","summary":"I built Flask session handling and a MySQL library so multiple people could save the same analysis independently.","problem":"Removing a saved analysis from one person’s library should leave everyone else’s copy available.","decision":"I separated analysis text from library membership and used the user and analysis IDs as a composite primary key.","result":"Our class demo collected real reviews and generated Gemini summaries on a local machine with a GUI. Browser startup was unreliable on headless Linux in NHN Cloud, and we did not reach production deployment.","visual":{"alt":"Review Analyzer input screen from the previous portfolio","caption":"Earlier reference screen from the prototype"},"trace":{"input":"Product URL + topic keywords","decision":"Separate analyses from saved relations","output":"Review summaries + personal library"}}}
role: {"ko":"3인 팀에서 인증·라우트·DB와 개인 라이브러리를 맡고 팀원의 리뷰 수집 및 분석 모듈을 웹 화면에 연결했습니다.","en":"On a team of three, I handled authentication, routes, database design and the library. I integrated my teammates’ collection and analysis modules with the web UI."}
---

## 분석을 만드는 일과 저장하는 일 나누기

상품 링크와 키워드로 리뷰를 요약하는 3인 팀 프로젝트에서 인증·DB·개인 라이브러리와 웹 통합을 맡았습니다. 수집과 분석 모듈을 연결하는 것뿐 아니라, 여러 사람이 같은 결과를 저장할 때 무엇을 함께 쓰고 무엇을 개인 데이터로 남길지 정해야 했습니다.

## 라이브러리에서 지우는 것은 사용자와 분석의 연결

Flask는 로그인 세션에서 사용자를 확인합니다. 분석 내용은 `ANALYSES`에 두고 저장할 때 `LIBRARY`에 두 ID를 추가합니다. 같은 사용자가 같은 결과를 중복 저장할 수 없으며 삭제할 때는 해당 사용자의 연결만 지웁니다. [로그인 시연](https://youtu.be/Dqj01tUyWdQ)에서 세션을 시작하는 흐름을 볼 수 있습니다.

본문을 사용자마다 복사하는 대신 분석과 저장 관계를 나눈 구조입니다. 삭제 범위가 분명해지는 대신, 조회와 삭제마다 사용자 ID와 분석 ID의 관계를 지켜야 합니다. 이 저장 구조가 있다고 해서 모든 분석 요청에서 기존 결과를 자동 재사용하는 캐시를 구현한 것은 아닙니다.

```mermaid
flowchart TB
  accTitle: Review Analyzer 웹 애플리케이션 구성
  accDescr: JavaScript 화면이 Flask에 요청하고 Facade가 리뷰 수집과 Gemini 분석을 호출합니다. Flask의 세션 및 라이브러리 기능은 MySQL과 연결됩니다.
  U["JavaScript · 입력 / 결과 화면"] <-->|HTTP| F["Flask · routes / session"]
  F --> A["Facade · 수집 / 분석 통합"]
  A <-->|리뷰 수집| C["Selenium / Demo JSON"]
  A <-->|키워드 분석| G["Gemini"]
  F <-->|사용자 · 분석 결과 · 라이브러리| D[("MySQL")]
```

## 이전 SQL이 참조한 열이 스키마에 없었던 문제

이전 보존본의 SQL은 스키마에 없는 `recommended_info` 열을 참조했습니다. 현재 공개된 [저장·조회 코드](https://github.com/GIRIBUIN/Review-Analyzer/blob/main/review_analyzer/db/db.py)와 [테이블 정의](https://github.com/GIRIBUIN/Review-Analyzer/blob/main/review_analyzer/db/schema.sql)는 모두 이 열을 요구하지 않습니다. 새 DB에서 저장부터 재조회까지 다시 실행하는 검증은 남아 있습니다.

## 수집을 재현하기 어려울 때 쓰는 데모

[데모 모드](https://github.com/GIRIBUIN/Review-Analyzer#readme)에서는 입력 URL을 저장용 식별값으로 쓰고 리뷰는 비식별 하늘보리 샘플에서 읽습니다. 키워드 추출과 요약, 저장은 그대로 실행하므로 Gemini API와 MySQL이 필요합니다. 같은 입력으로 수집 이후의 경로를 점검할 수 있습니다.

외부 사이트의 수집 성공과 내부 분석·저장 경로를 따로 확인할 수 있는 선택입니다. 반면 고정 샘플의 시연으로 실시간 수집의 안정성이나 모든 상품의 요약 품질을 설명할 수는 없습니다. GUI가 있던 로컬 시연과 GUI 없는 Linux 배포의 조건 차이도 남았습니다.

## 다음 작업에 남길 기준

다음 통합 작업에서는 외부 입력을 고정했을 때 재현 가능한 경로와 실제 외부 시스템까지 필요한 경로를 먼저 나누려 합니다. API 모양과 화면이 연결됐는지에 더해, 새 스키마에서 저장·조회·사용자별 삭제가 이어지는지도 확인하는 기준입니다.
