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

강의실별 시간표를 반복해서 확인하는 일을 줄이기 위해 수집·정제와 사용자 검색을 나눴습니다. 이 서비스의 입력은 학기별 수업 시간표이고, 실시간 점유 센서는 없습니다. 따라서 화면에서 말하는 빈 시간도 실제 사용 가능 여부가 아니라 시간표상 수업이 없는 구간입니다.

학교 시간표에서 같은 강의실을 가리키는 건물명과 호수를 정리해 강의실 목록과 수업 일정을 분리했습니다. 브라우저는 정적 파일을 읽어 검색하므로 시간대를 바꿔도 학교 서버에 요청하지 않습니다. 시간표가 바뀌면 데이터를 다시 생성해야 합니다.

정적 JSON을 사용하는 구조는 조회 시 서버와 DB를 계속 운영할 필요를 줄이는 대신, 수집 시점 이후의 변경을 자동 반영하지 못합니다. 데이터 갱신 주기와 화면에서 약속할 수 있는 범위를 함께 정해야 하는 선택입니다.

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

Python 수집 코드를 버리고 웹에 모두 다시 쓰기보다, 데이터 준비는 Python에 두고 브라우저 조회를 TypeScript로 옮긴 구성입니다. 두 구현을 유지하는 비용이 생기므로, 같은 질의에 같은 결과가 나오는지 비교합니다. 두 구현의 일치만으로 같은 잘못된 가정을 배제할 수는 없어, 시작·종료·주간 경계의 기대값도 따로 검사합니다.

## 다음 작업에 남길 기준

이 프로젝트에서 가져갈 기준은 데이터가 표현하는 사실과 화면의 해석을 나누는 것입니다. 시간표상 공실을 실제 점유로 확대하지 않고, 반복되는 주간 시간과 달력 날짜를 구분해야 합니다. 작은 조회 서비스도 데이터 출처·갱신 시점·시간 경계를 먼저 정의할 필요가 있습니다.
