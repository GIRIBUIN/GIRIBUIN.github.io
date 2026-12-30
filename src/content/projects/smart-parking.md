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

## 주차 상태가 그대로일 때 장치는 정상일까

주차된 차가 그대로라면 센서가 정상이어도 주차 상태는 달라지지 않습니다. 통신이 끊긴 경우에도 대시보드에는 마지막으로 받은 상태가 남을 수 있습니다. 화면에 같은 값이 보이는 두 상황을 구분할 단서가 필요했습니다.

세 명이 Raspberry Pi를 한 대씩 맡았습니다. 두 팀원은 각각 주차 감지와 게이트를 담당했고, 저는 중앙 장치에 무선 네트워크와 MQTT 브로커를 구성하고 수신 프로그램, SQLite, Flask 대시보드를 연결했습니다.

## 게이트와 대시보드가 같은 상태를 읽는 방법

중앙 장치에서 주기적으로 상태를 조회하다가 MQTT 주제를 구독하는 방식으로 전환했습니다. 감지 장치가 만차 여부를 발행하면 게이트는 그 값을 받아 제어에 쓰고, 중앙 장치는 주차 상태와 입출차 이벤트를 기록합니다. 게이트가 화면용 DB를 조회할 필요 없이 같은 정보를 받을 수 있습니다.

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

## 마지막 신호가 말해 주는 것

[중앙 수신 프로그램](https://github.com/GIRIBUIN/RPI-Parking-service-driver/blob/main/rpi3/mqtt_handler.py)은 주차 변화와 별도로 각 장치의 상태 신호(heartbeat)를 받습니다. 장치가 직접 오프라인을 알리거나 마지막 신호를 받은 뒤 기본 제한 시간인 5초가 지나면 오프라인으로 표시합니다. 이 상태를 `/dev`로 커널 모듈에 전달하고 `/proc`에서도 확인할 수 있게 했습니다.

수업에서는 실제 센서와 모터를 연결해 세 장치와 화면이 함께 동작하는 과정을 시연했습니다. 신호가 늦어진 이유가 장치 고장인지 네트워크 지연인지는 수신 시각만으로 알 수 없습니다. 브로커와 진단 화면을 중앙 장치에 함께 두어 이 장치가 멈추면 상태를 확인할 경로도 사라집니다.

## 다음 작업에 남길 기준

5초는 구현에 둔 기본값입니다. 짧게 잡으면 늦게 도착한 신호를 장애로 해석할 수 있고 길게 잡으면 연결 중단을 늦게 알게 됩니다. 다시 검증한다면 신호 지연과 실제 연결 중단을 따로 재현하고, 중앙 장치가 멈췄을 때도 사용자가 마지막 갱신 시각을 알 수 있는지 확인하려 합니다.
