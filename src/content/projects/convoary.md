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

## 원본 대화를 건드리지 않는 탐색기

대화가 늘어날수록 주제별로 다시 찾고 정리하기 어려워 개인 프로젝트로 만들었습니다. 대화 본문 자체보다 제목·링크와 폴더 관계를 다룹니다. 정리를 위해 원본 서비스의 대화를 바꾸지 않고 확장 프로그램 안의 상태만 바꾸는 경계를 뒀습니다.

화면에 보이는 ChatGPT 사이드바와 열린 탭에서 제목과 링크를 가져옵니다. 폴더를 옮기거나 제목을 바꿔도 변경 내용은 확장 프로그램에만 저장됩니다. 화면 구조에 의존해 보이지 않는 대화는 빠질 수 있습니다.

로컬 저장을 기본으로 두어 Dropbox 연결이 없어도 정리 기능을 사용할 수 있습니다. 서버 계정과 동기화를 필수로 운영하지 않아도 되는 대신, 기기 사이의 복사본과 백업·충돌을 확장 프로그램에서 다뤄야 합니다.

## 두 기기가 같은 파일을 수정했다면

Dropbox를 연결하면 정리 정보와 테마 등을 기기에서 암호화해 올립니다. 대화 본문과 복호화 키는 전송 대상에서 제외했습니다. 다른 기기에서는 같은 키를 입력해야 하며 키를 잃어버리면 Dropbox에서 복구할 수 없습니다.

원격 파일의 버전이 바뀌면 덮어쓰기를 중단합니다. 양쪽 모두 바뀌었다면 사용자가 선택하고, 원격 데이터를 적용하기 전에는 구조를 검사하고 로컬 백업을 남깁니다.

무조건 마지막 업로드를 채택하면 오래된 기기의 편집이 다른 기기의 변경을 지울 수 있습니다. revision 조건으로 덮어쓰기를 거절하는 쪽을 택했지만, 자동 병합을 제공하는 것은 아니라 사용자의 선택이 필요한 경우가 남습니다. 복호화 키를 클라우드에 두지 않는 선택도 다른 기기에 키를 전달하고 별도로 보관해야 하는 비용을 동반합니다.

[모의 Dropbox 테스트](https://github.com/GIRIBUIN/convoary/blob/main/tests/dropbox.test.ts)는 첫 업로드 때 이미 파일이 있거나 내려받는 사이 버전이 바뀌는 상황을 다룹니다. 실제 계정 간 동기화는 별도 확인이 필요합니다. 현재 요청 권한은 Full Dropbox이며 전용 파일만 사용하는 제한은 확장 코드에서 적용합니다.

## 다음 작업에 남길 기준

로컬 우선 저장도 데이터 충돌의 책임을 없애지는 않는다는 점을 다음 설계의 기준으로 삼으려 합니다. 정상적인 업로드뿐 아니라 오래된 복사본·중간 편집·잘못된 키·복원 실패 때 어느 데이터를 보존할지부터 정해야 합니다. 코드에서 제한한 범위와 서비스가 실제로 부여한 권한도 구분해 설명해야 합니다.
