## Translating a store workflow into data rules

The starting point was my family’s ordering workflow. Storage locations, supplier orders and historical item details served different purposes. The implemented Baljucall prototype and the proposed Kokchack service remain distinct stages.

## What Baljucall preserved at order time

I built the prototype around my family’s store. Inventory was organized by storage location and orders by supplier. Each store had its own SQLite database. An order kept a snapshot of item and supplier details, so later catalog edits left the original order intact.

Keeping an order-time snapshot preserves history when catalog values change, at the cost of duplicated data and rules about when to read current versus historical values.

The debug APK built successfully. The full test suite did not pass, and the prototype never reached device installation, store use or public distribution.

## Payment rules still under review for Kokchack

The plan lets staff request items on Android and owners manage orders and ledgers on Android and the web. Users would send supplier messages through an external app. How to allocate prepayments across orders remains open.


Supplier messaging and payment execution would stay outside the service; it would prepare order text and record payment facts. This reduces integration scope but leaves reconciliation with real messages and payments to check.

## Criteria to carry forward

The prototype never reached store use. Screens alone did not establish a validated workflow. For the next iteration I would check examples distinguishing requests, orders, deliveries and payments, including cancellation and immutable history.

For AI-assisted implementation, the useful criterion is which rules I can explain and verify, rather than how much code was generated. Kokchack’s new technology choices and prepayment allocation remain plans, not implemented experience.
