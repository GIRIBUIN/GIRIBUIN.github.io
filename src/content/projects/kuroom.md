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

## 빈 시간을 찾다가 주간 시간표를 보여주게 된 이유

학교에서 강의실별 시간표를 매번 직접 확인해야 했습니다. 처음에는 특정 시각부터 원하는 시간만큼 수업이 없는 강의실을 찾는 기능을 실험했습니다.

시간표에 수업이 없어도 대관 중이거나 누군가 사용하고 있을 수 있습니다. 그래서 건물과 강의실을 고르면 한 주 동안 어떤 수업이 언제 있는지 직접 볼 수 있는 주간 시간표를 중심에 뒀습니다. 빈 시간은 등록된 수업 사이의 간격으로만 계산합니다.

## 자주 바꾸는 검색 조건과 학기별로 준비하는 데이터

Python으로 학교 시간표의 건물명과 호수 표기를 통일하고 강의실 목록과 일정을 분리했습니다. `2026_B01012` 학기 자료에서 강의실 404개와 수업 일정 3,087건을 정리했습니다.

브라우저는 미리 만든 JSON을 읽고 TypeScript로 서울 시각 기준의 일정을 계산합니다. 요일이나 시간 조건을 바꿀 때 학교 서버에 다시 요청할 필요가 없습니다. 대신 수집 후 변경된 시간표는 데이터를 다시 만들어 배포해야 반영됩니다.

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

## 한 시간 검색에서 60분과 59분의 차이

수업 시작 시각은 수업에 포함하고 종료 시각은 제외합니다. 최소 60분을 요청했다면 다음 수업까지 정확히 60분 남은 방은 포함하고 59분 남은 방은 제외합니다. 이번 주 마지막 수업을 지나면 다음 주 첫 수업까지 이어서 계산합니다. 일주일 내내 일정이 없으면 임의의 다음 수업 시각을 만들지 않습니다.

웹으로 조회 로직을 옮기며 같은 검색을 Python과 TypeScript에서 실행해 강의실 상태와 정렬 순서를 대조했습니다. 두 구현에 같은 실수가 있으면 결과가 일치할 수도 있어 [시간 경계 테스트](https://github.com/GIRIBUIN/kuroom/blob/main/tests/test_availability.py)에 시작·종료 시각, 주말과 다음 주, 최소 시간별 기대값을 따로 적었습니다.

## 다음 작업에 남길 기준

시간표로 답할 수 있는 질문은 다음 수업이 언제인지까지입니다. 다음에도 데이터로 확인할 수 있는 범위와 마지막으로 갱신한 시점을 검색 결과와 함께 표시하려 합니다.
