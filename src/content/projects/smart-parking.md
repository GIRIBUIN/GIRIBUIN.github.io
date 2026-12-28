---
slug: "smart-parking"
title: "Smart Parking"
ownership: {"type":"team","teamSize":3}
category: "Embedded / IoT"
cardTech: ["Raspberry Pi","C","MQTT"]
featured: false
status: completed
origin: null
validation: prototype
notes: {"en":"en/smart-parking-story"}
tags: ["Embedded","MQTT","Device diagnostics"]
section: "tools"
order: 40
trace: {"input":"센서·게이트 노드 상태","decision":"MQTT 수집 + heartbeat 진단","output":"중앙 주차 모형 대시보드"}
technologies: ["Raspberry Pi","C","Python","MQTT","Flask","SQLite"]
oneLine: "Raspberry Pi 세 대로 주차 감지와 게이트 제어를 연결한 주차장 모형"
summary: "중앙 노드에서 MQTT 메시지를 수집하고 주차 상태와 장치의 마지막 응답 시각을 따로 추적했습니다."
problem: "주차 상태가 바뀌지 않으면 센서가 정상이어도 이벤트가 없습니다. 이벤트만으로는 장치의 통신이 끊겼는지 알기 어렵습니다."
decision: "주차·게이트 이벤트와 별도로 주기적인 상태 신호를 받아 마지막 수신 시각을 비교합니다."
result: "실제 센서와 모터를 연결해 세 장치와 대시보드를 수업에서 시연했습니다. 중앙 노드가 멈추면 메시지 수집과 화면 갱신이 함께 중단됩니다."
links: {"demo":null,"source":"https://github.com/GIRIBUIN/RPI-Parking-service-driver","release":null,"video":"https://youtu.be/YD9IXrkSWf0","caseStudy":null}
logo: "/images/projects/smart-parking/icon.png"
thumbnail: "/images/projects/smart-parking/thumbnail.png"
hidden: false
translations: {"en":{"title":"Smart Parking","oneLine":"A three-board Raspberry Pi parking model that links occupancy sensors and gate control.","summary":"I collected MQTT messages on the central node and tracked occupancy separately from the last signal received from each device.","problem":"A healthy sensor may send no parking events when occupancy stays the same. Silence alone cannot tell us whether the connection is down.","decision":"The central node checks the last heartbeat from each device independently of parking and gate events.","result":"We demonstrated all three boards, physical sensors, a motor and the dashboard in class. If the central node stops, both collection and dashboard updates stop with it.","trace":{"input":"Sensor + gate node state","decision":"MQTT collection + heartbeat checks","output":"Central parking-model dashboard"}}}
role: {"ko":"3인 팀에서 중앙 노드의 무선 네트워크, MQTT 브로커와 구독 프로그램, SQLite 저장, Flask 대시보드와 커널 상태 연동을 맡았습니다.","en":"On a team of three, I handled the central wireless network, MQTT broker and subscriber, SQLite storage, Flask dashboard and kernel status interface."}
---

## 주차 상태와 장치 상태는 다른 정보

세 대의 Raspberry Pi가 감지·게이트 제어·중앙 서비스를 나눠 맡은 수업 프로젝트입니다. 제 담당은 개별 센서 드라이버보다 장치 사이의 메시지, 저장, 화면과 진단을 연결하는 일이었습니다. 주차 변화가 없다는 이유만으로 장치가 멈췄다고 판단하지 않도록, 업무 이벤트와 통신 상태를 나눠 봐야 했습니다.

## 감지와 제어는 각 장치에서, 이력은 중앙에서

팀원이 맡은 첫 번째 장치는 주차 상태를 발행합니다. 두 번째 장치는 만차 여부를 구독해 게이트를 제어하고 입출차 이벤트를 보냅니다. 중앙 노드는 MQTT 주제별로 메시지를 받아 SQLite에 저장하고 Flask로 화면에 제공합니다.

```mermaid
flowchart TB
  accTitle: Smart Parking 장치 및 중앙 서비스 구성
  accDescr: RPi1의 주차 상태와 RPi2의 게이트 이벤트를 RPi3 Mosquitto broker로 전송합니다. RPi2는 만차 상태도 구독하며 중앙 subscriber가 SQLite에 기록하고 Flask 대시보드에 제공합니다.
  subgraph devices["감지 · 제어 장치"]
    P1["RPi1 · 주차 감지 / LED"]
    P2["RPi2 · 게이트 / 부저"]
  end
  P1 -->|주차 상태 · heartbeat| B
  P2 <-->|게이트 이벤트 · heartbeat / 만차 상태| B
  subgraph central["RPi3 · 중앙 서비스"]
    B["Mosquitto · MQTT broker"] --> S["MQTT subscriber"]
    S --> D[("SQLite · 상태 / 이벤트")]
    D --> W["Flask · 대시보드 / API"]
  end
```

MQTT 주제를 기준으로 같은 주차 상태를 게이트와 중앙 서비스가 각각 구독합니다. 게이트 제어에 필요한 상태가 대시보드의 DB 조회를 거칠 필요는 없었습니다. 대신 브로커·저장·화면을 중앙 노드에 함께 둔 구성이라 그 노드의 장애는 수집과 조회에 함께 영향을 줍니다. 처리량이나 가용성을 검증해 선택한 분산 구조로 설명하지 않습니다.

## 신호가 끊겼을 때 알 수 있는 것

[중앙 수신 프로그램](https://github.com/GIRIBUIN/RPI-Parking-service-driver/blob/main/rpi3/mqtt_handler.py)은 장치의 마지막 heartbeat를 받은 뒤 기본 제한 시간인 5초가 지나면 오프라인으로 표시합니다. 상태를 `/dev`로 커널 모듈에 전달하고 `/proc`에서 확인할 수 있도록 연결했습니다.

이 표시는 최근 신호가 도착하지 않았다는 뜻입니다. 장치 고장과 네트워크 지연을 구별하거나 장치를 자동 복구하는 기능은 없습니다.

5초 제한은 이 구현의 기본값입니다. 모든 네트워크에 맞는 장애 판정 기준을 측정해 얻은 값은 아닙니다. 짧게 잡으면 지연을 장애로 표시할 수 있고, 길게 잡으면 연결 중단을 늦게 알게 됩니다.

## 다음 작업에 남길 기준

진단 화면에는 관찰한 사실과 추정한 원인을 구분해 적는 것이 이 경험에서 가져갈 기준입니다. heartbeat가 없다는 관찰과 센서가 고장 났다는 결론은 다릅니다. 다음에는 timeout의 근거와 중앙 노드가 중단됐을 때의 상태 표시까지 함께 검증해야 합니다.
