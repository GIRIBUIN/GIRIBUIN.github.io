---
slug: "zzz"
title: "ZZZ"
ownership: {"type":"team","teamSize":4}
category: "Web / IoT"
cardTech: ["Node.js","MySQL","MQTT","AWS"]
featured: true
status: completed
origin: null
validation: prototype
notes: {"en":"en/zzz-story"}
tags: ["Web","IoT","AWS"]
section: "work"
order: 10
trace: {"input":"환경 센서 + 웨어러블 데이터","decision":"수집과 저장의 책임 분리","output":"규칙 기반 수면 위험도 + 점수"}
technologies: ["Node.js","Express","MySQL","MQTT","AWS"]
oneLine: "침실 환경과 웨어러블 기록으로 수면 전 위험도와 기상 후 수면 점수를 보여주는 서비스"
summary: "프로젝트를 제안하고 시스템 구조와 DB 설계를 맡았습니다. 기기별 측정값과 수면 기록을 사용자 ID로 연결했습니다."
problem: "취침 전 환경과 다음 날 확인한 수면 기록을 같은 사용자에게 연결해야 했습니다. 과거 기록이 늦게 도착하면 화면에 표시되는 최신 점수도 바뀌었습니다."
decision: "센서 값은 Lambda를 거쳐 RDS에 저장하고 대시보드는 EC2에 유지했습니다. 최신 점수는 저장 순서보다 수면 날짜를 먼저 비교해 선택했습니다."
result: "실제 센서 값이 AWS를 거쳐 대시보드에 표시되는 과정을 시연했습니다. 이후 합성 데이터로 과거 기록이 늦게 들어와도 최근 점수가 유지되는지 확인했습니다."
visual: {"url":"/images/projects/zzz/reference.png","alt":"ZZZ 초기 On-Premise 단계 대시보드 참고 화면","caption":"기존 포트폴리오 참고 화면 / On-Premise 단계"}
links: {"demo":null,"source":"https://github.com/GIRIBUIN/zzz","release":null,"video":"https://youtu.be/eqvWtHHWINI","caseStudy":null}
logo: "/images/projects/zzz/icon.png"
thumbnail: "/images/projects/zzz/thumbnail.png"
hidden: false
translations: {"en":{"oneLine":"A dashboard that uses bedroom sensors and wearable data to estimate risk before bed and score sleep in the morning.","summary":"I proposed the project and took responsibility for the system architecture and database schema. We linked device readings and sleep records by user ID.","problem":"We needed to match bedtime conditions to the same person’s sleep records the next morning. An older night uploaded late could displace the latest score.","decision":"Lambda wrote sensor readings to RDS while the dashboard stayed on EC2. We selected the latest score by sleep date before considering insertion order.","result":"We demonstrated live sensor readings on the dashboard via AWS. A later check with synthetic data confirmed that a late upload no longer displaced the latest score.","visual":{"alt":"ZZZ dashboard from the early on-premise phase","caption":"Earlier on-premise reference screen"},"trace":{"input":"Room sensors + wearable data","decision":"Separate collection from storage","output":"Rule-based sleep risk + scores"}}}
role: {"ko":"2026년 3~6월, 4인 팀에서 주제를 제안하고 시스템 구조와 DB 설계, Express API와 대시보드를 맡았습니다. Lambda 이전에는 일부 참여했습니다.","en":"I proposed the project and was responsible for the architecture, database schema, Express APIs and dashboard in a team of four (Mar–Jun 2026). I helped with part of the Lambda migration."}
---

## 잠들기 전에 알 수 있는 것은 무엇일까

제가 접한 수면 서비스는 대부분 아침에 지난밤의 기록을 보여줬습니다. 잠들기 전 침실의 온도나 습도가 달라지면 그날 밤 수면에는 어떤 영향이 있을지 궁금했습니다. 그래서 센서로 측정한 환경을 취침 전에 확인하고, 다음 날 웨어러블의 수면 기록도 함께 볼 수 있는 서비스를 제안했습니다.

팀원이 맡은 분석 모듈은 정해진 규칙에 따라 취침 전 환경과 활동량으로 위험도를, 기상 후 수면 기록으로 점수를 계산합니다. 언어 모델은 이미 계산한 위험도와 측정값을 받아 취침 전 조언을 작성합니다.

## 사용자 구분과 DB 이전을 두 단계로 나눈 이유

수업에서는 로컬에서 동작하는 시스템을 만든 뒤 AWS로 옮겨야 했습니다. 저는 네 명의 역할 분담과 클라우드 이전을 함께 고려해 한 프로젝트 안에서 수집·저장·처리·웹 서비스를 모듈로 나눴습니다. 설계를 구체화하는 데 AI를 활용했고, 제가 맡은 구현 코드도 대부분 AI로 작성했습니다.

처음에는 한 사람의 데이터만 SQLite에 저장했습니다. 여러 사람의 기록을 다루려면 센서가 어느 사용자의 기기인지, 어떤 Google Health 계정과 연결되는지부터 구분해야 했습니다. 먼저 SQLite에서 [사용자와 기기의 관계](https://github.com/GIRIBUIN/zzz/commit/8220eba7726dc27a3053763343f51dab777c1f42)를 정리하고 사용자별로 조회하도록 바꾼 뒤 RDS로 옮겼습니다.

이전 계획에서는 PostgreSQL의 고급 JSON 조회 기능을 쓸 일이 적어 기존 스키마와 쿼리의 변경 범위를 줄이는 데 우선순위를 뒀습니다. MySQL과 MariaDB로 후보를 좁혔고 실제로는 MySQL을 사용했습니다.

[DB 연결 코드](https://github.com/GIRIBUIN/zzz/commit/d8b2076ad485fe2fb9935ded582862acdc037e45)는 서비스가 쓰던 `get`, `all`, `run` 호출 방식을 유지했습니다. 예를 들어 MySQL의 `insertId`를 기존 코드가 읽는 `lastID`로 전달했습니다. 다만 SQL 문법 차이는 남아 [두 하위 쿼리에 이름을 추가](https://github.com/GIRIBUIN/zzz/commit/f8f834978c7bbdd89ad32d39094b57ad611609d2)해야 했습니다.

## AWS에서 결과 조회부터 옮긴 이유

센서 데이터 저장은 메시지가 도착할 때마다 실행하면 되므로 Lambda에 맡겼습니다. 웹 API는 읽기 전용인 결과 조회부터 옮겼습니다. 기존 데이터를 바꾸지 않고 API Gateway와 Lambda를 거쳐 RDS의 기록이 대시보드에 표시되는지 확인할 수 있었기 때문입니다.

```mermaid
flowchart TB
  accTitle: ZZZ AWS 시스템 아키텍처
  accDescr: Raspberry Pi 센서는 IoT Core와 센서 저장 Lambda를 통해 RDS에 저장됩니다. Google Health 데이터는 별도 수집 경로로 같은 DB에 저장하고 API Gateway와 Lambda API를 통해 EC2 Express 대시보드에 제공합니다.
  subgraph sensor["환경 데이터"]
    R["Raspberry Pi · DHT11 / MQ-5"] -->|MQTT| I["AWS IoT Core"]
    I --> L["Lambda · 센서 저장"]
  end
  subgraph health["웨어러블 데이터"]
    H["Google Health API"] --> C["OAuth · 데이터 수집"]
  end
  L --> D[("Amazon RDS · MySQL")]
  C --> D
  D -->|조회 결과| A["API Gateway · Lambda API"]
  A -->|API 응답| W["EC2 · Express 대시보드"]
```

EC2에서 대시보드를 제공하는 Express에는 로그인과 결과 조회 코드도 남겼습니다. API Gateway에 연결할 수 없을 때 기존 코드로 요청을 처리할 수 있었지만, 조회 기준이 바뀌면 Express와 Lambda를 함께 고쳐야 했습니다.

## 늦게 저장한 과거 기록이 최신 점수를 밀어낸 이유

5월 2일 기록 뒤에 5월 1일 기록을 저장하면 기존 쿼리는 더 큰 ID를 가진 1일을 골랐습니다. 사용자가 보고 싶은 것은 가장 최근에 잔 날의 점수였습니다.

AWS 브랜치의 [Express와 Lambda 조회 코드](https://github.com/GIRIBUIN/zzz/commit/23f5dbf0ddf21adf3e9155e6d194ee5e65f87eb4)에서 사용자별 점수와 사후 분석을 각각 아래 순서로 정렬했습니다. 수면 날짜가 같을 때만 생성 시각과 ID를 비교합니다.

```sql
ORDER BY sleep_date DESC, created_at DESC, id DESC
LIMIT 1
```

2026년 12월, AI 도구가 로컬 인메모리 DB에 합성 기록을 역순으로 넣어 AWS 브랜치의 수정 전후를 비교했습니다. 수정 전에는 점수와 분석 모두 1일을, 수정 후에는 2일을 반환했습니다. 두 테이블에서 각각 최신 행을 고르므로 한쪽의 계산이 늦으면 두 결과의 날짜가 다를 수 있습니다.

수업 시연은 센서 수집부터 외부에서 대시보드에 접속하는 과정까지 다뤘습니다. 장기 운영과 수면 개선 효과는 평가하지 않았습니다.

## 다음 작업에 남길 기준

다음에는 ‘최신’이라는 요구를 받으면 늦게 도착한 기록과 아직 분석이 끝나지 않은 기록부터 예로 들어 보려 합니다. 오늘 점수와 어제 분석을 한 화면에 함께 표시해도 될지까지 정해야 조회 기준이 분명해집니다.

직접 모델을 설계해 보지 못한 점도 아쉽습니다. 처음 궁금했던 환경과 수면의 관계는 여전히 남은 질문입니다. 규칙으로 위험도를 계산했지만, 그 값이 실제 수면 기록과 얼마나 일치하는지는 확인하지 못했습니다. 다시 진행한다면 같은 사용자의 취침 전 추정치와 다음 날 기록을 비교해 어떤 조건에서 예상과 결과가 달라지는지 살펴보고 싶습니다.
