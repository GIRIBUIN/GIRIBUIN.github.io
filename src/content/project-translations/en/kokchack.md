## Checking stock and placing orders follow different paths

At my father’s store, stock checks follow the physical layout. Orders regroup those items by supplier. I translated that workflow into screens and data rules for Baljucall, a Flutter app, and reviewed, adapted and integrated AI-generated code.

A past order should still show the original names and prices after the catalog changes. I copied item and supplier details into each order in the store’s SQLite database. This duplicates information across orders but preserves what was on each one.

## What the build left unanswered

I built a debug APK, but the full test suite did not pass. I never installed it on a device and tried it in the store. I especially wanted to check which records should survive when the owner changes an employee’s request before placing an order.

## Rethinking orders and payments in Kokchack

In the new design, staff would request items on Android. The owner would review orders by supplier on Android or the web, send them through an existing messaging app and record payments made outside the service.

A store can pay an advance before it knows the final order total. Recording a second payment when the advance is applied would count the same money twice. The design records the original payment once and links allocations to confirmed orders. Subtracting allocations and refunds from the payment gives the unallocated balance.

## Criteria to carry forward

Kokchack is still in design. Handling an opening balance with no traceable payment and handling a partial cancellation remain open questions. I’d walk through one order with the store owner, from the first request through a correction, and check what should change and what must remain on record.
