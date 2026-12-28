---
slug: "ct"
title: "ct"
ownership: {"type":"personal","teamSize":null}
category: "CLI"
cardTech: ["Go","GitHub Actions","VS Code"]
featured: true
status: completed
origin: "independent"
validation: in-use
notes: {"en":"en/ct-story"}
role: {"ko":"2026년 10월, 개인용 Go CLI를 개발했습니다. 문제별 폴더와 템플릿 생성, VS Code 연동, Windows·Linux 설치와 배포를 맡았습니다.","en":"I built this Go CLI in October 2026, including problem folders, language templates, VS Code integration, installation and releases for Windows and Linux."}
tags: ["CLI","Developer tools"]
section: "tools"
order: 14
trace: {"input":"언어별 풀이 파일·환경 준비","decision":"파일 보존 + 진단·설치 분리","output":"템플릿과 환경 진단 CLI"}
technologies: ["Go","JSON","GitHub Actions","VS Code"]
summary: "직접 쓰는 도구를 만들고 배포를 자동화했습니다. 같은 명령을 동시에 실행해도 기존 풀이를 보존합니다."
links: {"demo":null,"source":"https://github.com/GIRIBUIN/ct","release":"https://github.com/GIRIBUIN/ct/releases/tag/v0.3.1","video":"https://youtu.be/NN1xVfZOhDg?si=binFhCB4yua3H-Tc","caseStudy":null}
logo: "/images/projects/ct/icon.png"
thumbnail: "/images/projects/ct/thumbnail.png"
hidden: false
oneLine: "코딩 테스트 풀이 환경을 준비하는 Go CLI"
problem: "파일이 없는지 확인한 뒤 쓰기 전에 다른 프로세스가 같은 경로에 풀이를 만들 수 있습니다."
decision: "O_CREATE와 O_EXCL을 함께 사용해 파일을 처음 만든 프로세스만 템플릿을 쓰도록 했습니다."
result: "같은 문제를 동시에 열어도 기존 풀이를 덮어쓰지 않습니다. 편집기 실행에 실패해도 생성한 파일은 남습니다."
translations: {"en":{"oneLine":"A Go CLI that sets up a coding challenge workspace.","summary":"I built the CLI for my own practice and automated releases. Concurrent runs preserve existing solutions.","problem":"A second process could create the solution between the existence check and the write.","decision":"I combined O_CREATE and O_EXCL so only the process that created the file could write the template.","result":"Concurrent runs preserve existing solutions. A newly created file also survives a failed editor launch.","trace":{"input":"Repeated coding workspace setup","decision":"Preserve files; separate checks + setup","output":"Templates + environment-check CLI"}}}
---

## 매번 하던 준비를 직접 쓰는 도구로

문제별 폴더와 언어 템플릿을 만들고 편집기를 여는 반복 작업을 CLI 하나로 묶었습니다. 직접 쓰는 도구였기 때문에 새 파일을 빨리 만드는 것만큼, 이미 작성한 풀이와 사용자 설정을 다시 실행해도 보존하는 것이 중요했습니다. Go 실행 파일로 배포해 사용자가 Go나 저장소를 설치하지 않고 쓸 수 있게 했습니다.

## 같은 명령으로 시작하거나 이어 풀기

`ct 71A`를 실행하면 문제 폴더를 만들고 풀이 파일을 VS Code로 엽니다. 파일이 있는지 먼저 검사하고 나중에 쓰면 그 사이 다른 프로세스가 같은 파일을 만들 수 있습니다.

[파일 생성 함수](https://github.com/GIRIBUIN/ct/blob/main/internal/command/create.go#L20-L48)는 파일 시스템에 생성과 존재 여부 검사를 한 번에 요청합니다.

```go
file, err := os.OpenFile(
    target,
    os.O_WRONLY|os.O_CREATE|os.O_EXCL,
    0644,
)
```

이미 경로가 있으면 일반 파일인지 확인하고 쓰기를 건너뜁니다. [편집기 실행 실패 테스트](https://github.com/GIRIBUIN/ct/blob/main/internal/command/command_test.go#L149)에서는 새 풀이가 남는지 확인합니다. 배타적 생성은 중복 쓰기를 막지만 쓰기 도중 프로세스가 종료되면 불완전한 파일이 남을 수 있습니다.

## 설정 파일에는 다른 보호 방식이 필요한 이유

설정은 기존 파일을 갱신해야 합니다. [저장 시 잠금을 얻은 뒤](https://github.com/GIRIBUIN/ct/blob/main/internal/registry/storage.go#L103-L187) 처음 읽은 내용과 현재 파일을 비교합니다. 다른 실행이 수정했다면 저장을 거절하고, 일치하면 임시 파일을 써서 교체합니다.

[설정 저장 테스트](https://github.com/GIRIBUIN/ct/blob/main/internal/registry/registry_test.go#L107-L140)는 Kotlin을 추가한 뒤 이전 설정으로 저장을 시도합니다. 저장이 거절되고 파일 내용이 바이트 단위로 그대로인지 검사합니다.

풀이 파일은 기존 경로를 보존해야 하고, 설정은 기존 내용을 갱신해야 합니다. 그래서 같은 파일 쓰기 기능이라도 배타적 생성과 잠금·내용 비교·교체를 각각 사용합니다. 충돌을 조용히 합치지 않고 저장을 거절하는 만큼 사용자가 최신 설정을 다시 읽어야 하는 비용은 남습니다.

개발 중에는 Windows에서 직접 설치하고 사용했습니다. 여러 프로세스의 동시 생성과 설정 충돌을 재현한 추가 실험은 개발 후 AI 도구가 수행했습니다.

## Windows에서 첫 언어 입력만 거부된 이유

PowerShell 테스트가 표준 입력 앞에 UTF-8 BOM을 붙여 첫 언어 이름이 등록값과 달라졌습니다. [입력 생성 코드를 수정](https://github.com/GIRIBUIN/ct/commit/ca5135bfcf99c446974c0de965a56d69c537bed1)해 BOM 없이 보내고, 회귀 테스트에서 실제 전달된 바이트를 확인하도록 했습니다.

GitHub Actions에서 Windows 입력을 검사하고 v0.3.1에 Windows x64와 Linux x64·ARM64 실행 파일 세 종 및 체크섬을 공개했습니다.

## 다음 작업에 남길 기준

파일을 만든다, 설정을 바꾼다, 편집기를 연다는 동작을 하나의 성공 여부로만 묶지 않는 것이 이 도구에서 가져갈 기준입니다. 실패 지점마다 무엇이 남아 있어야 하고 재실행해도 안전한지를 먼저 정하면, 테스트도 그 보존 조건을 확인할 수 있습니다.

다른 플랫폼에서 실패했을 때는 화면에 보이는 입력값만이 아니라 프로세스에 전달된 바이트와 실행 환경도 확인하려 합니다. Windows에서 직접 사용한 경험과 AI 도구로 나중에 추가한 동시 실행 검증은 구분해 설명합니다.
