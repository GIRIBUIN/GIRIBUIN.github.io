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

## 수신 성공을 언제 돌려줄 것인가

메모리에만 쌓으면 재시작 때 잃고, 디스크에 계속 쌓으면 호스트 공간을 소진합니다. 이 계획은 범용 수집기를 대체한다는 목표보다, 단일 Linux 호스트와 하나의 목적지에서 수신 확인·전송·회수의 계약을 직접 검증하는 범위로 좁혔습니다. 새 저장 형식을 구현하고 운영해야 하는 비용도 있습니다.

파일 쓰기 직후 응답하면 재시작할 때 데이터를 찾지 못할 수 있습니다. 설계에서는 한 모듈이 로그와 진행 위치의 갱신을 맡고, 전송 모듈은 네트워크 응답을 기다리는 동안 새 입력을 막지 않도록 분리합니다.

저장 상태의 변경을 한 coordinator에 모으면 순서를 추적하기 쉬운 대신 직렬 병목이 생길 수 있습니다. 병렬성을 먼저 늘리기보다, 성공 응답한 이벤트가 복구되는 경로부터 확인하려는 설계입니다. 성능 이득은 아직 측정하지 않았습니다.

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

1. 공간을 예약한 뒤 로그를 쓰고 디스크에 동기화합니다.
2. 새 수신 위치를 임시 파일에 기록하고 동기화합니다. 파일 교체와 디렉터리 동기화를 마친 뒤 수신 성공을 돌려줍니다.
3. 목적지가 성공을 응답하면 전달 완료 위치를 저장합니다. 그 위치까지 전달이 끝난 로그 파일만 지웁니다.

## 응답을 잃으면 중복 전송을 허용하는 이유

목적지가 이미 처리했어도 완료 위치를 기록하기 전에 중단되면 같은 묶음을 다시 보냅니다. 확인되지 않은 이벤트를 건너뛰면 유실될 수 있기 때문입니다. 중복 처리가 문제가 되는 목적지에는 별도 대책이 필요합니다.

## 구현 후 검증할 실패 조건

각 동기화 전후로 프로세스를 종료하고 디스크 공간 부족을 재현할 계획입니다. 송신 측에서 받은 확인 기록과 목적지의 독립된 수신 기록을 대조해 유실과 중복을 따로 셉니다. [현재 코드](https://github.com/GIRIBUIN/spool/blob/main/cmd/spool/main.go)에는 저장·복구·전송 경로가 아직 없습니다.

## 구현 전에 정한 판단 기준

새 기능보다 먼저, 어느 시점부터 데이터 보존을 약속하고 무엇을 확인해야 파일을 지울 수 있는지 정의합니다. 목적지의 중복 처리 비용과 입력 거절의 비용을 숨기지 않고, 같은 내구성 조건에서 전후를 비교할 계획입니다. 현재 남긴 것은 이 설계와 검증 기준이며, 운영·복구 경험을 얻었다고 주장하지 않습니다.
