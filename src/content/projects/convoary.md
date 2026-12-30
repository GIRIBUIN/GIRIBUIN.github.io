---
slug: "convoary"
title: "Convoary"
ownership: {"type":"personal","teamSize":null}
category: "Browser Extension"
cardTech: ["TypeScript","React","WebExtensions","Dropbox API"]
featured: false
status: completed
origin: "independent"
validation: tested
notes: {"en":"en/convoary-story"}
role: {"ko":"개인 프로젝트로 대화 가져오기, 탐색기 UI, 로컬 저장과 선택적 암호화 동기화를 연결했습니다.","en":"I integrated chat import, the explorer UI, browser storage and optional encrypted sync in this solo project."}
tags: ["Browser Extension","Local-first","Encrypted sync"]
section: "tools"
order: 20
technologies: ["TypeScript","React","Vite","WebExtensions","Dropbox API","Web Crypto","Vitest","Playwright"]
summary: "탐색기와 로컬 저장을 구현하고, 서로 다른 기기에서 편집한 내용이 덮어써지지 않도록 Dropbox 동기화에 버전 검사를 넣었습니다."
oneLine: "ChatGPT 대화를 폴더로 정리하고 검색하는 브라우저 확장"
problem: "대화 제목과 분류는 기기마다 바꿀 수 있습니다. 오래된 기기의 편집이 다른 기기의 변경을 지울 수 있었습니다."
decision: "로컬에 먼저 저장하고, Dropbox에 올릴 때는 마지막으로 읽은 파일 버전과 일치해야 갱신하도록 했습니다."
result: "v0.1.0-alpha.2에서 Chromium·Firefox 계열용 ZIP을 공개했습니다. Firefox와 Zen에서 임시로 설치한 확장은 브라우저를 다시 시작하면 해제됩니다."
links: {"demo":null,"source":"https://github.com/GIRIBUIN/convoary","release":"https://github.com/GIRIBUIN/convoary/releases/tag/v0.1.0-alpha.2","video":"https://youtu.be/8-YvxsedAxQ","caseStudy":null}
logo: null
thumbnail: "/images/projects/convoary/thumbnail.png"
hidden: false
translations: {"en":{"oneLine":"A browser extension for organizing ChatGPT conversations into searchable folders.","summary":"I built the explorer and local storage layer, then added revision checks to keep Dropbox sync from overwriting edits on another device.","problem":"An old copy of a workspace on one device could overwrite titles and folders edited elsewhere.","decision":"The extension saves locally first. An upload can replace a Dropbox file only if its revision still matches the one last read.","result":"I published Chromium and Firefox builds as ZIP files in v0.1.0-alpha.2. Temporary installs in Firefox and Zen expire when the browser restarts."}}
---

## 다시 찾고 싶은 대화만 내 방식으로 정리하기

ChatGPT 대화가 쌓이면서 같은 주제의 대화를 한 폴더에 모아 두고 싶었습니다. 별도 탐색기에서 여러 대화를 선택해 폴더로 옮기고, 기억하기 쉬운 제목을 붙여 검색할 수 있게 했습니다.

여기서 필요한 정보는 제목과 원본으로 돌아갈 링크였습니다. 화면에 보이는 사이드바와 열린 탭에서 이 두 가지를 가져옵니다. 폴더와 새 제목은 브라우저에만 저장하므로 ChatGPT의 원본은 그대로 남습니다. 다만 화면에 나타나지 않은 대화는 가져오기에서 빠질 수 있습니다.

## 한 기기에서 제목을 바꾸는 사이 다른 기기에서 폴더를 옮겼다면

Dropbox 연결은 선택 사항입니다. 두 기기가 같은 파일에서 출발해 각자 수정하면, 나중에 올린 파일에도 다른 기기의 변경은 빠져 있을 수 있습니다. 업로드 시각만으로 어느 쪽을 남길지 정할 수 없는 경우입니다.

마지막으로 읽은 Dropbox 파일의 버전이 그대로일 때만 덮어쓰도록 했습니다. 양쪽이 모두 바뀌면 자동 병합하지 않고 사용자가 남길 쪽을 고릅니다. 원격 데이터를 적용하기 전에는 구조를 검사하고 로컬 사본을 백업합니다. 덮어쓰기는 막아도 양쪽의 편집을 모두 살리려면 사용자가 직접 조정해야 합니다.

## 복원할 수 있는 범위

폴더·제목·테마는 기기에서 암호화해 올리고 대화 본문과 복호화 키는 올리지 않습니다. 다른 기기에서도 같은 키가 필요합니다. 파일이 Dropbox에 남아 있어도 키를 잃으면 복구할 수 없습니다.

[모의 Dropbox 테스트](https://github.com/GIRIBUIN/convoary/blob/main/tests/dropbox.test.ts)에서는 첫 업로드 때 이미 파일이 있는 경우와 내려받는 도중 버전이 바뀌는 경우를 확인했습니다. 실제 계정으로 두 기기에서 동시에 편집하고 복원하는 과정은 별도로 검증해야 합니다.

## 다음 작업에 남길 기준

동기화 기능을 다시 만든다면 두 기기의 내용을 다르게 편집한 뒤 복원까지 먼저 확인하려 합니다. 권한 범위도 줄이고 싶습니다. 지금은 확장 코드가 전용 파일만 다루지만 사용자에게는 Dropbox 전체 접근 권한을 요청합니다.
