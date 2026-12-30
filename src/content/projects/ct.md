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
summary: "직접 문제를 풀면서 만든 도구입니다. 같은 명령으로 풀이를 이어 쓰고, 언어를 바꾸면 같은 폴더에 다른 파일로 저장합니다."
links: {"demo":null,"source":"https://github.com/GIRIBUIN/ct","release":"https://github.com/GIRIBUIN/ct/releases/tag/v0.3.1","video":"https://youtu.be/NN1xVfZOhDg?si=binFhCB4yua3H-Tc","caseStudy":null}
logo: "/images/projects/ct/icon.png"
thumbnail: "/images/projects/ct/thumbnail.png"
hidden: false
oneLine: "문제 번호로 풀이 파일을 만들고 VS Code에서 여는 Go CLI"
problem: "문제마다 폴더를 만들고 언어별 코드를 준비해야 했습니다. 풀던 문제를 다시 열 때는 이미 작성한 코드를 그대로 두고 싶었습니다."
decision: "플랫폼·문제 번호·언어로 파일 경로를 정하고 O_EXCL을 사용해 새 파일에만 템플릿을 기록합니다. 개발 환경 점검과 설치는 별도 명령으로 분리했습니다."
result: "두 플랫폼과 네 언어의 조합 8개에서 다시 실행해도 풀이와 메모가 유지되는지 확인했습니다. 편집기 실행이 실패해도 새 파일은 남았습니다."
translations: {"en":{"oneLine":"A Go CLI that opens a coding problem in VS Code by problem ID.","summary":"I built ct for my own practice. Repeating a command reopens my work. Switching languages gives me a separate file in the same folder.","problem":"Each problem meant setting up a folder and starter code. I wanted to reopen a problem without risking the code I had already written.","decision":"The platform, problem ID and language determine the file path. O_EXCL limits template writes to new files. Separate commands check and install development tools.","result":"Tests covered four built-in languages on each of two platforms. Repeated runs preserved edits and notes, and a failed editor launch left the new file in place.","trace":{"input":"Repeated coding workspace setup","decision":"Preserve files; separate checks + setup","output":"Templates + environment-check CLI"}}}
---

## 문제 번호만 입력해서 풀이 시작하기

코딩 테스트를 연습할 때마다 문제 폴더를 만들고, 언어에 맞는 파일을 준비하고, VS Code에서 작업 폴더를 열었습니다. 이 과정을 `ct <문제 번호>` 한 줄로 줄이려고 자주 쓰는 플랫폼과 언어, 풀이를 저장할 경로를 첫 실행 때 설정하도록 만들었습니다.

기본 설정에서 `ct 71A`를 실행하면 Codeforces의 `71A` 폴더에 `main.cpp`를 만들고 엽니다. 같은 문제를 Python으로도 풀어 보려면 `ct 71A -l py`를 실행합니다. 같은 폴더에 `main.py`가 생기지만 [기본 언어는 그대로입니다](https://github.com/GIRIBUIN/ct/blob/main/internal/command/command_test.go#L105-L147). 다시 `ct 71A`를 입력하면 C++ 풀이가 열립니다.

같은 C++이라도 Codeforces 템플릿은 `main()`에서 `solve()`를 호출하고, Programmers 템플릿은 제출할 `solution()` 함수로 시작합니다. [두 플랫폼과 네 언어의 조합을 검사하는 테스트](https://github.com/GIRIBUIN/ct/blob/main/internal/command/command_test.go#L46-L103)에서는 풀이를 수정하고 메모를 추가한 뒤 같은 명령을 실행해 두 파일의 내용이 유지되는지 확인합니다.

## 편집기가 열리지 않아도 풀이는 남기기

파일을 만든 뒤 VS Code를 실행하지 못하면 명령은 실패합니다. 이때 [생성한 파일은 그대로 둡니다](https://github.com/GIRIBUIN/ct/blob/main/internal/command/command_test.go#L149-L162). 편집기 설정을 고친 뒤 같은 명령을 실행하면 이미 만든 풀이를 열 수 있습니다.

기존 파일을 보호하려고 먼저 존재 여부를 확인하고 나중에 쓰면 그 사이에 다른 실행이 같은 경로를 만들 수 있습니다. [파일 생성 함수](https://github.com/GIRIBUIN/ct/blob/main/internal/command/create.go#L20-L48)는 파일 시스템에 확인과 생성을 한 번에 요청합니다.

```go
file, err := os.OpenFile(
    target,
    os.O_WRONLY|os.O_CREATE|os.O_EXCL,
    0644,
)
```

이미 일반 파일이 있으면 템플릿을 쓰지 않습니다. 다만 이 방식은 파일을 처음 만드는 단계만 보호합니다. 쓰는 도중에 프로세스가 종료되면 불완전한 파일이 남을 수 있습니다.

## 새 언어를 등록할 때 기존 설정을 지키는 방법

직접 쓰면서 C++·Python·Java·Rust 외의 언어와 다른 플랫폼도 등록할 수 있도록 확장했습니다. 예를 들어 [백준과 Kotlin을 등록한 테스트](https://github.com/GIRIBUIN/ct/blob/main/internal/command/registry_test.go#L115-L146)에서는 `ct 1000 -p boj -l kt`가 `baekjoon/1000/Main.kt`를 엽니다.

이 등록 정보를 담는 `registry.json`은 풀이 파일과 달리 계속 갱신해야 합니다. 두 실행이 같은 설정을 읽고 한쪽이 Kotlin을 추가한 뒤 다른 쪽이 이전 내용으로 저장하면 방금 추가한 언어가 사라집니다.

[저장 코드](https://github.com/GIRIBUIN/ct/blob/main/internal/registry/storage.go#L103-L187)는 잠금을 얻은 뒤 처음 읽은 내용과 현재 파일을 비교합니다. 같으면 임시 파일에 기록한 뒤 교체하고, 다르면 저장을 거절합니다. 사용자는 최신 설정을 다시 읽고 변경을 시도해야 합니다. [충돌 테스트](https://github.com/GIRIBUIN/ct/blob/main/internal/registry/registry_test.go#L107-L140)에서는 이전 설정으로 저장을 시도한 뒤 Kotlin이 추가된 파일이 바이트 단위로 그대로인지 확인합니다.

## 환경 점검과 설치를 나눈 이유

풀이 파일이 열려도 컴파일러나 VS Code 확장이 준비됐는지는 별개입니다. `ct doctor`는 환경을 점검하고, `ct setup --dry-run`은 필요한 작업을 미리 보여줍니다. 실제 설치는 `ct setup`에서 [실행 계획을 확인하고 동의한 뒤](https://github.com/GIRIBUIN/ct/blob/main/internal/command/setup_test.go#L47-L95) 진행합니다.

확장 목록 조회에 실패하면 설치 여부를 알 수 없습니다. 이 경우 [설치 계획에서 해당 확장을 제외합니다](https://github.com/GIRIBUIN/ct/blob/main/internal/installer/installer_test.go#L55-L96). 사용자가 조회 문제를 해결해야 하지만 이미 설치한 확장을 다시 설치하지 않습니다.

## Windows 테스트에서 첫 입력만 달랐던 이유

PowerShell 테스트가 표준 입력 앞에 UTF-8 BOM을 붙여 첫 언어 이름이 등록값과 달라졌습니다. [입력 생성 코드를 수정](https://github.com/GIRIBUIN/ct/commit/ca5135bfcf99c446974c0de965a56d69c537bed1)해 BOM 없이 보내고, GitHub Actions의 Windows 회귀 테스트에서는 수신한 바이트를 직접 읽어 첫 입력이 정확히 `kotlin`인지 검사합니다.

개발 중 Windows에 설치해 직접 사용했습니다. 제 작업에서 확인한 불편을 개선했지만 다른 사용자의 환경에서도 같은 문제가 생기는지, 준비 시간이 얼마나 줄었는지는 확인하지 못했습니다. 자동 테스트에서는 편집기 실행을 대신하는 함수로 전달 경로와 실패 처리를 확인했습니다. 여러 프로세스의 동시 생성과 설정 충돌을 재현한 추가 실험은 개발 후 AI 도구가 수행했습니다.

[v0.3.1 릴리스](https://github.com/GIRIBUIN/ct/releases/tag/v0.3.1)에 Windows x64와 Linux x64·ARM64 실행 파일 및 체크섬을 공개했습니다. 배포 파일을 사용하면 Go 설치나 저장소 복제 없이 실행할 수 있습니다.

## 다음 작업에 남길 기준

이 도구를 만들며 반복 실행의 기준을 작업별로 정리했습니다. 풀이를 다시 열 때는 작성한 코드를 보존하고, 설정을 다시 저장할 때는 그 사이의 변경을 확인합니다. 다음 도구에서도 첫 실행과 함께 실패 직후 같은 명령을 다시 실행하는 상황을 테스트하려 합니다.
