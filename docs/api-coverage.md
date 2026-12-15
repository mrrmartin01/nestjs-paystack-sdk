# API coverage

Source of truth: [Paystack API Reference](https://paystack.com/docs/api/) (audited 2026-12-15).

Legend: **Impl** = SDK method · **Test** = unit mapping test · **Docs** = recorded here.

## Implemented resources

### Transactions (`client.transaction`)

| Operation | Method | Path | Impl | Test |
| --- | --- | --- | --- | --- |
| Initialize | POST | `/transaction/initialize` | yes | yes |
| Verify | GET | `/transaction/verify/:reference` | yes | yes |
| List | GET | `/transaction` | yes | yes |
| Fetch | GET | `/transaction/:id` | yes | yes |
| Charge authorization | POST | `/transaction/charge_authorization` | yes | yes |
| Timeline | GET | `/transaction/timeline/:id_or_reference` | yes | yes |
| Totals | GET | `/transaction/totals` | yes | yes |
| Export | GET | `/transaction/export` | yes | yes |
| Partial debit | POST | `/transaction/partial_debit` | yes | yes |

### Customers (`client.customer`)

| Operation | Method | Path | Impl | Test |
| --- | --- | --- | --- | --- |
| Create | POST | `/customer` | yes | yes |
| List | GET | `/customer` | yes | yes |
| Fetch | GET | `/customer/:email_or_code` | yes | yes |
| Update | PUT | `/customer/:code` | yes | yes |
| Validate | POST | `/customer/:code/identification` | yes | yes |
| Set risk action | POST | `/customer/set_risk_action` | yes | yes |
| Initialize authorization | POST | `/customer/authorization/initialize` | yes | yes |
| Verify authorization | GET | `/customer/authorization/verify/:reference` | yes | yes |
| Initialize direct debit | POST | `/customer/:id/initialize-direct-debit` | yes | yes |
| Activation charge | PUT | `/customer/:id/directdebit-activation-charge` | yes | yes |
| Mandate authorizations | GET | `/customer/:id/directdebit-mandate-authorizations` | yes | yes |
| Deactivate authorization | POST | `/customer/authorization/deactivate` | yes | yes |

### Charges (`client.charge`)

| Operation | Method | Path | Impl | Test |
| --- | --- | --- | --- | --- |
| Create | POST | `/charge` | yes | yes |
| Submit PIN/OTP/phone/birthday/address | POST | `/charge/submit_*` | yes | yes |
| Check pending | GET | `/charge/:reference` | yes | yes |

### Refunds (`client.refund`)

| Operation | Method | Path | Impl | Test |
| --- | --- | --- | --- | --- |
| Create | POST | `/refund` | yes | yes |
| Retry | POST | `/refund/retry_with_customer_details/:id` | yes | yes |
| List / Fetch | GET | `/refund`, `/refund/:id` | yes | yes |

### Transfer recipients (`client.transferRecipient`) / Transfers (`client.transfer`)

Full documented CRUD + bulk/finalize/verify coverage — see Milestone 3 implementation.

### Transaction splits (`client.split`)

| Operation | Method | Path | Impl | Test |
| --- | --- | --- | --- | --- |
| Create / List | POST/GET | `/split` | yes | yes |
| Fetch / Update | GET/PUT | `/split/:id` | yes | yes |
| Add / Remove subaccount | POST | `/split/:id/subaccount/add\|remove` | yes | yes |

### Subaccounts (`client.subaccount`)

| Operation | Method | Path | Impl | Test |
| --- | --- | --- | --- | --- |
| Create / List | POST/GET | `/subaccount` | yes | yes |
| Fetch / Update | GET/PUT | `/subaccount/:id_or_code` | yes | yes |

### Plans (`client.plan`) / Subscriptions (`client.subscription`)

| Resource | Coverage |
| --- | --- |
| Plan | create, list, fetch, update |
| Subscription | create, list, fetch, enable, disable, manage link, manage email |

### Products (`client.product`) / Pages (`client.page`) / Orders (`client.order`) / Storefronts (`client.storefront`)

| Resource | Coverage |
| --- | --- |
| Product | create, list, fetch, update |
| Page | create, list, fetch, update, check slug, add products |
| Order | create, list, fetch, product orders, validate |
| Storefront | create, list, fetch, update, remove, verify slug, orders, products, publish, duplicate |

### Payment requests (`client.paymentRequest`)

create, list, fetch, verify, notify, totals, finalize, update, archive

### Settlements (`client.settlement`)

list settlements, list settlement transactions

### Transfer control (`client.transferControl`)

balance, balance ledger, resend OTP, disable OTP, finalize disable OTP, enable OTP

### Bulk charges (`client.bulkCharge`)

initiate, list, fetch, fetch charges, pause, resume

### Integration (`client.integration`)

fetch/update payment session timeout

### Disputes (`client.dispute`)

list, fetch, transaction disputes, update, evidence, upload URL, resolve, export

### Verification (`client.verification`)

resolve account, validate account, resolve card BIN

### Miscellaneous (`client.miscellaneous`)

list banks, countries, AVS states

### Dedicated virtual accounts (`client.dedicatedVirtualAccount`)

create, assign, list, fetch, requery, deactivate, split, remove split, available providers

### Terminals (`client.terminal`) / Virtual terminals (`client.virtualTerminal`)

| Resource | Coverage |
| --- | --- |
| Terminal | send event, event status, presence, list, fetch, update, commission, decommission |
| Virtual terminal | create, list, fetch, update, deactivate, assign/unassign destination, add/remove split |

### Apple Pay (`client.applePay`)

register / list / unregister domain

### Direct debit (`client.directDebit`)

activation charge, list mandate authorizations  
(Docs live at `/docs/api/directdebit/`; hyphenated `/direct-debit/` 404s)

### Preauthorization (`client.preauthorization`)

initialize, capture, reserve, verify, release, list

## Not found / out of scope in public API docs

| Item | Status |
| --- | --- |
| `/docs/api/webhook/` | Not found (404) |
| `/docs/api/webhook-endpoint/` | Not found (404) |
| Capitec Pay as standalone API | Channel on Charge/Transaction, not a separate resource |
| Webhook signature verification | Milestone 6 (SDK utilities), not REST resource clients |

Webhook **event delivery verification** is implemented in Milestone 6; there is no documented public CRUD API for webhook endpoints in the pages audited above.
