# Shared

Types:

- <code><a href="./src/resources/shared.ts">Count</a></code>

# AuthSessions

Types:

- <code><a href="./src/resources/auth-sessions.ts">AuthSession</a></code>

Methods:

- <code title="post /auth-sessions">client.authSessions.<a href="./src/resources/auth-sessions.ts">create</a>({ ...params }) -> AuthSession</code>

# EndUsers

Types:

- <code><a href="./src/resources/end-users.ts">EndUser</a></code>
- <code><a href="./src/resources/end-users.ts">EndUserListResponse</a></code>
- <code><a href="./src/resources/end-users.ts">EndUserDeleteResponse</a></code>
- <code><a href="./src/resources/end-users.ts">EndUserPassthroughResponse</a></code>

Methods:

- <code title="post /end-users">client.endUsers.<a href="./src/resources/end-users.ts">create</a>({ ...params }) -> EndUser</code>
- <code title="get /end-users/{id}">client.endUsers.<a href="./src/resources/end-users.ts">retrieve</a>(id) -> EndUser</code>
- <code title="get /end-users">client.endUsers.<a href="./src/resources/end-users.ts">list</a>() -> EndUserListResponse</code>
- <code title="delete /end-users/{id}">client.endUsers.<a href="./src/resources/end-users.ts">delete</a>(id) -> EndUserDeleteResponse</code>
- <code title="post /end-users/{id}/passthrough/{integrationSlug}">client.endUsers.<a href="./src/resources/end-users.ts">passthrough</a>(integrationSlug, { ...params }) -> EndUserPassthroughResponse</code>

# Qbd

Types:

- <code><a href="./src/resources/qbd/qbd.ts">QbdHealthCheckResponse</a></code>

Methods:

- <code title="get /quickbooks-desktop/health-check">client.qbd.<a href="./src/resources/qbd/qbd.ts">healthCheck</a>({ ...params }) -> QbdHealthCheckResponse</code>

## AccountTaxLines

Types:

- <code><a href="./src/resources/qbd/account-tax-lines.ts">AccountTaxLine</a></code>
- <code><a href="./src/resources/qbd/account-tax-lines.ts">AccountTaxLineListResponse</a></code>

Methods:

- <code title="get /quickbooks-desktop/account-tax-lines">client.qbd.accountTaxLines.<a href="./src/resources/qbd/account-tax-lines.ts">list</a>({ ...params }) -> AccountTaxLineListResponse</code>

## Accounts

Types:

- <code><a href="./src/resources/qbd/accounts.ts">Account</a></code>
- <code><a href="./src/resources/qbd/accounts.ts">AccountListResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/accounts">client.qbd.accounts.<a href="./src/resources/qbd/accounts.ts">create</a>({ ...params }) -> Account</code>
- <code title="get /quickbooks-desktop/accounts/{id}">client.qbd.accounts.<a href="./src/resources/qbd/accounts.ts">retrieve</a>(id, { ...params }) -> Account</code>
- <code title="post /quickbooks-desktop/accounts/{id}">client.qbd.accounts.<a href="./src/resources/qbd/accounts.ts">update</a>(id, { ...params }) -> Account</code>
- <code title="get /quickbooks-desktop/accounts">client.qbd.accounts.<a href="./src/resources/qbd/accounts.ts">list</a>({ ...params }) -> AccountListResponse</code>
- <code title="get /quickbooks-desktop/accounts/count">client.qbd.accounts.<a href="./src/resources/qbd/accounts.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/accounts/{id}/set-custom-fields">client.qbd.accounts.<a href="./src/resources/qbd/accounts.ts">setCustomFields</a>(id, { ...params }) -> Account</code>

## BillCheckPayments

Types:

- <code><a href="./src/resources/qbd/bill-check-payments.ts">BillCheckPayment</a></code>
- <code><a href="./src/resources/qbd/bill-check-payments.ts">BillCheckPaymentDeleteResponse</a></code>
- <code><a href="./src/resources/qbd/bill-check-payments.ts">BillCheckPaymentVoidResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/bill-check-payments">client.qbd.billCheckPayments.<a href="./src/resources/qbd/bill-check-payments.ts">create</a>({ ...params }) -> BillCheckPayment</code>
- <code title="get /quickbooks-desktop/bill-check-payments/{id}">client.qbd.billCheckPayments.<a href="./src/resources/qbd/bill-check-payments.ts">retrieve</a>(id, { ...params }) -> BillCheckPayment</code>
- <code title="post /quickbooks-desktop/bill-check-payments/{id}">client.qbd.billCheckPayments.<a href="./src/resources/qbd/bill-check-payments.ts">update</a>(id, { ...params }) -> BillCheckPayment</code>
- <code title="get /quickbooks-desktop/bill-check-payments">client.qbd.billCheckPayments.<a href="./src/resources/qbd/bill-check-payments.ts">list</a>({ ...params }) -> BillCheckPaymentsCursorPage</code>
- <code title="delete /quickbooks-desktop/bill-check-payments/{id}">client.qbd.billCheckPayments.<a href="./src/resources/qbd/bill-check-payments.ts">delete</a>(id, { ...params }) -> BillCheckPaymentDeleteResponse</code>
- <code title="get /quickbooks-desktop/bill-check-payments/count">client.qbd.billCheckPayments.<a href="./src/resources/qbd/bill-check-payments.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/bill-check-payments/{id}/set-custom-fields">client.qbd.billCheckPayments.<a href="./src/resources/qbd/bill-check-payments.ts">setCustomFields</a>(id, { ...params }) -> BillCheckPayment</code>
- <code title="post /quickbooks-desktop/bill-check-payments/{id}/void">client.qbd.billCheckPayments.<a href="./src/resources/qbd/bill-check-payments.ts">void</a>(id, { ...params }) -> BillCheckPaymentVoidResponse</code>

## BillCreditCardPayments

Types:

- <code><a href="./src/resources/qbd/bill-credit-card-payments.ts">BillCreditCardPayment</a></code>
- <code><a href="./src/resources/qbd/bill-credit-card-payments.ts">BillCreditCardPaymentDeleteResponse</a></code>
- <code><a href="./src/resources/qbd/bill-credit-card-payments.ts">BillCreditCardPaymentVoidResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/bill-credit-card-payments">client.qbd.billCreditCardPayments.<a href="./src/resources/qbd/bill-credit-card-payments.ts">create</a>({ ...params }) -> BillCreditCardPayment</code>
- <code title="get /quickbooks-desktop/bill-credit-card-payments/{id}">client.qbd.billCreditCardPayments.<a href="./src/resources/qbd/bill-credit-card-payments.ts">retrieve</a>(id, { ...params }) -> BillCreditCardPayment</code>
- <code title="get /quickbooks-desktop/bill-credit-card-payments">client.qbd.billCreditCardPayments.<a href="./src/resources/qbd/bill-credit-card-payments.ts">list</a>({ ...params }) -> BillCreditCardPaymentsCursorPage</code>
- <code title="delete /quickbooks-desktop/bill-credit-card-payments/{id}">client.qbd.billCreditCardPayments.<a href="./src/resources/qbd/bill-credit-card-payments.ts">delete</a>(id, { ...params }) -> BillCreditCardPaymentDeleteResponse</code>
- <code title="get /quickbooks-desktop/bill-credit-card-payments/count">client.qbd.billCreditCardPayments.<a href="./src/resources/qbd/bill-credit-card-payments.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/bill-credit-card-payments/{id}/set-custom-fields">client.qbd.billCreditCardPayments.<a href="./src/resources/qbd/bill-credit-card-payments.ts">setCustomFields</a>(id, { ...params }) -> BillCreditCardPayment</code>
- <code title="post /quickbooks-desktop/bill-credit-card-payments/{id}/void">client.qbd.billCreditCardPayments.<a href="./src/resources/qbd/bill-credit-card-payments.ts">void</a>(id, { ...params }) -> BillCreditCardPaymentVoidResponse</code>

## Bills

Types:

- <code><a href="./src/resources/qbd/bills.ts">Bill</a></code>
- <code><a href="./src/resources/qbd/bills.ts">BillDeleteResponse</a></code>
- <code><a href="./src/resources/qbd/bills.ts">BillVoidResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/bills">client.qbd.bills.<a href="./src/resources/qbd/bills.ts">create</a>({ ...params }) -> Bill</code>
- <code title="get /quickbooks-desktop/bills/{id}">client.qbd.bills.<a href="./src/resources/qbd/bills.ts">retrieve</a>(id, { ...params }) -> Bill</code>
- <code title="post /quickbooks-desktop/bills/{id}">client.qbd.bills.<a href="./src/resources/qbd/bills.ts">update</a>(id, { ...params }) -> Bill</code>
- <code title="get /quickbooks-desktop/bills">client.qbd.bills.<a href="./src/resources/qbd/bills.ts">list</a>({ ...params }) -> BillsCursorPage</code>
- <code title="delete /quickbooks-desktop/bills/{id}">client.qbd.bills.<a href="./src/resources/qbd/bills.ts">delete</a>(id, { ...params }) -> BillDeleteResponse</code>
- <code title="get /quickbooks-desktop/bills/count">client.qbd.bills.<a href="./src/resources/qbd/bills.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/bills/{id}/set-custom-fields">client.qbd.bills.<a href="./src/resources/qbd/bills.ts">setCustomFields</a>(id, { ...params }) -> Bill</code>
- <code title="post /quickbooks-desktop/bills/{id}/void">client.qbd.bills.<a href="./src/resources/qbd/bills.ts">void</a>(id, { ...params }) -> BillVoidResponse</code>

## BillsToPay

Types:

- <code><a href="./src/resources/qbd/bills-to-pay.ts">BillToPay</a></code>
- <code><a href="./src/resources/qbd/bills-to-pay.ts">BillsToPayListResponse</a></code>

Methods:

- <code title="get /quickbooks-desktop/bills-to-pay">client.qbd.billsToPay.<a href="./src/resources/qbd/bills-to-pay.ts">list</a>({ ...params }) -> BillsToPayListResponse</code>
- <code title="get /quickbooks-desktop/bills-to-pay/count">client.qbd.billsToPay.<a href="./src/resources/qbd/bills-to-pay.ts">count</a>({ ...params }) -> Count</code>

## BuildAssemblies

Types:

- <code><a href="./src/resources/qbd/build-assemblies.ts">BuildAssembly</a></code>
- <code><a href="./src/resources/qbd/build-assemblies.ts">BuildAssemblyDeleteResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/build-assemblies">client.qbd.buildAssemblies.<a href="./src/resources/qbd/build-assemblies.ts">create</a>({ ...params }) -> BuildAssembly</code>
- <code title="get /quickbooks-desktop/build-assemblies/{id}">client.qbd.buildAssemblies.<a href="./src/resources/qbd/build-assemblies.ts">retrieve</a>(id, { ...params }) -> BuildAssembly</code>
- <code title="post /quickbooks-desktop/build-assemblies/{id}">client.qbd.buildAssemblies.<a href="./src/resources/qbd/build-assemblies.ts">update</a>(id, { ...params }) -> BuildAssembly</code>
- <code title="get /quickbooks-desktop/build-assemblies">client.qbd.buildAssemblies.<a href="./src/resources/qbd/build-assemblies.ts">list</a>({ ...params }) -> BuildAssembliesCursorPage</code>
- <code title="delete /quickbooks-desktop/build-assemblies/{id}">client.qbd.buildAssemblies.<a href="./src/resources/qbd/build-assemblies.ts">delete</a>(id, { ...params }) -> BuildAssemblyDeleteResponse</code>
- <code title="get /quickbooks-desktop/build-assemblies/count">client.qbd.buildAssemblies.<a href="./src/resources/qbd/build-assemblies.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/build-assemblies/{id}/set-custom-fields">client.qbd.buildAssemblies.<a href="./src/resources/qbd/build-assemblies.ts">setCustomFields</a>(id, { ...params }) -> BuildAssembly</code>

## Checks

Types:

- <code><a href="./src/resources/qbd/checks.ts">Check</a></code>
- <code><a href="./src/resources/qbd/checks.ts">CheckDeleteResponse</a></code>
- <code><a href="./src/resources/qbd/checks.ts">CheckVoidResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/checks">client.qbd.checks.<a href="./src/resources/qbd/checks.ts">create</a>({ ...params }) -> Check</code>
- <code title="get /quickbooks-desktop/checks/{id}">client.qbd.checks.<a href="./src/resources/qbd/checks.ts">retrieve</a>(id, { ...params }) -> Check</code>
- <code title="post /quickbooks-desktop/checks/{id}">client.qbd.checks.<a href="./src/resources/qbd/checks.ts">update</a>(id, { ...params }) -> Check</code>
- <code title="get /quickbooks-desktop/checks">client.qbd.checks.<a href="./src/resources/qbd/checks.ts">list</a>({ ...params }) -> ChecksCursorPage</code>
- <code title="delete /quickbooks-desktop/checks/{id}">client.qbd.checks.<a href="./src/resources/qbd/checks.ts">delete</a>(id, { ...params }) -> CheckDeleteResponse</code>
- <code title="get /quickbooks-desktop/checks/count">client.qbd.checks.<a href="./src/resources/qbd/checks.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/checks/{id}/set-custom-fields">client.qbd.checks.<a href="./src/resources/qbd/checks.ts">setCustomFields</a>(id, { ...params }) -> Check</code>
- <code title="post /quickbooks-desktop/checks/{id}/void">client.qbd.checks.<a href="./src/resources/qbd/checks.ts">void</a>(id, { ...params }) -> CheckVoidResponse</code>

## Classes

Types:

- <code><a href="./src/resources/qbd/classes.ts">Class</a></code>
- <code><a href="./src/resources/qbd/classes.ts">ClassListResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/classes">client.qbd.classes.<a href="./src/resources/qbd/classes.ts">create</a>({ ...params }) -> Class</code>
- <code title="get /quickbooks-desktop/classes/{id}">client.qbd.classes.<a href="./src/resources/qbd/classes.ts">retrieve</a>(id, { ...params }) -> Class</code>
- <code title="post /quickbooks-desktop/classes/{id}">client.qbd.classes.<a href="./src/resources/qbd/classes.ts">update</a>(id, { ...params }) -> Class</code>
- <code title="get /quickbooks-desktop/classes">client.qbd.classes.<a href="./src/resources/qbd/classes.ts">list</a>({ ...params }) -> ClassListResponse</code>
- <code title="get /quickbooks-desktop/classes/count">client.qbd.classes.<a href="./src/resources/qbd/classes.ts">count</a>({ ...params }) -> Count</code>

## Company

Types:

- <code><a href="./src/resources/qbd/company.ts">Company</a></code>

Methods:

- <code title="get /quickbooks-desktop/company">client.qbd.company.<a href="./src/resources/qbd/company.ts">retrieve</a>({ ...params }) -> Company</code>

## CreditCardCharges

Types:

- <code><a href="./src/resources/qbd/credit-card-charges.ts">CreditCardCharge</a></code>
- <code><a href="./src/resources/qbd/credit-card-charges.ts">CreditCardChargeDeleteResponse</a></code>
- <code><a href="./src/resources/qbd/credit-card-charges.ts">CreditCardChargeVoidResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/credit-card-charges">client.qbd.creditCardCharges.<a href="./src/resources/qbd/credit-card-charges.ts">create</a>({ ...params }) -> CreditCardCharge</code>
- <code title="get /quickbooks-desktop/credit-card-charges/{id}">client.qbd.creditCardCharges.<a href="./src/resources/qbd/credit-card-charges.ts">retrieve</a>(id, { ...params }) -> CreditCardCharge</code>
- <code title="post /quickbooks-desktop/credit-card-charges/{id}">client.qbd.creditCardCharges.<a href="./src/resources/qbd/credit-card-charges.ts">update</a>(id, { ...params }) -> CreditCardCharge</code>
- <code title="get /quickbooks-desktop/credit-card-charges">client.qbd.creditCardCharges.<a href="./src/resources/qbd/credit-card-charges.ts">list</a>({ ...params }) -> CreditCardChargesCursorPage</code>
- <code title="delete /quickbooks-desktop/credit-card-charges/{id}">client.qbd.creditCardCharges.<a href="./src/resources/qbd/credit-card-charges.ts">delete</a>(id, { ...params }) -> CreditCardChargeDeleteResponse</code>
- <code title="get /quickbooks-desktop/credit-card-charges/count">client.qbd.creditCardCharges.<a href="./src/resources/qbd/credit-card-charges.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/credit-card-charges/{id}/set-custom-fields">client.qbd.creditCardCharges.<a href="./src/resources/qbd/credit-card-charges.ts">setCustomFields</a>(id, { ...params }) -> CreditCardCharge</code>
- <code title="post /quickbooks-desktop/credit-card-charges/{id}/void">client.qbd.creditCardCharges.<a href="./src/resources/qbd/credit-card-charges.ts">void</a>(id, { ...params }) -> CreditCardChargeVoidResponse</code>

## CreditCardCredits

Types:

- <code><a href="./src/resources/qbd/credit-card-credits.ts">CreditCardCredit</a></code>
- <code><a href="./src/resources/qbd/credit-card-credits.ts">CreditCardCreditDeleteResponse</a></code>
- <code><a href="./src/resources/qbd/credit-card-credits.ts">CreditCardCreditVoidResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/credit-card-credits">client.qbd.creditCardCredits.<a href="./src/resources/qbd/credit-card-credits.ts">create</a>({ ...params }) -> CreditCardCredit</code>
- <code title="get /quickbooks-desktop/credit-card-credits/{id}">client.qbd.creditCardCredits.<a href="./src/resources/qbd/credit-card-credits.ts">retrieve</a>(id, { ...params }) -> CreditCardCredit</code>
- <code title="post /quickbooks-desktop/credit-card-credits/{id}">client.qbd.creditCardCredits.<a href="./src/resources/qbd/credit-card-credits.ts">update</a>(id, { ...params }) -> CreditCardCredit</code>
- <code title="get /quickbooks-desktop/credit-card-credits">client.qbd.creditCardCredits.<a href="./src/resources/qbd/credit-card-credits.ts">list</a>({ ...params }) -> CreditCardCreditsCursorPage</code>
- <code title="delete /quickbooks-desktop/credit-card-credits/{id}">client.qbd.creditCardCredits.<a href="./src/resources/qbd/credit-card-credits.ts">delete</a>(id, { ...params }) -> CreditCardCreditDeleteResponse</code>
- <code title="get /quickbooks-desktop/credit-card-credits/count">client.qbd.creditCardCredits.<a href="./src/resources/qbd/credit-card-credits.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/credit-card-credits/{id}/set-custom-fields">client.qbd.creditCardCredits.<a href="./src/resources/qbd/credit-card-credits.ts">setCustomFields</a>(id, { ...params }) -> CreditCardCredit</code>
- <code title="post /quickbooks-desktop/credit-card-credits/{id}/void">client.qbd.creditCardCredits.<a href="./src/resources/qbd/credit-card-credits.ts">void</a>(id, { ...params }) -> CreditCardCreditVoidResponse</code>

## CreditCardRefunds

Types:

- <code><a href="./src/resources/qbd/credit-card-refunds.ts">CreditCardRefund</a></code>
- <code><a href="./src/resources/qbd/credit-card-refunds.ts">CreditCardRefundDeleteResponse</a></code>
- <code><a href="./src/resources/qbd/credit-card-refunds.ts">CreditCardRefundVoidResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/credit-card-refunds">client.qbd.creditCardRefunds.<a href="./src/resources/qbd/credit-card-refunds.ts">create</a>({ ...params }) -> CreditCardRefund</code>
- <code title="get /quickbooks-desktop/credit-card-refunds/{id}">client.qbd.creditCardRefunds.<a href="./src/resources/qbd/credit-card-refunds.ts">retrieve</a>(id, { ...params }) -> CreditCardRefund</code>
- <code title="get /quickbooks-desktop/credit-card-refunds">client.qbd.creditCardRefunds.<a href="./src/resources/qbd/credit-card-refunds.ts">list</a>({ ...params }) -> CreditCardRefundsCursorPage</code>
- <code title="delete /quickbooks-desktop/credit-card-refunds/{id}">client.qbd.creditCardRefunds.<a href="./src/resources/qbd/credit-card-refunds.ts">delete</a>(id, { ...params }) -> CreditCardRefundDeleteResponse</code>
- <code title="get /quickbooks-desktop/credit-card-refunds/count">client.qbd.creditCardRefunds.<a href="./src/resources/qbd/credit-card-refunds.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/credit-card-refunds/{id}/set-custom-fields">client.qbd.creditCardRefunds.<a href="./src/resources/qbd/credit-card-refunds.ts">setCustomFields</a>(id, { ...params }) -> CreditCardRefund</code>
- <code title="post /quickbooks-desktop/credit-card-refunds/{id}/void">client.qbd.creditCardRefunds.<a href="./src/resources/qbd/credit-card-refunds.ts">void</a>(id, { ...params }) -> CreditCardRefundVoidResponse</code>

## CreditMemos

Types:

- <code><a href="./src/resources/qbd/credit-memos.ts">CreditMemo</a></code>
- <code><a href="./src/resources/qbd/credit-memos.ts">CreditMemoDeleteResponse</a></code>
- <code><a href="./src/resources/qbd/credit-memos.ts">CreditMemoVoidResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/credit-memos">client.qbd.creditMemos.<a href="./src/resources/qbd/credit-memos.ts">create</a>({ ...params }) -> CreditMemo</code>
- <code title="get /quickbooks-desktop/credit-memos/{id}">client.qbd.creditMemos.<a href="./src/resources/qbd/credit-memos.ts">retrieve</a>(id, { ...params }) -> CreditMemo</code>
- <code title="post /quickbooks-desktop/credit-memos/{id}">client.qbd.creditMemos.<a href="./src/resources/qbd/credit-memos.ts">update</a>(id, { ...params }) -> CreditMemo</code>
- <code title="get /quickbooks-desktop/credit-memos">client.qbd.creditMemos.<a href="./src/resources/qbd/credit-memos.ts">list</a>({ ...params }) -> CreditMemosCursorPage</code>
- <code title="delete /quickbooks-desktop/credit-memos/{id}">client.qbd.creditMemos.<a href="./src/resources/qbd/credit-memos.ts">delete</a>(id, { ...params }) -> CreditMemoDeleteResponse</code>
- <code title="get /quickbooks-desktop/credit-memos/count">client.qbd.creditMemos.<a href="./src/resources/qbd/credit-memos.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/credit-memos/{id}/set-custom-fields">client.qbd.creditMemos.<a href="./src/resources/qbd/credit-memos.ts">setCustomFields</a>(id, { ...params }) -> CreditMemo</code>
- <code title="post /quickbooks-desktop/credit-memos/{id}/void">client.qbd.creditMemos.<a href="./src/resources/qbd/credit-memos.ts">void</a>(id, { ...params }) -> CreditMemoVoidResponse</code>

## Currencies

Types:

- <code><a href="./src/resources/qbd/currencies.ts">Currency</a></code>
- <code><a href="./src/resources/qbd/currencies.ts">CurrencyListResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/currencies">client.qbd.currencies.<a href="./src/resources/qbd/currencies.ts">create</a>({ ...params }) -> Currency</code>
- <code title="get /quickbooks-desktop/currencies/{id}">client.qbd.currencies.<a href="./src/resources/qbd/currencies.ts">retrieve</a>(id, { ...params }) -> Currency</code>
- <code title="post /quickbooks-desktop/currencies/{id}">client.qbd.currencies.<a href="./src/resources/qbd/currencies.ts">update</a>(id, { ...params }) -> Currency</code>
- <code title="get /quickbooks-desktop/currencies">client.qbd.currencies.<a href="./src/resources/qbd/currencies.ts">list</a>({ ...params }) -> CurrencyListResponse</code>
- <code title="get /quickbooks-desktop/currencies/count">client.qbd.currencies.<a href="./src/resources/qbd/currencies.ts">count</a>({ ...params }) -> Count</code>

## CustomFieldDefinitions

Types:

- <code><a href="./src/resources/qbd/custom-field-definitions.ts">CustomFieldDefinition</a></code>
- <code><a href="./src/resources/qbd/custom-field-definitions.ts">CustomFieldDefinitionListResponse</a></code>
- <code><a href="./src/resources/qbd/custom-field-definitions.ts">CustomFieldDefinitionDeleteResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/custom-field-definitions">client.qbd.customFieldDefinitions.<a href="./src/resources/qbd/custom-field-definitions.ts">create</a>({ ...params }) -> CustomFieldDefinition</code>
- <code title="post /quickbooks-desktop/custom-field-definitions/{id}">client.qbd.customFieldDefinitions.<a href="./src/resources/qbd/custom-field-definitions.ts">update</a>(id, { ...params }) -> CustomFieldDefinition</code>
- <code title="get /quickbooks-desktop/custom-field-definitions">client.qbd.customFieldDefinitions.<a href="./src/resources/qbd/custom-field-definitions.ts">list</a>({ ...params }) -> CustomFieldDefinitionListResponse</code>
- <code title="delete /quickbooks-desktop/custom-field-definitions/{id}">client.qbd.customFieldDefinitions.<a href="./src/resources/qbd/custom-field-definitions.ts">delete</a>(id, { ...params }) -> CustomFieldDefinitionDeleteResponse</code>
- <code title="get /quickbooks-desktop/custom-field-definitions/count">client.qbd.customFieldDefinitions.<a href="./src/resources/qbd/custom-field-definitions.ts">count</a>({ ...params }) -> Count</code>

## CustomerTypes

Types:

- <code><a href="./src/resources/qbd/customer-types.ts">CustomerType</a></code>
- <code><a href="./src/resources/qbd/customer-types.ts">CustomerTypeListResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/customer-types">client.qbd.customerTypes.<a href="./src/resources/qbd/customer-types.ts">create</a>({ ...params }) -> CustomerType</code>
- <code title="get /quickbooks-desktop/customer-types/{id}">client.qbd.customerTypes.<a href="./src/resources/qbd/customer-types.ts">retrieve</a>(id, { ...params }) -> CustomerType</code>
- <code title="get /quickbooks-desktop/customer-types">client.qbd.customerTypes.<a href="./src/resources/qbd/customer-types.ts">list</a>({ ...params }) -> CustomerTypeListResponse</code>
- <code title="get /quickbooks-desktop/customer-types/count">client.qbd.customerTypes.<a href="./src/resources/qbd/customer-types.ts">count</a>({ ...params }) -> Count</code>

## Customers

Types:

- <code><a href="./src/resources/qbd/customers.ts">Customer</a></code>

Methods:

- <code title="post /quickbooks-desktop/customers">client.qbd.customers.<a href="./src/resources/qbd/customers.ts">create</a>({ ...params }) -> Customer</code>
- <code title="get /quickbooks-desktop/customers/{id}">client.qbd.customers.<a href="./src/resources/qbd/customers.ts">retrieve</a>(id, { ...params }) -> Customer</code>
- <code title="post /quickbooks-desktop/customers/{id}">client.qbd.customers.<a href="./src/resources/qbd/customers.ts">update</a>(id, { ...params }) -> Customer</code>
- <code title="get /quickbooks-desktop/customers">client.qbd.customers.<a href="./src/resources/qbd/customers.ts">list</a>({ ...params }) -> CustomersCursorPage</code>
- <code title="get /quickbooks-desktop/customers/count">client.qbd.customers.<a href="./src/resources/qbd/customers.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/customers/{id}/set-custom-fields">client.qbd.customers.<a href="./src/resources/qbd/customers.ts">setCustomFields</a>(id, { ...params }) -> Customer</code>

## DateDrivenTerms

Types:

- <code><a href="./src/resources/qbd/date-driven-terms.ts">DateDrivenTerm</a></code>
- <code><a href="./src/resources/qbd/date-driven-terms.ts">DateDrivenTermListResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/date-driven-terms">client.qbd.dateDrivenTerms.<a href="./src/resources/qbd/date-driven-terms.ts">create</a>({ ...params }) -> DateDrivenTerm</code>
- <code title="get /quickbooks-desktop/date-driven-terms/{id}">client.qbd.dateDrivenTerms.<a href="./src/resources/qbd/date-driven-terms.ts">retrieve</a>(id, { ...params }) -> DateDrivenTerm</code>
- <code title="get /quickbooks-desktop/date-driven-terms">client.qbd.dateDrivenTerms.<a href="./src/resources/qbd/date-driven-terms.ts">list</a>({ ...params }) -> DateDrivenTermListResponse</code>
- <code title="get /quickbooks-desktop/date-driven-terms/count">client.qbd.dateDrivenTerms.<a href="./src/resources/qbd/date-driven-terms.ts">count</a>({ ...params }) -> Count</code>

## DeletedListObjects

Types:

- <code><a href="./src/resources/qbd/deleted-list-objects.ts">DeletedListObject</a></code>
- <code><a href="./src/resources/qbd/deleted-list-objects.ts">DeletedListObjectListResponse</a></code>

Methods:

- <code title="get /quickbooks-desktop/deleted-list-objects">client.qbd.deletedListObjects.<a href="./src/resources/qbd/deleted-list-objects.ts">list</a>({ ...params }) -> DeletedListObjectListResponse</code>
- <code title="get /quickbooks-desktop/deleted-list-objects/count">client.qbd.deletedListObjects.<a href="./src/resources/qbd/deleted-list-objects.ts">count</a>({ ...params }) -> Count</code>

## DeletedTransactions

Types:

- <code><a href="./src/resources/qbd/deleted-transactions.ts">DeletedTransaction</a></code>
- <code><a href="./src/resources/qbd/deleted-transactions.ts">DeletedTransactionListResponse</a></code>

Methods:

- <code title="get /quickbooks-desktop/deleted-transactions">client.qbd.deletedTransactions.<a href="./src/resources/qbd/deleted-transactions.ts">list</a>({ ...params }) -> DeletedTransactionListResponse</code>
- <code title="get /quickbooks-desktop/deleted-transactions/count">client.qbd.deletedTransactions.<a href="./src/resources/qbd/deleted-transactions.ts">count</a>({ ...params }) -> Count</code>

## Deposits

Types:

- <code><a href="./src/resources/qbd/deposits.ts">Deposit</a></code>
- <code><a href="./src/resources/qbd/deposits.ts">DepositDeleteResponse</a></code>
- <code><a href="./src/resources/qbd/deposits.ts">DepositVoidResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/deposits">client.qbd.deposits.<a href="./src/resources/qbd/deposits.ts">create</a>({ ...params }) -> Deposit</code>
- <code title="get /quickbooks-desktop/deposits/{id}">client.qbd.deposits.<a href="./src/resources/qbd/deposits.ts">retrieve</a>(id, { ...params }) -> Deposit</code>
- <code title="post /quickbooks-desktop/deposits/{id}">client.qbd.deposits.<a href="./src/resources/qbd/deposits.ts">update</a>(id, { ...params }) -> Deposit</code>
- <code title="get /quickbooks-desktop/deposits">client.qbd.deposits.<a href="./src/resources/qbd/deposits.ts">list</a>({ ...params }) -> DepositsCursorPage</code>
- <code title="delete /quickbooks-desktop/deposits/{id}">client.qbd.deposits.<a href="./src/resources/qbd/deposits.ts">delete</a>(id, { ...params }) -> DepositDeleteResponse</code>
- <code title="get /quickbooks-desktop/deposits/count">client.qbd.deposits.<a href="./src/resources/qbd/deposits.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/deposits/{id}/set-custom-fields">client.qbd.deposits.<a href="./src/resources/qbd/deposits.ts">setCustomFields</a>(id, { ...params }) -> Deposit</code>
- <code title="post /quickbooks-desktop/deposits/{id}/void">client.qbd.deposits.<a href="./src/resources/qbd/deposits.ts">void</a>(id, { ...params }) -> DepositVoidResponse</code>

## DiscountItems

Types:

- <code><a href="./src/resources/qbd/discount-items.ts">DiscountItem</a></code>

Methods:

- <code title="post /quickbooks-desktop/discount-items">client.qbd.discountItems.<a href="./src/resources/qbd/discount-items.ts">create</a>({ ...params }) -> DiscountItem</code>
- <code title="get /quickbooks-desktop/discount-items/{id}">client.qbd.discountItems.<a href="./src/resources/qbd/discount-items.ts">retrieve</a>(id, { ...params }) -> DiscountItem</code>
- <code title="post /quickbooks-desktop/discount-items/{id}">client.qbd.discountItems.<a href="./src/resources/qbd/discount-items.ts">update</a>(id, { ...params }) -> DiscountItem</code>
- <code title="get /quickbooks-desktop/discount-items">client.qbd.discountItems.<a href="./src/resources/qbd/discount-items.ts">list</a>({ ...params }) -> DiscountItemsCursorPage</code>
- <code title="get /quickbooks-desktop/discount-items/count">client.qbd.discountItems.<a href="./src/resources/qbd/discount-items.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/discount-items/{id}/set-custom-fields">client.qbd.discountItems.<a href="./src/resources/qbd/discount-items.ts">setCustomFields</a>(id, { ...params }) -> DiscountItem</code>

## Employees

Types:

- <code><a href="./src/resources/qbd/employees.ts">Employee</a></code>
- <code><a href="./src/resources/qbd/employees.ts">EmployeeListResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/employees">client.qbd.employees.<a href="./src/resources/qbd/employees.ts">create</a>({ ...params }) -> Employee</code>
- <code title="get /quickbooks-desktop/employees/{id}">client.qbd.employees.<a href="./src/resources/qbd/employees.ts">retrieve</a>(id, { ...params }) -> Employee</code>
- <code title="post /quickbooks-desktop/employees/{id}">client.qbd.employees.<a href="./src/resources/qbd/employees.ts">update</a>(id, { ...params }) -> Employee</code>
- <code title="get /quickbooks-desktop/employees">client.qbd.employees.<a href="./src/resources/qbd/employees.ts">list</a>({ ...params }) -> EmployeeListResponse</code>
- <code title="get /quickbooks-desktop/employees/count">client.qbd.employees.<a href="./src/resources/qbd/employees.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/employees/{id}/set-custom-fields">client.qbd.employees.<a href="./src/resources/qbd/employees.ts">setCustomFields</a>(id, { ...params }) -> Employee</code>

## Estimates

Types:

- <code><a href="./src/resources/qbd/estimates.ts">Estimate</a></code>
- <code><a href="./src/resources/qbd/estimates.ts">EstimateDeleteResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/estimates">client.qbd.estimates.<a href="./src/resources/qbd/estimates.ts">create</a>({ ...params }) -> Estimate</code>
- <code title="get /quickbooks-desktop/estimates/{id}">client.qbd.estimates.<a href="./src/resources/qbd/estimates.ts">retrieve</a>(id, { ...params }) -> Estimate</code>
- <code title="post /quickbooks-desktop/estimates/{id}">client.qbd.estimates.<a href="./src/resources/qbd/estimates.ts">update</a>(id, { ...params }) -> Estimate</code>
- <code title="get /quickbooks-desktop/estimates">client.qbd.estimates.<a href="./src/resources/qbd/estimates.ts">list</a>({ ...params }) -> EstimatesCursorPage</code>
- <code title="delete /quickbooks-desktop/estimates/{id}">client.qbd.estimates.<a href="./src/resources/qbd/estimates.ts">delete</a>(id, { ...params }) -> EstimateDeleteResponse</code>
- <code title="get /quickbooks-desktop/estimates/count">client.qbd.estimates.<a href="./src/resources/qbd/estimates.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/estimates/{id}/set-custom-fields">client.qbd.estimates.<a href="./src/resources/qbd/estimates.ts">setCustomFields</a>(id, { ...params }) -> Estimate</code>

## InventoryAdjustments

Types:

- <code><a href="./src/resources/qbd/inventory-adjustments.ts">InventoryAdjustment</a></code>
- <code><a href="./src/resources/qbd/inventory-adjustments.ts">InventoryAdjustmentListResponse</a></code>
- <code><a href="./src/resources/qbd/inventory-adjustments.ts">InventoryAdjustmentDeleteResponse</a></code>
- <code><a href="./src/resources/qbd/inventory-adjustments.ts">InventoryAdjustmentVoidResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/inventory-adjustments">client.qbd.inventoryAdjustments.<a href="./src/resources/qbd/inventory-adjustments.ts">create</a>({ ...params }) -> InventoryAdjustment</code>
- <code title="get /quickbooks-desktop/inventory-adjustments/{id}">client.qbd.inventoryAdjustments.<a href="./src/resources/qbd/inventory-adjustments.ts">retrieve</a>(id, { ...params }) -> InventoryAdjustment</code>
- <code title="post /quickbooks-desktop/inventory-adjustments/{id}">client.qbd.inventoryAdjustments.<a href="./src/resources/qbd/inventory-adjustments.ts">update</a>(id, { ...params }) -> InventoryAdjustment</code>
- <code title="get /quickbooks-desktop/inventory-adjustments">client.qbd.inventoryAdjustments.<a href="./src/resources/qbd/inventory-adjustments.ts">list</a>({ ...params }) -> InventoryAdjustmentListResponse</code>
- <code title="delete /quickbooks-desktop/inventory-adjustments/{id}">client.qbd.inventoryAdjustments.<a href="./src/resources/qbd/inventory-adjustments.ts">delete</a>(id, { ...params }) -> InventoryAdjustmentDeleteResponse</code>
- <code title="get /quickbooks-desktop/inventory-adjustments/count">client.qbd.inventoryAdjustments.<a href="./src/resources/qbd/inventory-adjustments.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/inventory-adjustments/{id}/set-custom-fields">client.qbd.inventoryAdjustments.<a href="./src/resources/qbd/inventory-adjustments.ts">setCustomFields</a>(id, { ...params }) -> InventoryAdjustment</code>
- <code title="post /quickbooks-desktop/inventory-adjustments/{id}/void">client.qbd.inventoryAdjustments.<a href="./src/resources/qbd/inventory-adjustments.ts">void</a>(id, { ...params }) -> InventoryAdjustmentVoidResponse</code>

## InventoryAssemblyItems

Types:

- <code><a href="./src/resources/qbd/inventory-assembly-items.ts">InventoryAssemblyItem</a></code>

Methods:

- <code title="post /quickbooks-desktop/inventory-assembly-items">client.qbd.inventoryAssemblyItems.<a href="./src/resources/qbd/inventory-assembly-items.ts">create</a>({ ...params }) -> InventoryAssemblyItem</code>
- <code title="get /quickbooks-desktop/inventory-assembly-items/{id}">client.qbd.inventoryAssemblyItems.<a href="./src/resources/qbd/inventory-assembly-items.ts">retrieve</a>(id, { ...params }) -> InventoryAssemblyItem</code>
- <code title="post /quickbooks-desktop/inventory-assembly-items/{id}">client.qbd.inventoryAssemblyItems.<a href="./src/resources/qbd/inventory-assembly-items.ts">update</a>(id, { ...params }) -> InventoryAssemblyItem</code>
- <code title="get /quickbooks-desktop/inventory-assembly-items">client.qbd.inventoryAssemblyItems.<a href="./src/resources/qbd/inventory-assembly-items.ts">list</a>({ ...params }) -> InventoryAssemblyItemsCursorPage</code>
- <code title="get /quickbooks-desktop/inventory-assembly-items/count">client.qbd.inventoryAssemblyItems.<a href="./src/resources/qbd/inventory-assembly-items.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/inventory-assembly-items/{id}/set-custom-fields">client.qbd.inventoryAssemblyItems.<a href="./src/resources/qbd/inventory-assembly-items.ts">setCustomFields</a>(id, { ...params }) -> InventoryAssemblyItem</code>

## InventoryItems

Types:

- <code><a href="./src/resources/qbd/inventory-items.ts">InventoryItem</a></code>

Methods:

- <code title="post /quickbooks-desktop/inventory-items">client.qbd.inventoryItems.<a href="./src/resources/qbd/inventory-items.ts">create</a>({ ...params }) -> InventoryItem</code>
- <code title="get /quickbooks-desktop/inventory-items/{id}">client.qbd.inventoryItems.<a href="./src/resources/qbd/inventory-items.ts">retrieve</a>(id, { ...params }) -> InventoryItem</code>
- <code title="post /quickbooks-desktop/inventory-items/{id}">client.qbd.inventoryItems.<a href="./src/resources/qbd/inventory-items.ts">update</a>(id, { ...params }) -> InventoryItem</code>
- <code title="get /quickbooks-desktop/inventory-items">client.qbd.inventoryItems.<a href="./src/resources/qbd/inventory-items.ts">list</a>({ ...params }) -> InventoryItemsCursorPage</code>
- <code title="get /quickbooks-desktop/inventory-items/count">client.qbd.inventoryItems.<a href="./src/resources/qbd/inventory-items.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/inventory-items/{id}/set-custom-fields">client.qbd.inventoryItems.<a href="./src/resources/qbd/inventory-items.ts">setCustomFields</a>(id, { ...params }) -> InventoryItem</code>

## InventorySites

Types:

- <code><a href="./src/resources/qbd/inventory-sites.ts">InventorySite</a></code>
- <code><a href="./src/resources/qbd/inventory-sites.ts">InventorySiteListResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/inventory-sites">client.qbd.inventorySites.<a href="./src/resources/qbd/inventory-sites.ts">create</a>({ ...params }) -> InventorySite</code>
- <code title="get /quickbooks-desktop/inventory-sites/{id}">client.qbd.inventorySites.<a href="./src/resources/qbd/inventory-sites.ts">retrieve</a>(id, { ...params }) -> InventorySite</code>
- <code title="post /quickbooks-desktop/inventory-sites/{id}">client.qbd.inventorySites.<a href="./src/resources/qbd/inventory-sites.ts">update</a>(id, { ...params }) -> InventorySite</code>
- <code title="get /quickbooks-desktop/inventory-sites">client.qbd.inventorySites.<a href="./src/resources/qbd/inventory-sites.ts">list</a>({ ...params }) -> InventorySiteListResponse</code>
- <code title="get /quickbooks-desktop/inventory-sites/count">client.qbd.inventorySites.<a href="./src/resources/qbd/inventory-sites.ts">count</a>({ ...params }) -> Count</code>

## Invoices

Types:

- <code><a href="./src/resources/qbd/invoices.ts">Invoice</a></code>
- <code><a href="./src/resources/qbd/invoices.ts">InvoiceDeleteResponse</a></code>
- <code><a href="./src/resources/qbd/invoices.ts">InvoiceVoidResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/invoices">client.qbd.invoices.<a href="./src/resources/qbd/invoices.ts">create</a>({ ...params }) -> Invoice</code>
- <code title="get /quickbooks-desktop/invoices/{id}">client.qbd.invoices.<a href="./src/resources/qbd/invoices.ts">retrieve</a>(id, { ...params }) -> Invoice</code>
- <code title="post /quickbooks-desktop/invoices/{id}">client.qbd.invoices.<a href="./src/resources/qbd/invoices.ts">update</a>(id, { ...params }) -> Invoice</code>
- <code title="get /quickbooks-desktop/invoices">client.qbd.invoices.<a href="./src/resources/qbd/invoices.ts">list</a>({ ...params }) -> InvoicesCursorPage</code>
- <code title="delete /quickbooks-desktop/invoices/{id}">client.qbd.invoices.<a href="./src/resources/qbd/invoices.ts">delete</a>(id, { ...params }) -> InvoiceDeleteResponse</code>
- <code title="get /quickbooks-desktop/invoices/count">client.qbd.invoices.<a href="./src/resources/qbd/invoices.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/invoices/{id}/set-custom-fields">client.qbd.invoices.<a href="./src/resources/qbd/invoices.ts">setCustomFields</a>(id, { ...params }) -> Invoice</code>
- <code title="post /quickbooks-desktop/invoices/{id}/void">client.qbd.invoices.<a href="./src/resources/qbd/invoices.ts">void</a>(id, { ...params }) -> InvoiceVoidResponse</code>

## ItemGroups

Types:

- <code><a href="./src/resources/qbd/item-groups.ts">ItemGroup</a></code>

Methods:

- <code title="post /quickbooks-desktop/item-groups">client.qbd.itemGroups.<a href="./src/resources/qbd/item-groups.ts">create</a>({ ...params }) -> ItemGroup</code>
- <code title="get /quickbooks-desktop/item-groups/{id}">client.qbd.itemGroups.<a href="./src/resources/qbd/item-groups.ts">retrieve</a>(id, { ...params }) -> ItemGroup</code>
- <code title="post /quickbooks-desktop/item-groups/{id}">client.qbd.itemGroups.<a href="./src/resources/qbd/item-groups.ts">update</a>(id, { ...params }) -> ItemGroup</code>
- <code title="get /quickbooks-desktop/item-groups">client.qbd.itemGroups.<a href="./src/resources/qbd/item-groups.ts">list</a>({ ...params }) -> ItemGroupsCursorPage</code>
- <code title="get /quickbooks-desktop/item-groups/count">client.qbd.itemGroups.<a href="./src/resources/qbd/item-groups.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/item-groups/{id}/set-custom-fields">client.qbd.itemGroups.<a href="./src/resources/qbd/item-groups.ts">setCustomFields</a>(id, { ...params }) -> ItemGroup</code>

## ItemReceipts

Types:

- <code><a href="./src/resources/qbd/item-receipts.ts">ItemReceipt</a></code>
- <code><a href="./src/resources/qbd/item-receipts.ts">ItemReceiptDeleteResponse</a></code>
- <code><a href="./src/resources/qbd/item-receipts.ts">ItemReceiptVoidResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/item-receipts">client.qbd.itemReceipts.<a href="./src/resources/qbd/item-receipts.ts">create</a>({ ...params }) -> ItemReceipt</code>
- <code title="get /quickbooks-desktop/item-receipts/{id}">client.qbd.itemReceipts.<a href="./src/resources/qbd/item-receipts.ts">retrieve</a>(id, { ...params }) -> ItemReceipt</code>
- <code title="post /quickbooks-desktop/item-receipts/{id}">client.qbd.itemReceipts.<a href="./src/resources/qbd/item-receipts.ts">update</a>(id, { ...params }) -> ItemReceipt</code>
- <code title="get /quickbooks-desktop/item-receipts">client.qbd.itemReceipts.<a href="./src/resources/qbd/item-receipts.ts">list</a>({ ...params }) -> ItemReceiptsCursorPage</code>
- <code title="delete /quickbooks-desktop/item-receipts/{id}">client.qbd.itemReceipts.<a href="./src/resources/qbd/item-receipts.ts">delete</a>(id, { ...params }) -> ItemReceiptDeleteResponse</code>
- <code title="get /quickbooks-desktop/item-receipts/count">client.qbd.itemReceipts.<a href="./src/resources/qbd/item-receipts.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/item-receipts/{id}/set-custom-fields">client.qbd.itemReceipts.<a href="./src/resources/qbd/item-receipts.ts">setCustomFields</a>(id, { ...params }) -> ItemReceipt</code>
- <code title="post /quickbooks-desktop/item-receipts/{id}/void">client.qbd.itemReceipts.<a href="./src/resources/qbd/item-receipts.ts">void</a>(id, { ...params }) -> ItemReceiptVoidResponse</code>

## ItemSites

Types:

- <code><a href="./src/resources/qbd/item-sites.ts">ItemSite</a></code>

Methods:

- <code title="get /quickbooks-desktop/item-sites/{id}">client.qbd.itemSites.<a href="./src/resources/qbd/item-sites.ts">retrieve</a>(id, { ...params }) -> ItemSite</code>
- <code title="get /quickbooks-desktop/item-sites">client.qbd.itemSites.<a href="./src/resources/qbd/item-sites.ts">list</a>({ ...params }) -> ItemSitesCursorPage</code>
- <code title="get /quickbooks-desktop/item-sites/count">client.qbd.itemSites.<a href="./src/resources/qbd/item-sites.ts">count</a>({ ...params }) -> Count</code>

## JournalEntries

Types:

- <code><a href="./src/resources/qbd/journal-entries.ts">JournalEntry</a></code>
- <code><a href="./src/resources/qbd/journal-entries.ts">JournalEntryDeleteResponse</a></code>
- <code><a href="./src/resources/qbd/journal-entries.ts">JournalEntryVoidResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/journal-entries">client.qbd.journalEntries.<a href="./src/resources/qbd/journal-entries.ts">create</a>({ ...params }) -> JournalEntry</code>
- <code title="get /quickbooks-desktop/journal-entries/{id}">client.qbd.journalEntries.<a href="./src/resources/qbd/journal-entries.ts">retrieve</a>(id, { ...params }) -> JournalEntry</code>
- <code title="post /quickbooks-desktop/journal-entries/{id}">client.qbd.journalEntries.<a href="./src/resources/qbd/journal-entries.ts">update</a>(id, { ...params }) -> JournalEntry</code>
- <code title="get /quickbooks-desktop/journal-entries">client.qbd.journalEntries.<a href="./src/resources/qbd/journal-entries.ts">list</a>({ ...params }) -> JournalEntriesCursorPage</code>
- <code title="delete /quickbooks-desktop/journal-entries/{id}">client.qbd.journalEntries.<a href="./src/resources/qbd/journal-entries.ts">delete</a>(id, { ...params }) -> JournalEntryDeleteResponse</code>
- <code title="get /quickbooks-desktop/journal-entries/count">client.qbd.journalEntries.<a href="./src/resources/qbd/journal-entries.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/journal-entries/{id}/set-custom-fields">client.qbd.journalEntries.<a href="./src/resources/qbd/journal-entries.ts">setCustomFields</a>(id, { ...params }) -> JournalEntry</code>
- <code title="post /quickbooks-desktop/journal-entries/{id}/void">client.qbd.journalEntries.<a href="./src/resources/qbd/journal-entries.ts">void</a>(id, { ...params }) -> JournalEntryVoidResponse</code>

## NonInventoryItems

Types:

- <code><a href="./src/resources/qbd/non-inventory-items.ts">NonInventoryItem</a></code>

Methods:

- <code title="post /quickbooks-desktop/non-inventory-items">client.qbd.nonInventoryItems.<a href="./src/resources/qbd/non-inventory-items.ts">create</a>({ ...params }) -> NonInventoryItem</code>
- <code title="get /quickbooks-desktop/non-inventory-items/{id}">client.qbd.nonInventoryItems.<a href="./src/resources/qbd/non-inventory-items.ts">retrieve</a>(id, { ...params }) -> NonInventoryItem</code>
- <code title="post /quickbooks-desktop/non-inventory-items/{id}">client.qbd.nonInventoryItems.<a href="./src/resources/qbd/non-inventory-items.ts">update</a>(id, { ...params }) -> NonInventoryItem</code>
- <code title="get /quickbooks-desktop/non-inventory-items">client.qbd.nonInventoryItems.<a href="./src/resources/qbd/non-inventory-items.ts">list</a>({ ...params }) -> NonInventoryItemsCursorPage</code>
- <code title="get /quickbooks-desktop/non-inventory-items/count">client.qbd.nonInventoryItems.<a href="./src/resources/qbd/non-inventory-items.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/non-inventory-items/{id}/set-custom-fields">client.qbd.nonInventoryItems.<a href="./src/resources/qbd/non-inventory-items.ts">setCustomFields</a>(id, { ...params }) -> NonInventoryItem</code>

## OtherChargeItems

Types:

- <code><a href="./src/resources/qbd/other-charge-items.ts">OtherChargeItem</a></code>

Methods:

- <code title="post /quickbooks-desktop/other-charge-items">client.qbd.otherChargeItems.<a href="./src/resources/qbd/other-charge-items.ts">create</a>({ ...params }) -> OtherChargeItem</code>
- <code title="get /quickbooks-desktop/other-charge-items/{id}">client.qbd.otherChargeItems.<a href="./src/resources/qbd/other-charge-items.ts">retrieve</a>(id, { ...params }) -> OtherChargeItem</code>
- <code title="post /quickbooks-desktop/other-charge-items/{id}">client.qbd.otherChargeItems.<a href="./src/resources/qbd/other-charge-items.ts">update</a>(id, { ...params }) -> OtherChargeItem</code>
- <code title="get /quickbooks-desktop/other-charge-items">client.qbd.otherChargeItems.<a href="./src/resources/qbd/other-charge-items.ts">list</a>({ ...params }) -> OtherChargeItemsCursorPage</code>
- <code title="get /quickbooks-desktop/other-charge-items/count">client.qbd.otherChargeItems.<a href="./src/resources/qbd/other-charge-items.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/other-charge-items/{id}/set-custom-fields">client.qbd.otherChargeItems.<a href="./src/resources/qbd/other-charge-items.ts">setCustomFields</a>(id, { ...params }) -> OtherChargeItem</code>

## OtherNames

Types:

- <code><a href="./src/resources/qbd/other-names.ts">OtherName</a></code>
- <code><a href="./src/resources/qbd/other-names.ts">OtherNameListResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/other-names">client.qbd.otherNames.<a href="./src/resources/qbd/other-names.ts">create</a>({ ...params }) -> OtherName</code>
- <code title="get /quickbooks-desktop/other-names/{id}">client.qbd.otherNames.<a href="./src/resources/qbd/other-names.ts">retrieve</a>(id, { ...params }) -> OtherName</code>
- <code title="post /quickbooks-desktop/other-names/{id}">client.qbd.otherNames.<a href="./src/resources/qbd/other-names.ts">update</a>(id, { ...params }) -> OtherName</code>
- <code title="get /quickbooks-desktop/other-names">client.qbd.otherNames.<a href="./src/resources/qbd/other-names.ts">list</a>({ ...params }) -> OtherNameListResponse</code>
- <code title="get /quickbooks-desktop/other-names/count">client.qbd.otherNames.<a href="./src/resources/qbd/other-names.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/other-names/{id}/set-custom-fields">client.qbd.otherNames.<a href="./src/resources/qbd/other-names.ts">setCustomFields</a>(id, { ...params }) -> OtherName</code>

## PaymentMethods

Types:

- <code><a href="./src/resources/qbd/payment-methods.ts">PaymentMethod</a></code>
- <code><a href="./src/resources/qbd/payment-methods.ts">PaymentMethodListResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/payment-methods">client.qbd.paymentMethods.<a href="./src/resources/qbd/payment-methods.ts">create</a>({ ...params }) -> PaymentMethod</code>
- <code title="get /quickbooks-desktop/payment-methods/{id}">client.qbd.paymentMethods.<a href="./src/resources/qbd/payment-methods.ts">retrieve</a>(id, { ...params }) -> PaymentMethod</code>
- <code title="get /quickbooks-desktop/payment-methods">client.qbd.paymentMethods.<a href="./src/resources/qbd/payment-methods.ts">list</a>({ ...params }) -> PaymentMethodListResponse</code>
- <code title="get /quickbooks-desktop/payment-methods/count">client.qbd.paymentMethods.<a href="./src/resources/qbd/payment-methods.ts">count</a>({ ...params }) -> Count</code>

## PaymentsToDeposit

Types:

- <code><a href="./src/resources/qbd/payments-to-deposit.ts">PaymentToDeposit</a></code>
- <code><a href="./src/resources/qbd/payments-to-deposit.ts">PaymentsToDepositListResponse</a></code>

Methods:

- <code title="get /quickbooks-desktop/payments-to-deposit">client.qbd.paymentsToDeposit.<a href="./src/resources/qbd/payments-to-deposit.ts">list</a>({ ...params }) -> PaymentsToDepositListResponse</code>
- <code title="get /quickbooks-desktop/payments-to-deposit/count">client.qbd.paymentsToDeposit.<a href="./src/resources/qbd/payments-to-deposit.ts">count</a>({ ...params }) -> Count</code>

## PayrollWageItems

Types:

- <code><a href="./src/resources/qbd/payroll-wage-items.ts">PayrollWageItem</a></code>
- <code><a href="./src/resources/qbd/payroll-wage-items.ts">PayrollWageItemListResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/payroll-wage-items">client.qbd.payrollWageItems.<a href="./src/resources/qbd/payroll-wage-items.ts">create</a>({ ...params }) -> PayrollWageItem</code>
- <code title="get /quickbooks-desktop/payroll-wage-items/{id}">client.qbd.payrollWageItems.<a href="./src/resources/qbd/payroll-wage-items.ts">retrieve</a>(id, { ...params }) -> PayrollWageItem</code>
- <code title="get /quickbooks-desktop/payroll-wage-items">client.qbd.payrollWageItems.<a href="./src/resources/qbd/payroll-wage-items.ts">list</a>({ ...params }) -> PayrollWageItemListResponse</code>
- <code title="get /quickbooks-desktop/payroll-wage-items/count">client.qbd.payrollWageItems.<a href="./src/resources/qbd/payroll-wage-items.ts">count</a>({ ...params }) -> Count</code>

## Preferences

Types:

- <code><a href="./src/resources/qbd/preferences.ts">Preferences</a></code>

Methods:

- <code title="get /quickbooks-desktop/preferences">client.qbd.preferences.<a href="./src/resources/qbd/preferences.ts">retrieve</a>({ ...params }) -> Preferences</code>

## PriceLevels

Types:

- <code><a href="./src/resources/qbd/price-levels.ts">PriceLevel</a></code>
- <code><a href="./src/resources/qbd/price-levels.ts">PriceLevelListResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/price-levels">client.qbd.priceLevels.<a href="./src/resources/qbd/price-levels.ts">create</a>({ ...params }) -> PriceLevel</code>
- <code title="get /quickbooks-desktop/price-levels/{id}">client.qbd.priceLevels.<a href="./src/resources/qbd/price-levels.ts">retrieve</a>(id, { ...params }) -> PriceLevel</code>
- <code title="post /quickbooks-desktop/price-levels/{id}">client.qbd.priceLevels.<a href="./src/resources/qbd/price-levels.ts">update</a>(id, { ...params }) -> PriceLevel</code>
- <code title="get /quickbooks-desktop/price-levels">client.qbd.priceLevels.<a href="./src/resources/qbd/price-levels.ts">list</a>({ ...params }) -> PriceLevelListResponse</code>
- <code title="get /quickbooks-desktop/price-levels/count">client.qbd.priceLevels.<a href="./src/resources/qbd/price-levels.ts">count</a>({ ...params }) -> Count</code>

## PurchaseOrders

Types:

- <code><a href="./src/resources/qbd/purchase-orders.ts">PurchaseOrder</a></code>
- <code><a href="./src/resources/qbd/purchase-orders.ts">PurchaseOrderDeleteResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/purchase-orders">client.qbd.purchaseOrders.<a href="./src/resources/qbd/purchase-orders.ts">create</a>({ ...params }) -> PurchaseOrder</code>
- <code title="get /quickbooks-desktop/purchase-orders/{id}">client.qbd.purchaseOrders.<a href="./src/resources/qbd/purchase-orders.ts">retrieve</a>(id, { ...params }) -> PurchaseOrder</code>
- <code title="post /quickbooks-desktop/purchase-orders/{id}">client.qbd.purchaseOrders.<a href="./src/resources/qbd/purchase-orders.ts">update</a>(id, { ...params }) -> PurchaseOrder</code>
- <code title="get /quickbooks-desktop/purchase-orders">client.qbd.purchaseOrders.<a href="./src/resources/qbd/purchase-orders.ts">list</a>({ ...params }) -> PurchaseOrdersCursorPage</code>
- <code title="delete /quickbooks-desktop/purchase-orders/{id}">client.qbd.purchaseOrders.<a href="./src/resources/qbd/purchase-orders.ts">delete</a>(id, { ...params }) -> PurchaseOrderDeleteResponse</code>
- <code title="get /quickbooks-desktop/purchase-orders/count">client.qbd.purchaseOrders.<a href="./src/resources/qbd/purchase-orders.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/purchase-orders/{id}/set-custom-fields">client.qbd.purchaseOrders.<a href="./src/resources/qbd/purchase-orders.ts">setCustomFields</a>(id, { ...params }) -> PurchaseOrder</code>

## ReceivePayments

Types:

- <code><a href="./src/resources/qbd/receive-payments.ts">ReceivePayment</a></code>
- <code><a href="./src/resources/qbd/receive-payments.ts">ReceivePaymentDeleteResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/receive-payments">client.qbd.receivePayments.<a href="./src/resources/qbd/receive-payments.ts">create</a>({ ...params }) -> ReceivePayment</code>
- <code title="get /quickbooks-desktop/receive-payments/{id}">client.qbd.receivePayments.<a href="./src/resources/qbd/receive-payments.ts">retrieve</a>(id, { ...params }) -> ReceivePayment</code>
- <code title="post /quickbooks-desktop/receive-payments/{id}">client.qbd.receivePayments.<a href="./src/resources/qbd/receive-payments.ts">update</a>(id, { ...params }) -> ReceivePayment</code>
- <code title="get /quickbooks-desktop/receive-payments">client.qbd.receivePayments.<a href="./src/resources/qbd/receive-payments.ts">list</a>({ ...params }) -> ReceivePaymentsCursorPage</code>
- <code title="delete /quickbooks-desktop/receive-payments/{id}">client.qbd.receivePayments.<a href="./src/resources/qbd/receive-payments.ts">delete</a>(id, { ...params }) -> ReceivePaymentDeleteResponse</code>
- <code title="get /quickbooks-desktop/receive-payments/count">client.qbd.receivePayments.<a href="./src/resources/qbd/receive-payments.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/receive-payments/{id}/set-custom-fields">client.qbd.receivePayments.<a href="./src/resources/qbd/receive-payments.ts">setCustomFields</a>(id, { ...params }) -> ReceivePayment</code>

## Reports

Types:

- <code><a href="./src/resources/qbd/reports.ts">Report</a></code>

Methods:

- <code title="get /quickbooks-desktop/reports/aging">client.qbd.reports.<a href="./src/resources/qbd/reports.ts">aging</a>({ ...params }) -> Report</code>
- <code title="get /quickbooks-desktop/reports/budget-summary">client.qbd.reports.<a href="./src/resources/qbd/reports.ts">budgetSummary</a>({ ...params }) -> Report</code>
- <code title="get /quickbooks-desktop/reports/custom-detail">client.qbd.reports.<a href="./src/resources/qbd/reports.ts">customDetail</a>({ ...params }) -> Report</code>
- <code title="get /quickbooks-desktop/reports/custom-summary">client.qbd.reports.<a href="./src/resources/qbd/reports.ts">customSummary</a>({ ...params }) -> Report</code>
- <code title="get /quickbooks-desktop/reports/general-detail">client.qbd.reports.<a href="./src/resources/qbd/reports.ts">generalDetail</a>({ ...params }) -> Report</code>
- <code title="get /quickbooks-desktop/reports/general-summary">client.qbd.reports.<a href="./src/resources/qbd/reports.ts">generalSummary</a>({ ...params }) -> Report</code>
- <code title="get /quickbooks-desktop/reports/job">client.qbd.reports.<a href="./src/resources/qbd/reports.ts">job</a>({ ...params }) -> Report</code>
- <code title="get /quickbooks-desktop/reports/payroll-detail">client.qbd.reports.<a href="./src/resources/qbd/reports.ts">payrollDetail</a>({ ...params }) -> Report</code>
- <code title="get /quickbooks-desktop/reports/payroll-summary">client.qbd.reports.<a href="./src/resources/qbd/reports.ts">payrollSummary</a>({ ...params }) -> Report</code>
- <code title="get /quickbooks-desktop/reports/time">client.qbd.reports.<a href="./src/resources/qbd/reports.ts">time</a>({ ...params }) -> Report</code>

## SalesOrders

Types:

- <code><a href="./src/resources/qbd/sales-orders.ts">SalesOrder</a></code>
- <code><a href="./src/resources/qbd/sales-orders.ts">SalesOrderDeleteResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/sales-orders">client.qbd.salesOrders.<a href="./src/resources/qbd/sales-orders.ts">create</a>({ ...params }) -> SalesOrder</code>
- <code title="get /quickbooks-desktop/sales-orders/{id}">client.qbd.salesOrders.<a href="./src/resources/qbd/sales-orders.ts">retrieve</a>(id, { ...params }) -> SalesOrder</code>
- <code title="post /quickbooks-desktop/sales-orders/{id}">client.qbd.salesOrders.<a href="./src/resources/qbd/sales-orders.ts">update</a>(id, { ...params }) -> SalesOrder</code>
- <code title="get /quickbooks-desktop/sales-orders">client.qbd.salesOrders.<a href="./src/resources/qbd/sales-orders.ts">list</a>({ ...params }) -> SalesOrdersCursorPage</code>
- <code title="delete /quickbooks-desktop/sales-orders/{id}">client.qbd.salesOrders.<a href="./src/resources/qbd/sales-orders.ts">delete</a>(id, { ...params }) -> SalesOrderDeleteResponse</code>
- <code title="get /quickbooks-desktop/sales-orders/count">client.qbd.salesOrders.<a href="./src/resources/qbd/sales-orders.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/sales-orders/{id}/set-custom-fields">client.qbd.salesOrders.<a href="./src/resources/qbd/sales-orders.ts">setCustomFields</a>(id, { ...params }) -> SalesOrder</code>

## SalesReceipts

Types:

- <code><a href="./src/resources/qbd/sales-receipts.ts">SalesReceipt</a></code>
- <code><a href="./src/resources/qbd/sales-receipts.ts">SalesReceiptDeleteResponse</a></code>
- <code><a href="./src/resources/qbd/sales-receipts.ts">SalesReceiptVoidResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/sales-receipts">client.qbd.salesReceipts.<a href="./src/resources/qbd/sales-receipts.ts">create</a>({ ...params }) -> SalesReceipt</code>
- <code title="get /quickbooks-desktop/sales-receipts/{id}">client.qbd.salesReceipts.<a href="./src/resources/qbd/sales-receipts.ts">retrieve</a>(id, { ...params }) -> SalesReceipt</code>
- <code title="post /quickbooks-desktop/sales-receipts/{id}">client.qbd.salesReceipts.<a href="./src/resources/qbd/sales-receipts.ts">update</a>(id, { ...params }) -> SalesReceipt</code>
- <code title="get /quickbooks-desktop/sales-receipts">client.qbd.salesReceipts.<a href="./src/resources/qbd/sales-receipts.ts">list</a>({ ...params }) -> SalesReceiptsCursorPage</code>
- <code title="delete /quickbooks-desktop/sales-receipts/{id}">client.qbd.salesReceipts.<a href="./src/resources/qbd/sales-receipts.ts">delete</a>(id, { ...params }) -> SalesReceiptDeleteResponse</code>
- <code title="get /quickbooks-desktop/sales-receipts/count">client.qbd.salesReceipts.<a href="./src/resources/qbd/sales-receipts.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/sales-receipts/{id}/set-custom-fields">client.qbd.salesReceipts.<a href="./src/resources/qbd/sales-receipts.ts">setCustomFields</a>(id, { ...params }) -> SalesReceipt</code>
- <code title="post /quickbooks-desktop/sales-receipts/{id}/void">client.qbd.salesReceipts.<a href="./src/resources/qbd/sales-receipts.ts">void</a>(id, { ...params }) -> SalesReceiptVoidResponse</code>

## SalesRepresentatives

Types:

- <code><a href="./src/resources/qbd/sales-representatives.ts">SalesRepresentative</a></code>
- <code><a href="./src/resources/qbd/sales-representatives.ts">SalesRepresentativeListResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/sales-representatives">client.qbd.salesRepresentatives.<a href="./src/resources/qbd/sales-representatives.ts">create</a>({ ...params }) -> SalesRepresentative</code>
- <code title="get /quickbooks-desktop/sales-representatives/{id}">client.qbd.salesRepresentatives.<a href="./src/resources/qbd/sales-representatives.ts">retrieve</a>(id, { ...params }) -> SalesRepresentative</code>
- <code title="post /quickbooks-desktop/sales-representatives/{id}">client.qbd.salesRepresentatives.<a href="./src/resources/qbd/sales-representatives.ts">update</a>(id, { ...params }) -> SalesRepresentative</code>
- <code title="get /quickbooks-desktop/sales-representatives">client.qbd.salesRepresentatives.<a href="./src/resources/qbd/sales-representatives.ts">list</a>({ ...params }) -> SalesRepresentativeListResponse</code>
- <code title="get /quickbooks-desktop/sales-representatives/count">client.qbd.salesRepresentatives.<a href="./src/resources/qbd/sales-representatives.ts">count</a>({ ...params }) -> Count</code>

## SalesTaxCodes

Types:

- <code><a href="./src/resources/qbd/sales-tax-codes.ts">SalesTaxCode</a></code>
- <code><a href="./src/resources/qbd/sales-tax-codes.ts">SalesTaxCodeListResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/sales-tax-codes">client.qbd.salesTaxCodes.<a href="./src/resources/qbd/sales-tax-codes.ts">create</a>({ ...params }) -> SalesTaxCode</code>
- <code title="get /quickbooks-desktop/sales-tax-codes/{id}">client.qbd.salesTaxCodes.<a href="./src/resources/qbd/sales-tax-codes.ts">retrieve</a>(id, { ...params }) -> SalesTaxCode</code>
- <code title="post /quickbooks-desktop/sales-tax-codes/{id}">client.qbd.salesTaxCodes.<a href="./src/resources/qbd/sales-tax-codes.ts">update</a>(id, { ...params }) -> SalesTaxCode</code>
- <code title="get /quickbooks-desktop/sales-tax-codes">client.qbd.salesTaxCodes.<a href="./src/resources/qbd/sales-tax-codes.ts">list</a>({ ...params }) -> SalesTaxCodeListResponse</code>
- <code title="get /quickbooks-desktop/sales-tax-codes/count">client.qbd.salesTaxCodes.<a href="./src/resources/qbd/sales-tax-codes.ts">count</a>({ ...params }) -> Count</code>

## SalesTaxGroupItems

Types:

- <code><a href="./src/resources/qbd/sales-tax-group-items.ts">SalesTaxGroupItem</a></code>

Methods:

- <code title="post /quickbooks-desktop/sales-tax-group-items">client.qbd.salesTaxGroupItems.<a href="./src/resources/qbd/sales-tax-group-items.ts">create</a>({ ...params }) -> SalesTaxGroupItem</code>
- <code title="get /quickbooks-desktop/sales-tax-group-items/{id}">client.qbd.salesTaxGroupItems.<a href="./src/resources/qbd/sales-tax-group-items.ts">retrieve</a>(id, { ...params }) -> SalesTaxGroupItem</code>
- <code title="post /quickbooks-desktop/sales-tax-group-items/{id}">client.qbd.salesTaxGroupItems.<a href="./src/resources/qbd/sales-tax-group-items.ts">update</a>(id, { ...params }) -> SalesTaxGroupItem</code>
- <code title="get /quickbooks-desktop/sales-tax-group-items">client.qbd.salesTaxGroupItems.<a href="./src/resources/qbd/sales-tax-group-items.ts">list</a>({ ...params }) -> SalesTaxGroupItemsCursorPage</code>
- <code title="get /quickbooks-desktop/sales-tax-group-items/count">client.qbd.salesTaxGroupItems.<a href="./src/resources/qbd/sales-tax-group-items.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/sales-tax-group-items/{id}/set-custom-fields">client.qbd.salesTaxGroupItems.<a href="./src/resources/qbd/sales-tax-group-items.ts">setCustomFields</a>(id, { ...params }) -> SalesTaxGroupItem</code>

## SalesTaxItems

Types:

- <code><a href="./src/resources/qbd/sales-tax-items.ts">SalesTaxItem</a></code>

Methods:

- <code title="post /quickbooks-desktop/sales-tax-items">client.qbd.salesTaxItems.<a href="./src/resources/qbd/sales-tax-items.ts">create</a>({ ...params }) -> SalesTaxItem</code>
- <code title="get /quickbooks-desktop/sales-tax-items/{id}">client.qbd.salesTaxItems.<a href="./src/resources/qbd/sales-tax-items.ts">retrieve</a>(id, { ...params }) -> SalesTaxItem</code>
- <code title="post /quickbooks-desktop/sales-tax-items/{id}">client.qbd.salesTaxItems.<a href="./src/resources/qbd/sales-tax-items.ts">update</a>(id, { ...params }) -> SalesTaxItem</code>
- <code title="get /quickbooks-desktop/sales-tax-items">client.qbd.salesTaxItems.<a href="./src/resources/qbd/sales-tax-items.ts">list</a>({ ...params }) -> SalesTaxItemsCursorPage</code>
- <code title="get /quickbooks-desktop/sales-tax-items/count">client.qbd.salesTaxItems.<a href="./src/resources/qbd/sales-tax-items.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/sales-tax-items/{id}/set-custom-fields">client.qbd.salesTaxItems.<a href="./src/resources/qbd/sales-tax-items.ts">setCustomFields</a>(id, { ...params }) -> SalesTaxItem</code>

## SalesTaxPaymentChecks

Types:

- <code><a href="./src/resources/qbd/sales-tax-payment-checks.ts">SalesTaxPaymentCheck</a></code>
- <code><a href="./src/resources/qbd/sales-tax-payment-checks.ts">SalesTaxPaymentCheckDeleteResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/sales-tax-payment-checks">client.qbd.salesTaxPaymentChecks.<a href="./src/resources/qbd/sales-tax-payment-checks.ts">create</a>({ ...params }) -> SalesTaxPaymentCheck</code>
- <code title="get /quickbooks-desktop/sales-tax-payment-checks/{id}">client.qbd.salesTaxPaymentChecks.<a href="./src/resources/qbd/sales-tax-payment-checks.ts">retrieve</a>(id, { ...params }) -> SalesTaxPaymentCheck</code>
- <code title="post /quickbooks-desktop/sales-tax-payment-checks/{id}">client.qbd.salesTaxPaymentChecks.<a href="./src/resources/qbd/sales-tax-payment-checks.ts">update</a>(id, { ...params }) -> SalesTaxPaymentCheck</code>
- <code title="get /quickbooks-desktop/sales-tax-payment-checks">client.qbd.salesTaxPaymentChecks.<a href="./src/resources/qbd/sales-tax-payment-checks.ts">list</a>({ ...params }) -> SalesTaxPaymentChecksCursorPage</code>
- <code title="delete /quickbooks-desktop/sales-tax-payment-checks/{id}">client.qbd.salesTaxPaymentChecks.<a href="./src/resources/qbd/sales-tax-payment-checks.ts">delete</a>(id, { ...params }) -> SalesTaxPaymentCheckDeleteResponse</code>
- <code title="get /quickbooks-desktop/sales-tax-payment-checks/count">client.qbd.salesTaxPaymentChecks.<a href="./src/resources/qbd/sales-tax-payment-checks.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/sales-tax-payment-checks/{id}/set-custom-fields">client.qbd.salesTaxPaymentChecks.<a href="./src/resources/qbd/sales-tax-payment-checks.ts">setCustomFields</a>(id, { ...params }) -> SalesTaxPaymentCheck</code>

## ServiceItems

Types:

- <code><a href="./src/resources/qbd/service-items.ts">ServiceItem</a></code>

Methods:

- <code title="post /quickbooks-desktop/service-items">client.qbd.serviceItems.<a href="./src/resources/qbd/service-items.ts">create</a>({ ...params }) -> ServiceItem</code>
- <code title="get /quickbooks-desktop/service-items/{id}">client.qbd.serviceItems.<a href="./src/resources/qbd/service-items.ts">retrieve</a>(id, { ...params }) -> ServiceItem</code>
- <code title="post /quickbooks-desktop/service-items/{id}">client.qbd.serviceItems.<a href="./src/resources/qbd/service-items.ts">update</a>(id, { ...params }) -> ServiceItem</code>
- <code title="get /quickbooks-desktop/service-items">client.qbd.serviceItems.<a href="./src/resources/qbd/service-items.ts">list</a>({ ...params }) -> ServiceItemsCursorPage</code>
- <code title="get /quickbooks-desktop/service-items/count">client.qbd.serviceItems.<a href="./src/resources/qbd/service-items.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/service-items/{id}/set-custom-fields">client.qbd.serviceItems.<a href="./src/resources/qbd/service-items.ts">setCustomFields</a>(id, { ...params }) -> ServiceItem</code>

## ShippingMethods

Types:

- <code><a href="./src/resources/qbd/shipping-methods.ts">ShippingMethod</a></code>
- <code><a href="./src/resources/qbd/shipping-methods.ts">ShippingMethodListResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/shipping-methods">client.qbd.shippingMethods.<a href="./src/resources/qbd/shipping-methods.ts">create</a>({ ...params }) -> ShippingMethod</code>
- <code title="get /quickbooks-desktop/shipping-methods/{id}">client.qbd.shippingMethods.<a href="./src/resources/qbd/shipping-methods.ts">retrieve</a>(id, { ...params }) -> ShippingMethod</code>
- <code title="get /quickbooks-desktop/shipping-methods">client.qbd.shippingMethods.<a href="./src/resources/qbd/shipping-methods.ts">list</a>({ ...params }) -> ShippingMethodListResponse</code>
- <code title="get /quickbooks-desktop/shipping-methods/count">client.qbd.shippingMethods.<a href="./src/resources/qbd/shipping-methods.ts">count</a>({ ...params }) -> Count</code>

## StandardTerms

Types:

- <code><a href="./src/resources/qbd/standard-terms.ts">StandardTerm</a></code>
- <code><a href="./src/resources/qbd/standard-terms.ts">StandardTermListResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/standard-terms">client.qbd.standardTerms.<a href="./src/resources/qbd/standard-terms.ts">create</a>({ ...params }) -> StandardTerm</code>
- <code title="get /quickbooks-desktop/standard-terms/{id}">client.qbd.standardTerms.<a href="./src/resources/qbd/standard-terms.ts">retrieve</a>(id, { ...params }) -> StandardTerm</code>
- <code title="get /quickbooks-desktop/standard-terms">client.qbd.standardTerms.<a href="./src/resources/qbd/standard-terms.ts">list</a>({ ...params }) -> StandardTermListResponse</code>
- <code title="get /quickbooks-desktop/standard-terms/count">client.qbd.standardTerms.<a href="./src/resources/qbd/standard-terms.ts">count</a>({ ...params }) -> Count</code>

## SubtotalItems

Types:

- <code><a href="./src/resources/qbd/subtotal-items.ts">SubtotalItem</a></code>

Methods:

- <code title="post /quickbooks-desktop/subtotal-items">client.qbd.subtotalItems.<a href="./src/resources/qbd/subtotal-items.ts">create</a>({ ...params }) -> SubtotalItem</code>
- <code title="get /quickbooks-desktop/subtotal-items/{id}">client.qbd.subtotalItems.<a href="./src/resources/qbd/subtotal-items.ts">retrieve</a>(id, { ...params }) -> SubtotalItem</code>
- <code title="post /quickbooks-desktop/subtotal-items/{id}">client.qbd.subtotalItems.<a href="./src/resources/qbd/subtotal-items.ts">update</a>(id, { ...params }) -> SubtotalItem</code>
- <code title="get /quickbooks-desktop/subtotal-items">client.qbd.subtotalItems.<a href="./src/resources/qbd/subtotal-items.ts">list</a>({ ...params }) -> SubtotalItemsCursorPage</code>
- <code title="get /quickbooks-desktop/subtotal-items/count">client.qbd.subtotalItems.<a href="./src/resources/qbd/subtotal-items.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/subtotal-items/{id}/set-custom-fields">client.qbd.subtotalItems.<a href="./src/resources/qbd/subtotal-items.ts">setCustomFields</a>(id, { ...params }) -> SubtotalItem</code>

## Templates

Types:

- <code><a href="./src/resources/qbd/templates.ts">Template</a></code>
- <code><a href="./src/resources/qbd/templates.ts">TemplateListResponse</a></code>

Methods:

- <code title="get /quickbooks-desktop/templates">client.qbd.templates.<a href="./src/resources/qbd/templates.ts">list</a>({ ...params }) -> TemplateListResponse</code>
- <code title="get /quickbooks-desktop/templates/count">client.qbd.templates.<a href="./src/resources/qbd/templates.ts">count</a>({ ...params }) -> Count</code>

## TimeTrackingActivities

Types:

- <code><a href="./src/resources/qbd/time-tracking-activities.ts">TimeTrackingActivity</a></code>
- <code><a href="./src/resources/qbd/time-tracking-activities.ts">TimeTrackingActivityDeleteResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/time-tracking-activities">client.qbd.timeTrackingActivities.<a href="./src/resources/qbd/time-tracking-activities.ts">create</a>({ ...params }) -> TimeTrackingActivity</code>
- <code title="get /quickbooks-desktop/time-tracking-activities/{id}">client.qbd.timeTrackingActivities.<a href="./src/resources/qbd/time-tracking-activities.ts">retrieve</a>(id, { ...params }) -> TimeTrackingActivity</code>
- <code title="post /quickbooks-desktop/time-tracking-activities/{id}">client.qbd.timeTrackingActivities.<a href="./src/resources/qbd/time-tracking-activities.ts">update</a>(id, { ...params }) -> TimeTrackingActivity</code>
- <code title="get /quickbooks-desktop/time-tracking-activities">client.qbd.timeTrackingActivities.<a href="./src/resources/qbd/time-tracking-activities.ts">list</a>({ ...params }) -> TimeTrackingActivitiesCursorPage</code>
- <code title="delete /quickbooks-desktop/time-tracking-activities/{id}">client.qbd.timeTrackingActivities.<a href="./src/resources/qbd/time-tracking-activities.ts">delete</a>(id, { ...params }) -> TimeTrackingActivityDeleteResponse</code>
- <code title="get /quickbooks-desktop/time-tracking-activities/count">client.qbd.timeTrackingActivities.<a href="./src/resources/qbd/time-tracking-activities.ts">count</a>({ ...params }) -> Count</code>

## Transactions

Types:

- <code><a href="./src/resources/qbd/transactions.ts">Transaction</a></code>

Methods:

- <code title="get /quickbooks-desktop/transactions/{id}">client.qbd.transactions.<a href="./src/resources/qbd/transactions.ts">retrieve</a>(id, { ...params }) -> Transaction</code>
- <code title="get /quickbooks-desktop/transactions">client.qbd.transactions.<a href="./src/resources/qbd/transactions.ts">list</a>({ ...params }) -> TransactionsCursorPage</code>
- <code title="get /quickbooks-desktop/transactions/count">client.qbd.transactions.<a href="./src/resources/qbd/transactions.ts">count</a>({ ...params }) -> Count</code>

## Transfers

Types:

- <code><a href="./src/resources/qbd/transfers.ts">Transfer</a></code>

Methods:

- <code title="post /quickbooks-desktop/transfers">client.qbd.transfers.<a href="./src/resources/qbd/transfers.ts">create</a>({ ...params }) -> Transfer</code>
- <code title="get /quickbooks-desktop/transfers/{id}">client.qbd.transfers.<a href="./src/resources/qbd/transfers.ts">retrieve</a>(id, { ...params }) -> Transfer</code>
- <code title="post /quickbooks-desktop/transfers/{id}">client.qbd.transfers.<a href="./src/resources/qbd/transfers.ts">update</a>(id, { ...params }) -> Transfer</code>
- <code title="get /quickbooks-desktop/transfers">client.qbd.transfers.<a href="./src/resources/qbd/transfers.ts">list</a>({ ...params }) -> TransfersCursorPage</code>
- <code title="get /quickbooks-desktop/transfers/count">client.qbd.transfers.<a href="./src/resources/qbd/transfers.ts">count</a>({ ...params }) -> Count</code>

## UnitOfMeasureSets

Types:

- <code><a href="./src/resources/qbd/unit-of-measure-sets.ts">UnitOfMeasureSet</a></code>
- <code><a href="./src/resources/qbd/unit-of-measure-sets.ts">UnitOfMeasureSetListResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/unit-of-measure-sets">client.qbd.unitOfMeasureSets.<a href="./src/resources/qbd/unit-of-measure-sets.ts">create</a>({ ...params }) -> UnitOfMeasureSet</code>
- <code title="get /quickbooks-desktop/unit-of-measure-sets/{id}">client.qbd.unitOfMeasureSets.<a href="./src/resources/qbd/unit-of-measure-sets.ts">retrieve</a>(id, { ...params }) -> UnitOfMeasureSet</code>
- <code title="get /quickbooks-desktop/unit-of-measure-sets">client.qbd.unitOfMeasureSets.<a href="./src/resources/qbd/unit-of-measure-sets.ts">list</a>({ ...params }) -> UnitOfMeasureSetListResponse</code>
- <code title="get /quickbooks-desktop/unit-of-measure-sets/count">client.qbd.unitOfMeasureSets.<a href="./src/resources/qbd/unit-of-measure-sets.ts">count</a>({ ...params }) -> Count</code>

## VendorCredits

Types:

- <code><a href="./src/resources/qbd/vendor-credits.ts">VendorCredit</a></code>
- <code><a href="./src/resources/qbd/vendor-credits.ts">VendorCreditDeleteResponse</a></code>
- <code><a href="./src/resources/qbd/vendor-credits.ts">VendorCreditVoidResponse</a></code>

Methods:

- <code title="post /quickbooks-desktop/vendor-credits">client.qbd.vendorCredits.<a href="./src/resources/qbd/vendor-credits.ts">create</a>({ ...params }) -> VendorCredit</code>
- <code title="get /quickbooks-desktop/vendor-credits/{id}">client.qbd.vendorCredits.<a href="./src/resources/qbd/vendor-credits.ts">retrieve</a>(id, { ...params }) -> VendorCredit</code>
- <code title="post /quickbooks-desktop/vendor-credits/{id}">client.qbd.vendorCredits.<a href="./src/resources/qbd/vendor-credits.ts">update</a>(id, { ...params }) -> VendorCredit</code>
- <code title="get /quickbooks-desktop/vendor-credits">client.qbd.vendorCredits.<a href="./src/resources/qbd/vendor-credits.ts">list</a>({ ...params }) -> VendorCreditsCursorPage</code>
- <code title="delete /quickbooks-desktop/vendor-credits/{id}">client.qbd.vendorCredits.<a href="./src/resources/qbd/vendor-credits.ts">delete</a>(id, { ...params }) -> VendorCreditDeleteResponse</code>
- <code title="get /quickbooks-desktop/vendor-credits/count">client.qbd.vendorCredits.<a href="./src/resources/qbd/vendor-credits.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/vendor-credits/{id}/set-custom-fields">client.qbd.vendorCredits.<a href="./src/resources/qbd/vendor-credits.ts">setCustomFields</a>(id, { ...params }) -> VendorCredit</code>
- <code title="post /quickbooks-desktop/vendor-credits/{id}/void">client.qbd.vendorCredits.<a href="./src/resources/qbd/vendor-credits.ts">void</a>(id, { ...params }) -> VendorCreditVoidResponse</code>

## Vendors

Types:

- <code><a href="./src/resources/qbd/vendors.ts">Vendor</a></code>

Methods:

- <code title="post /quickbooks-desktop/vendors">client.qbd.vendors.<a href="./src/resources/qbd/vendors.ts">create</a>({ ...params }) -> Vendor</code>
- <code title="get /quickbooks-desktop/vendors/{id}">client.qbd.vendors.<a href="./src/resources/qbd/vendors.ts">retrieve</a>(id, { ...params }) -> Vendor</code>
- <code title="post /quickbooks-desktop/vendors/{id}">client.qbd.vendors.<a href="./src/resources/qbd/vendors.ts">update</a>(id, { ...params }) -> Vendor</code>
- <code title="get /quickbooks-desktop/vendors">client.qbd.vendors.<a href="./src/resources/qbd/vendors.ts">list</a>({ ...params }) -> VendorsCursorPage</code>
- <code title="get /quickbooks-desktop/vendors/count">client.qbd.vendors.<a href="./src/resources/qbd/vendors.ts">count</a>({ ...params }) -> Count</code>
- <code title="post /quickbooks-desktop/vendors/{id}/set-custom-fields">client.qbd.vendors.<a href="./src/resources/qbd/vendors.ts">setCustomFields</a>(id, { ...params }) -> Vendor</code>
