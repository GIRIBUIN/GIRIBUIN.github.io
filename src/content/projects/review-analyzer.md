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

## 라이브러리에서 지우는 것은 사용자와 분석의 연결

Flask는 로그인 세션에서 사용자를 확인합니다. 분석 내용은 `ANALYSES`에 두고 저장할 때 `LIBRARY`에 두 ID를 추가합니다. 같은 사용자가 같은 결과를 중복 저장할 수 없으며 삭제할 때는 해당 사용자의 연결만 지웁니다. [로그인 시연](https://youtu.be/Dqj01tUyWdQ)에서 세션을 시작하는 흐름을 볼 수 있습니다.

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
