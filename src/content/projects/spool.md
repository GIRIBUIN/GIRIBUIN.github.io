---
slug: spool
title: Spool
status: active
validation: null
origin: null
featured: false
category: Systems
order: 90
technologies: [Go]
notes: {"en":"en/spool"}
oneLine: "전송 실패에 대비해 이벤트를 디스크에 보관하는 Go 도구 · CLI 골격 구현 중"
summary: "저장 공간이 찼을 때와 전송 도중 재시작할 때의 동작을 설계했습니다. 저장·복구·전송은 아직 구현 전입니다."
problem: "목적지가 멈춰도 수신을 확인한 이벤트는 보존해야 합니다. 디스크에 무한정 쌓을 수도 없습니다."
decision: "로컬에 안전하게 저장한 위치와 목적지가 처리를 확인한 위치를 따로 기록합니다. 공간을 확보할 수 없으면 새 입력을 거절할 계획입니다."
role: {"ko":"단일 Linux 호스트와 HTTP 목적지 하나를 대상으로 수신 확인, 재전송, 로그 삭제 조건과 장애 실험을 설계했습니다.","en":"I specified acknowledgement, retry and log deletion rules and planned failure tests for one Linux host and one HTTP destination."}
links:
  source: https://github.com/GIRIBUIN/spool
translations: {"en":{"oneLine":"A disk-backed event buffer in Go, currently at the CLI scaffold stage.","summary":"I designed how the buffer should handle full storage and restarts during delivery. Storage, recovery and forwarding are still planned.","problem":"The buffer needs to keep acknowledged events while the destination is down, even with a fixed disk budget.","decision":"The design tracks durable local writes and confirmed delivery separately. It would reject new input when it cannot reserve space."}}
---

## 목적지가 멈추고 디스크까지 찼다면

이벤트를 보낸 쪽에서 이미 성공 응답을 받았다면, 공간이 부족해졌을 때 가장 오래된 미전송 기록을 지워도 될까요? Spool에서는 성공을 돌려준 기록을 보존하는 쪽으로 정했습니다. 새 기록을 넣을 공간을 예약하지 못하면 입력을 거절하고 송신 측이 다시 시도해야 합니다.

단일 Linux 호스트에서 하나의 HTTP 목적지로 보내는 경우로 범위를 좁혔습니다. [현재 코드](https://github.com/GIRIBUIN/spool/blob/main/cmd/spool/main.go)는 Go CLI 골격까지입니다. 아래는 저장과 복구를 구현하기 전에 정한 규칙입니다.

## 수신을 확인하는 시점과 파일을 지우는 시점

로그와 진행 위치는 하나의 저장 모듈에서 순서대로 바꿀 계획입니다. 네트워크 응답을 기다리는 전송 작업은 분리합니다. 이렇게 하면 저장 순서를 추적하기 쉽지만, 저장 모듈에 작업이 쌓이면 전체 처리 속도를 제한할 수 있습니다.

```mermaid
flowchart TB
  accTitle: Spool의 계획된 수신·저장·전송 구조
  accDescr: 입장 제어와 저장 예산 예약을 거친 이벤트를 단일 coordinator가 로그와 manifest에 반영합니다. 제한된 batch를 단일 sender가 목적지로 보내고 완료 위치를 coordinator에 돌려줍니다.
  P["Producer"] --> A["입장 제어 · 용량 예약"]
  A --> C["Storage coordinator"]
  C --> L["Segment log + manifest"]
  C --> B["제한된 batch buffer"]
  B --> S["단일 sender"]
  S --> T["HTTP 목적지"]
  S -->|완료 통지| C
```

1. 공간을 예약하고 로그를 기록한 뒤 디스크에 동기화합니다.
2. 수신 위치를 임시 파일에 쓰고 동기화합니다. 파일 교체와 디렉터리 동기화까지 마쳐야 송신 측에 성공을 돌려줍니다.
3. 목적지의 성공 응답을 받으면 전달 완료 위치를 별도로 저장합니다. 더 이상 쓰지 않는 로그 파일 중 마지막 이벤트까지 전달이 확인된 파일만 지웁니다.

## 목적지는 받았는데 전송 기록을 남기지 못했다면

목적지가 처리한 직후에 프로세스가 멈추면 로컬에는 완료 기록이 없을 수 있습니다. 이때 건너뛰면 실제로 전달되지 않은 이벤트를 잃을 수 있어 다시 보내기로 했습니다. 중복 처리가 위험한 작업이라면 목적지에서도 같은 이벤트를 구분할 수 있어야 합니다.

## 구현 전에 정한 판단 기준

먼저 동기화 단계 전후에 프로세스를 강제로 종료하고, 송신 측에 따로 남긴 성공 기록과 재시작 후 복구한 내용을 대조할 계획입니다. 그다음 목적지를 멈춰 저장 한도까지 채우고, 다시 연결했을 때 목적지의 독립된 수신 기록으로 누락과 중복을 따로 확인하려 합니다. 이 두 조건에서의 복구와 처리량은 아직 측정하지 않았습니다.
