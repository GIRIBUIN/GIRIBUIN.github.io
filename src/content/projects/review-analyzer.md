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

## 두 사람이 같은 요약을 저장하고 한 명이 지운다면

상품 리뷰에서 관심 있는 키워드의 장단점을 찾아보는 3인 팀 프로젝트입니다. 팀원이 만든 리뷰 수집기와 Gemini 분석 모듈을 Flask 화면에 연결하고, 로그인부터 개인 라이브러리까지 맡았습니다.

같은 요약을 두 사람이 저장했다면 한 사람이 삭제해도 다른 사람은 계속 읽을 수 있어야 합니다. 그래서 분석 결과는 MySQL의 `ANALYSES`에 두고, `LIBRARY`에는 사용자와 분석의 관계를 기록했습니다.

[로그인](https://youtu.be/Dqj01tUyWdQ)한 사용자의 ID는 세션에서 가져옵니다. 이 ID와 분석 ID를 복합 기본 키로 묶어 중복 저장을 막고, 삭제할 때는 해당 조합만 지웁니다. 이 키가 막는 중복은 한 사용자의 라이브러리 안에서만 적용됩니다. 같은 상품을 다시 분석할 때 Gemini 호출을 줄이는 캐시 기능은 없습니다.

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

## 시연 환경을 바꾸자 수집부터 막혔습니다

수업에서는 Windows에서 Chrome을 열어 실제 리뷰를 수집하고 요약했습니다. NHN Cloud의 Ubuntu 환경에 수집기를 합치자 Chrome 실행에 문제가 생기고 작업 프로세스가 종료됐습니다. Docker의 Chrome 설치 방식과 화면 없이 실행하는 옵션, 서버 사양을 점검했지만 원인을 확정하거나 배포를 안정화하지 못했습니다.

[데모 모드](https://github.com/GIRIBUIN/Review-Analyzer#readme)는 수집 단계만 비식별 하늘보리 리뷰로 대체합니다. 입력 URL은 저장용 식별값으로 쓰고 키워드 추출과 요약, 저장은 그대로 실행합니다. 같은 리뷰로 후속 단계를 확인할 수 있지만 Gemini API와 MySQL은 여전히 필요합니다. 테스트 중 자주 발생한 API 토큰 부족도 고정 샘플만으로 해결되지 않습니다.

## 화면에서 보인 결과를 다시 읽을 수 있는가

이전 SQL에는 테이블에 없는 `recommended_info` 열이 있었습니다. 현재 [저장·조회 코드](https://github.com/GIRIBUIN/Review-Analyzer/blob/main/review_analyzer/db/db.py)와 [테이블 정의](https://github.com/GIRIBUIN/Review-Analyzer/blob/main/review_analyzer/db/schema.sql)에서는 이 열을 요구하지 않습니다. 새 DB에 결과를 저장하고 다시 조회하는 전 과정은 재검증이 남아 있습니다.

## 다음 작업에 남길 기준

다시 통합한다면 배포 환경에서 실제 상품 하나를 수집하는 실험부터 할 계획입니다. 라이브러리는 고정된 분석 하나를 두 계정에 저장하고 한쪽에서 삭제한 뒤 다른 계정으로 다시 읽어 보려 합니다. 이렇게 나누면 수집기가 멈춘 날에도 제가 맡은 저장 규칙을 확인할 수 있습니다.
