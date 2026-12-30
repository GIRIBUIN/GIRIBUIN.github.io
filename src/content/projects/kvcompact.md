---
slug: kvcompact
title: KVCompact
status: planning
featured: false
origin: null
validation: null
category: ML Systems
order: 100
technologies: []
oneLine: "언어 모델이 다음 토큰을 만들 때 4비트 KV 캐시를 부분 복원하는 실험 계획"
summary: "같은 압축 데이터에서 전체 복원과 부분 복원을 비교하는 실험을 설계했습니다. 커널 구현과 GPU 실측은 아직 진행하지 않았습니다."
problem: "저장 크기를 줄여도 매번 전체 캐시를 복원하면 임시 버퍼와 데이터 이동 비용이 커질 수 있습니다."
decision: "먼저 기준 구현을 측정해 전체 복원이 실제로 일어나는지 확인합니다. 이후 같은 압축 데이터를 두 방식으로 읽어 복원 비용을 비교할 계획입니다."
role: {"ko":"단일 GPU 추론을 대상으로 캐시 저장 형식과 읽기 경로, 메모리·속도·출력 품질 비교 방법을 정리했습니다.","en":"I specified a single-GPU cache format, read path and evaluation plan for memory, latency and output quality."}
translations: {"en":{"oneLine":"A proposed experiment on reading portions of a 4-bit KV cache during language model decoding.","summary":"I designed a comparison of full and partial reconstruction using the same compressed data. Kernel implementation and GPU measurements are pending.","problem":"A smaller stored cache can still require large temporary buffers and extra data movement if each step restores the full cache.","decision":"I would first profile the baseline to see whether full reconstruction occurs, then compare two ways of reading identical packed data."}}
---

## 캐시를 작게 저장해도 읽을 때 다시 커진다면

언어 모델은 다음 토큰을 생성할 때 앞선 토큰의 키와 값(KV)을 다시 읽습니다. 이를 4비트로 줄여 저장해도 매번 전체를 원래 정밀도의 버퍼로 풀면, 실제 실행에 필요한 메모리와 데이터 이동량은 기대만큼 줄지 않을 수 있습니다.

그래서 첫 단계는 기준 구현이 실제로 언제, 얼마나 복원하는지 추적하는 것입니다. 그다음 같은 압축 데이터를 두 방식으로 읽어 복원 범위에 따라 차이가 생기는지 확인할 계획입니다.

## 저장 형식은 고정하고 읽는 범위만 바꾸기

[KIVI](https://proceedings.mlr.press/v235/liu24bz.html)의 키와 값에 서로 다른 양자화 축을 쓰는 방식을 참고했습니다. 가득 찬 과거 블록은 4비트로 고정하고 최근 토큰은 BF16으로 유지하는 설계입니다. 부분 복원에서는 어텐션 계산에 필요한 작은 구간만 그때그때 복원합니다.

```mermaid
flowchart TB
  accTitle: KVCompact의 계획된 모델·캐시·decode 연결
  accDescr: 입력과 메모리 예산을 확인한 정적 batch가 기존 Transformers 모델과 attention adapter를 사용합니다. BF16 prefill 뒤 packed cache를 만들고 decode는 cache 타일을 직접 읽습니다.
  I["정적 batch · 입력·예산 검사"] --> M["Transformers Qwen2 모델"]
  M --> A["Attention adapter"]
  A --> P["기존 BF16 prefill"]
  P --> C["불변 4-bit blocks + BF16 residual"]
  A --> D["Packed decode attention"]
  C --> D
  D --> O["생성 · 메모리·지연 기록"]
```

| 비교 대상 | 확인할 질문 |
| --- | --- |
| BF16 원본과 4비트 전체 복원 | 압축으로 출력 품질이 얼마나 달라지는가? |
| 같은 4비트 데이터의 전체 복원과 부분 복원 | 압축을 풀고 부가 정보를 읽는 비용까지 포함해도 최대 메모리와 토큰당 지연이 줄어드는가? |

두 비교를 나눈 이유는 출력 변화가 양자화에서 왔는지 부분 복원 코드에서 왔는지 확인하기 위해서입니다. 프롬프트를 처음 처리할 때와 토큰을 하나씩 생성할 때의 비용도 나눠 볼 계획입니다.

## 캐시보다 먼저 확인할 장비 제약

GQA 구조가 명확한 Qwen2.5-7B-Instruct 하나로 모델과 가중치를 고정했습니다. 설계 단계에서 계산한 BF16 가중치만 약 14.2 GiB입니다. 보유한 RTX 4070의 메모리는 12GB여서 캐시를 줄이더라도 가중치 전체를 올리기 어렵습니다. 이는 용량 추정치이며 실제 로딩 결과는 없습니다.

## 구현 전에 정한 판단 기준

먼저 보유 장비에서 실행 가능한 범위를 확인하려 합니다. 일부 가중치를 CPU로 옮기면 데이터 전송 비용까지 달라집니다. 원래 조건을 맞추기 어렵다면 비교 대상 모두를 메모리가 더 큰 GPU 한 대에서 측정해야 합니다. 현재는 실험 설계 단계로 커널 구현과 GPU 측정은 남아 있습니다.
