---
slug: "kuroom"
title: "KUROOM"
ownership: {"type":"personal","teamSize":null}
category: "Web"
cardTech: ["TypeScript","Python","Vite"]
featured: false
status: completed
origin: "independent"
validation: tested
notes: {"en":"en/kuroom-current"}
tags: ["Web","Static data","Time intervals"]
section: "work"
order: 50
trace: {"input":"학교 건물·강의실 시간표","decision":"정적 JSON 조회 + 시간 경계 검증","output":"건물·강의실별 주간 일정"}
technologies: ["TypeScript","Python","Vite","Vitest"]
oneLine: "건국대학교 강의실의 주간 시간표와 수업이 없는 시간대를 찾는 웹 앱"
summary: "시간표를 학기별 JSON으로 만들고 Python과 TypeScript에 같은 검색 조건을 넣어 시간 계산과 정렬을 비교했습니다."
problem: "수업이 끝나는 시각부터 다음 수업까지 얼마나 비는지 알려면 요일과 주간 경계를 함께 계산해야 합니다."
decision: "시간표는 미리 정제해 배포 파일에 담고, 검색 시각과 수업 구간은 브라우저에서 서울 시간 기준으로 비교합니다."
result: "2026_B01012 데이터에는 강의실 404개와 수업 일정 3,087건이 있습니다. 시간표상 빈 시간에도 대관이나 실제 사용 여부는 현장에서 확인해야 합니다."
links: {"demo":null,"source":"https://github.com/GIRIBUIN/kuroom","release":null,"video":"https://youtu.be/iZvaG1DglfI?si=hF7h1nOkf_jBIxXl","caseStudy":null}
logo: "/images/projects/kuroom/icon.png"
thumbnail: "/images/projects/kuroom/thumbnail.png"
hidden: false
translations: {"en":{"oneLine":"A web app for checking weekly classroom schedules and gaps between classes at Konkuk University.","summary":"I converted timetables to semester JSON files and compared time calculations and result ordering across Python and TypeScript.","problem":"Calculating the gap until the next class requires handling the end of the day and the end of the week.","decision":"I prepared the timetable ahead of time and let the browser compare class intervals in Seoul local time.","result":"The 2026_B01012 dataset contains 404 rooms and 3,087 scheduled entries. A gap in the timetable does not establish actual occupancy, reservations or access.","trace":{"input":"Campus building + room schedules","decision":"Static JSON + verified time boundaries","output":"Weekly building + room timetables"}}}
role: {"ko":"개인 프로젝트로 건물·강의실 표기 정규화, 시간대 검색과 주간 시간표 화면을 맡았습니다.","en":"I normalized building and room names, built the time-based search and developed the weekly timetable view."}
---

## 학교 서버에 다시 요청하지 않는 검색

학교 시간표에서 같은 강의실을 가리키는 건물명과 호수를 정리해 강의실 목록과 수업 일정을 분리했습니다. 브라우저는 정적 파일을 읽어 검색하므로 시간대를 바꿔도 학교 서버에 요청하지 않습니다. 시간표가 바뀌면 데이터를 다시 생성해야 합니다.

```mermaid
flowchart TB
  accTitle: KUROOM 데이터 준비와 브라우저 조회 구조
  accDescr: Python으로 학교 시간표를 수집하고 건물과 강의실을 정규화해 학기별 JSON을 만듭니다. TypeScript 웹은 이 정적 데이터를 읽어 강의실을 검색하고 주간 시간표를 표시합니다.
  subgraph preparation["데이터 준비 · Python"]
    S["학교 수업 시간표"] --> P["수집 · 건물 / 강의실 정규화"]
    P --> J["학기별 JSON · rooms / schedules"]
  end
  subgraph browser["브라우저 · TypeScript / Vite"]
    Q["강의실 검색 · 시간 구간 계산"] --> U["주간 시간표 UI"]
  end
  J -->|정적 데이터 로드| Q
```

## 일요일 밤에 다음 수업을 찾는 방법

수업 시작 시각은 수업 중으로, 종료 시각은 해당 수업이 끝난 것으로 계산합니다. 이번 주의 마지막 수업이 끝나면 다음 주 첫 수업까지 이어서 비교합니다. 종일 수업이 없는 방과 일주일 내내 일정이 없는 방도 구분합니다.

[시간 경계 테스트](https://github.com/GIRIBUIN/kuroom/blob/main/tests/test_availability.py)에는 주말 수업과 다음 주 같은 요일, 최소 공실 시간 조건이 들어 있습니다. 웹에서는 Python 기준 구현과 같은 질의에 대해 강의실 상태와 결과 순서가 일치하는지 비교합니다.
