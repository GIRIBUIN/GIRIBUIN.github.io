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

## 과거 토큰은 압축하고 최근 토큰은 그대로 두기

단순히 저장 바이트 수를 줄였다는 결과보다, 토큰 생성 중 실제로 어떤 메모리를 읽고 만드는지 확인하려는 실험 계획입니다. 압축 저장 형식과 실행 경로를 함께 보되, 구현 오류·압축 오차·복원 비용을 한 결과로 섞지 않는 것이 출발점입니다.

언어 모델은 앞선 토큰의 키와 값(KV)을 저장해 다음 토큰을 계산할 때 다시 읽습니다. 긴 문맥일수록 읽어야 하는 양이 늘어납니다.

설계에서는 가득 찬 블록을 4비트로 압축해 고정하고 최근 토큰은 BF16으로 둡니다. [KIVI](https://proceedings.mlr.press/v235/liu24bz.html)의 양자화 축 구분을 참고했습니다. 목표는 어텐션 커널이 계산에 쓸 작은 구간만 그때그때 복원하는 것입니다.

압축하지 않은 최근 구간은 품질과 갱신 경로를 다루기 위한 선택이지만 상주 메모리를 사용합니다. 타일 단위 복원도 unpack·메타데이터 읽기·커널 구현 비용을 추가하므로, 전체 복원보다 항상 빠르다고 가정하지 않습니다.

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

## 압축 오차와 읽기 비용을 구분하는 비교

| 비교 대상 | 확인할 질문 |
| --- | --- |
| BF16 원본과 전체 복원 | 압축으로 출력 품질이 얼마나 달라지는가? |
| 같은 4비트 데이터의 전체 복원과 부분 복원 | 필요한 구간을 푸는 비용까지 포함해도 최대 메모리와 토큰당 지연이 줄어드는가? |

프롬프트를 처음 처리하는 단계와 토큰을 하나씩 생성하는 단계를 따로 측정할 계획입니다. 12GB GPU에서 기준 모델을 온전히 올리지 못하면 CPU로 일부를 옮긴 결과와 직접 비교하지 않습니다. 현재는 실험 설계 단계로 커널 구현과 GPU 실측은 남아 있습니다.

기준 모델은 Qwen2.5-7B-Instruct의 BF16 가중치로 고정한 계획입니다. 설계 문서의 이유는 최신 모델을 선택하는 것이 아니라, GQA 구조가 명확한 하나의 모델에서 정확도와 실행 경로를 통제하는 것입니다. 여러 모델로 일반화하는 대신 먼저 이 조건에서 비교가 성립하는지 확인해야 합니다.

## 구현 전에 정한 판단 기준

차이가 보였을 때 무엇 때문에 생겼는지 설명할 수 있는 비교군을 먼저 정합니다. 같은 압축 바이트의 읽기 방식만 바꾼 비교와 다른 엔진 간 비교는 답하는 질문이 다릅니다. 현재 남긴 것은 이 실험 설계이며, GPU 커널 구현 역량이나 속도 개선 성과를 입증한 단계는 아닙니다.
