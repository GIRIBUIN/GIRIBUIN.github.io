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

## 발주콜에서 구현한 주문 당시의 기록

가족이 운영하는 매장의 발주 업무를 앱으로 옮기면서 재고는 보관 위치별로 보고 주문은 거래처별로 묶었습니다. 발주콜은 매장마다 SQLite DB를 두고 주문 시점의 품목과 거래처 정보를 복사해 저장했습니다. 나중에 품목명을 수정해도 과거 주문의 표기는 유지됩니다.

디버그 APK 빌드까지 확인했습니다. 전체 테스트가 통과하지 않았고 실기기 설치와 매장 사용, 외부 배포로 이어지지 않았습니다.

## 콕착에서 다시 정할 지급 규칙

직원은 Android에서 품목을 요청하고 사장은 Android와 웹에서 주문과 장부를 관리하는 흐름을 검토하고 있습니다. 거래처 메시지는 사용자가 외부 앱에서 직접 보내도록 할 계획입니다. 선금을 어느 주문에 얼마나 배분할지는 설계 과제로 남아 있습니다.
