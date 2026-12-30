---
slug: "baljucall"
title: "콕착"
ownership: {"type":"personal","teamSize":null}
category: "Store Management"
featured: false
status: planning
origin: null
validation: null
notes: {"en":"en/kokchack"}
tags: ["Orders","Bookkeeping"]
section: "work"
order: 70
technologies: []
summary: "이전 Flutter 앱 발주콜에서 구현한 주문 이력을 바탕으로 직원 요청과 사장 검토, 지급 기록의 범위를 정리하고 있습니다."
links: {"demo":null,"source":null,"release":null,"video":null,"caseStudy":null}
logo: null
thumbnail: null
hidden: false
oneLine: "소규모 매장의 발주 요청과 거래 장부를 연결하는 서비스 기획"
problem: "직원이 요청한 품목과 실제 거래처에 주문한 품목, 대금을 지급한 내역은 서로 다를 수 있습니다."
translations: {"en":{"title":"Kokchack","oneLine":"A proposed ordering and bookkeeping service for small stores.","summary":"I used the order history in my earlier Flutter prototype, Baljucall, to map out staff requests, owner review and payment records.","problem":"What staff request, what the owner orders from a supplier and what the store pays for can differ.","decision":"Kokchack would separate staff requests from supplier orders and record payments made outside the app."}}
role: {"ko":"매장 운영자의 업무 설명을 화면과 데이터 규칙으로 옮겼습니다. 발주콜 구현에서는 AI가 생성한 코드를 검토·수정하고 통합했습니다.","en":"I translated a store owner’s workflow into screens and data rules. For Baljucall, I reviewed, adapted and integrated AI-generated code."}
decision: "콕착에서는 직원 요청과 거래처별 주문을 나눠 관리하고, 결제는 외부에서 처리한 뒤 지급 사실만 기록할 계획입니다."
---

## 매장에서 재고를 확인하는 순서와 주문하는 순서는 달랐습니다

아버지의 매장에서는 물건이 놓인 위치를 따라 재고를 확인하지만, 주문할 때는 거래처별로 품목을 다시 모아야 했습니다. 이 과정을 옮긴 첫 앱이 Flutter로 만든 발주콜입니다. 저는 매장에서 들은 요구를 화면과 데이터 규칙으로 정리하고 AI가 생성한 코드를 검토하고 수정해 연결했습니다.

보관 위치나 품목 정보는 바뀌어도 이전 주문서를 열면 당시의 이름과 가격이 보여야 합니다. 매장별 SQLite DB에 주문 시점의 품목과 거래처 정보를 복사해 두었습니다. 같은 정보가 여러 주문에 남는 비용을 들여 과거 내역을 보존했습니다.

## 앱을 만들고도 확인하지 못한 것

발주콜은 디버그 APK를 빌드했지만 전체 테스트가 통과하지 않았습니다. 실제 기기에 설치해 매장에서 사용해 보는 단계까지 가지 못했습니다. 화면을 연결하고 나서도 직원의 요청을 사장이 고쳐 주문할 때 어떤 기록을 남겨야 하는지는 업무 사례를 따라 확인할 필요가 있었습니다.

## 콕착에서 다시 설계하는 주문과 지급

새 서비스에서는 직원이 Android에서 요청하고 사장이 Android나 웹에서 거래처별 주문을 검토하는 흐름을 계획하고 있습니다. 거래처에는 기존 메시지 앱으로 직접 발주하고, 장부에는 외부에서 지급한 사실을 기록합니다.

예를 들어 주문이 확정되기 전에 선금을 먼저 지급할 수 있습니다. 나중에 선금을 주문에 사용하면서 다시 지급으로 기록하면 장부에 같은 지출이 두 번 남습니다. 그래서 실제 지급은 한 번 기록하고, 확정된 주문에 얼마를 배분했는지 따로 연결하는 규칙을 정했습니다. 아직 사용할 수 있는 선금은 실제 지급 기록에서 이미 배분하거나 환불한 부분을 제외해 계산합니다.

## 다음 작업에 남길 기준

콕착은 아직 설계 단계입니다. 기존 장부에 남은 선금의 출처를 확인하기 어려운 경우와 주문이 일부 취소된 경우의 처리 방식은 열려 있습니다. 다음에는 매장과 함께 주문 한 건을 요청부터 정정까지 따라가며 각 단계에서 무엇이 바뀌고 어떤 내역이 남아야 하는지 먼저 확인하려 합니다.
