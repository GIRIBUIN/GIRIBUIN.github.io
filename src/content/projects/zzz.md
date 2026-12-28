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
oneLine: "침실 센서와 웨어러블 기록으로 수면 위험도와 점수를 보여주는 서비스"
summary: "DB와 API를 설계하고 AWS 연동을 맡았습니다. 저장 순서와 관계없이 가장 최근 수면 점수를 표시하도록 수정했습니다."
problem: "웨어러블이 과거 기록을 나중에 보내면 가장 큰 저장 ID가 가장 최근 수면을 가리키지 않았습니다."
decision: "EC2에는 로그인과 화면을 유지하고 IoT Core와 Lambda로 센서 값을 받아 RDS에 저장했습니다. Express와 Lambda의 조회 기준은 수면 날짜순으로 통일했습니다."
result: "실제 센서 값이 AWS를 거쳐 대시보드에 표시되는 과정을 시연했습니다. 과거 기록이 뒤늦게 도착해도 최근 수면 점수가 유지되도록 조회를 수정했습니다."
visual: {"url":"/images/projects/zzz/reference.png","alt":"ZZZ 초기 On-Premise 단계 대시보드 참고 화면","caption":"기존 포트폴리오 참고 화면 / On-Premise 단계"}
links: {"demo":null,"source":"https://github.com/GIRIBUIN/zzz","release":null,"video":"https://youtu.be/eqvWtHHWINI","caseStudy":null}
logo: "/images/projects/zzz/icon.png"
thumbnail: "/images/projects/zzz/thumbnail.png"
hidden: false
translations: {"en":{"oneLine":"A dashboard that estimates sleep risk before bed and scores sleep in the morning using sensor and wearable data.","summary":"I designed the database and APIs, integrated AWS services and fixed a query that let late uploads replace the latest sleep score.","problem":"A wearable can upload an older night last, giving it the highest record ID.","decision":"I kept sign-in and the dashboard on EC2, routed sensor readings through IoT Core and Lambda to RDS, and ordered results by sleep date in both Express and Lambda.","result":"Our AWS demo showed live sensor readings. I fixed both queries to keep the latest score visible after late uploads.","visual":{"alt":"ZZZ dashboard from the early on-premise phase","caption":"Earlier on-premise reference screen"},"trace":{"input":"Room sensors + wearable data","decision":"Separate collection from storage","output":"Rule-based sleep risk + scores"}}}
role: {"ko":"2026년 3~6월, 4인 팀에서 시스템과 DB를 설계하고 Express API와 대시보드를 개발했습니다. 팀원의 수집·점수 계산 모듈을 AWS 환경에 연결했습니다.","en":"In a team of four (Mar–Jun 2026), I designed the system and DB, built the Express APIs and dashboard, and integrated my teammates’ collectors and scoring modules on AWS."}
---

## 옮겨도 유지할 책임 경계

환경 센서와 웨어러블 기록을 수집해 수면 점수와 화면으로 연결하는 4인 팀 프로젝트였습니다. 로컬 구성에서는 수집·저장·계산·서비스를 모듈로 나눴습니다. 서버를 여러 개 운영하는 마이크로서비스가 아니라, 한 프로젝트 안에서 팀원이 맡은 코드를 연결하고 이후 실행 위치를 바꾸기 위한 경계였습니다.

## 기존 로그인과 화면을 유지한 AWS 이전

로컬에서 수집·저장·계산·화면을 나눠 둔 덕분에 센서 전송 방식이 바뀌어도 웹 서버가 MQTT 메시지를 직접 처리할 필요가 없었습니다. SQLite에서 RDS MySQL로 옮기고, 기기별 측정값과 Google Health 계정의 수면 기록을 사용자 ID로 연결했습니다.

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

취침 전에는 침실 환경과 활동량으로 위험도를 추정합니다. 기상 후에는 규칙으로 수면 점수를 계산하고, 팀원이 만든 설명 모듈이 생성형 AI로 그 결과를 풀이합니다.

이전할 때 로그인과 화면은 EC2의 Express에 남기고 센서 수신과 조회 일부를 Lambda로 연결했습니다. 기존 웹 경로를 유지할 수 있었지만, Express와 Lambda에 나뉜 조회 규칙을 함께 관리해야 했습니다. 아래 날짜 정렬 수정도 두 경로 모두에 반영했습니다. AWS를 썼다는 사실과 수집·저장·조회가 같은 기준으로 연결됐는지는 별도로 확인할 문제였습니다.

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

이 경험을 다음 설계의 기준으로 정리하면, 저장한 순서와 사용자가 말하는 시간의 의미를 먼저 구분하는 것입니다. 늦게 도착한 데이터, 같은 날짜의 여러 결과, 계산이 끝나지 않은 결과를 예시로 놓고 조회 규칙을 정할 수 있습니다.

구조를 나눌 때도 폴더 이름보다 어느 모듈이 어떤 값을 만들고, 누가 그 의미를 지켜야 하는지를 설명하려고 합니다. 현재 두 테이블의 최신 행을 각각 읽는 한계는 남아 있어, 서로 다른 날짜의 점수와 분석을 어떻게 표시할지가 후속 판단입니다.
