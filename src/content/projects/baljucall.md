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

출발점은 가족 매장의 실제 발주 업무였습니다. 화면을 만드는 것보다, 재고를 보는 위치와 주문을 묶는 거래처, 주문 당시의 가격·이름이 같은 분류가 아니라는 점을 데이터로 옮겨야 했습니다. 발주콜의 구현 경험과 새 콕착 서비스의 계획은 구분합니다.

가족이 운영하는 매장의 발주 업무를 앱으로 옮기면서 재고는 보관 위치별로 보고 주문은 거래처별로 묶었습니다. 발주콜은 매장마다 SQLite DB를 두고 주문 시점의 품목과 거래처 정보를 복사해 저장했습니다. 나중에 품목명을 수정해도 과거 주문의 표기는 유지됩니다.

현재 품목 정보를 참조하기만 하면 과거 주문까지 이름이 바뀔 수 있습니다. 주문 당시 정보를 복사하는 선택은 그 이력을 보존하는 대신 데이터가 중복되고, 어느 정보는 현재값을 쓰고 어느 정보는 당시 값을 유지할지 정해야 합니다.

디버그 APK 빌드까지 확인했습니다. 전체 테스트가 통과하지 않았고 실기기 설치와 매장 사용, 외부 배포로 이어지지 않았습니다.

## 콕착에서 다시 정할 지급 규칙

직원은 Android에서 품목을 요청하고 사장은 Android와 웹에서 주문과 장부를 관리하는 흐름을 검토하고 있습니다. 거래처 메시지는 사용자가 외부 앱에서 직접 보내도록 할 계획입니다. 선금을 어느 주문에 얼마나 배분할지는 설계 과제로 남아 있습니다.

메시지 전송과 결제를 서비스 안에서 완결하지 않고, 발주 내용을 만들고 외부에서 처리한 지급 사실을 기록하는 범위입니다. 자동 연동 범위는 줄지만 실제 전송·입금과 장부 기록의 일치는 별도로 확인해야 합니다.

## 다음 작업에 남길 기준

이전 앱을 매장에서 사용하지 못했다는 결과도 다음 판단의 재료입니다. 구현 화면의 수만으로 업무를 이해했다고 볼 수는 없습니다. 요청·주문·납품·지급이 다른 사건이라는 점, 수정해도 남겨야 하는 이력과 취소 규칙을 먼저 사례로 확인하는 것이 다음 작업의 기준입니다.

AI가 제안한 코드의 생성량보다 어떤 규칙을 설명하고 검증할 수 있는지가 중요합니다. 현재 콕착의 기술과 선금 배분은 설계 단계이므로, 실제 사용이나 검증을 통해 배운 결과로 쓰지 않습니다.
