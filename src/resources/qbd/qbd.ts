// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as AccountTaxLinesAPI from './account-tax-lines';
import {
  AccountTaxLine,
  AccountTaxLineListParams,
  AccountTaxLineListResponse,
  AccountTaxLines,
} from './account-tax-lines';
import * as AccountsAPI from './accounts';
import {
  Account,
  AccountCountParams,
  AccountCreateParams,
  AccountListParams,
  AccountListResponse,
  AccountRetrieveParams,
  AccountSetCustomFieldsParams,
  AccountUpdateParams,
  Accounts,
} from './accounts';
import * as BillCheckPaymentsAPI from './bill-check-payments';
import {
  BillCheckPayment,
  BillCheckPaymentCountParams,
  BillCheckPaymentCreateParams,
  BillCheckPaymentDeleteParams,
  BillCheckPaymentDeleteResponse,
  BillCheckPaymentListParams,
  BillCheckPaymentRetrieveParams,
  BillCheckPaymentSetCustomFieldsParams,
  BillCheckPaymentUpdateParams,
  BillCheckPaymentVoidParams,
  BillCheckPaymentVoidResponse,
  BillCheckPayments,
  BillCheckPaymentsCursorPage,
} from './bill-check-payments';
import * as BillCreditCardPaymentsAPI from './bill-credit-card-payments';
import {
  BillCreditCardPayment,
  BillCreditCardPaymentCountParams,
  BillCreditCardPaymentCreateParams,
  BillCreditCardPaymentDeleteParams,
  BillCreditCardPaymentDeleteResponse,
  BillCreditCardPaymentListParams,
  BillCreditCardPaymentRetrieveParams,
  BillCreditCardPaymentSetCustomFieldsParams,
  BillCreditCardPaymentVoidParams,
  BillCreditCardPaymentVoidResponse,
  BillCreditCardPayments,
  BillCreditCardPaymentsCursorPage,
} from './bill-credit-card-payments';
import * as BillsAPI from './bills';
import {
  Bill,
  BillCountParams,
  BillCreateParams,
  BillDeleteParams,
  BillDeleteResponse,
  BillListParams,
  BillRetrieveParams,
  BillSetCustomFieldsParams,
  BillUpdateParams,
  BillVoidParams,
  BillVoidResponse,
  Bills,
  BillsCursorPage,
} from './bills';
import * as BillsToPayAPI from './bills-to-pay';
import {
  BillToPay,
  BillsToPay,
  BillsToPayCountParams,
  BillsToPayListParams,
  BillsToPayListResponse,
} from './bills-to-pay';
import * as BuildAssembliesAPI from './build-assemblies';
import {
  BuildAssemblies,
  BuildAssembliesCursorPage,
  BuildAssembly,
  BuildAssemblyCountParams,
  BuildAssemblyCreateParams,
  BuildAssemblyDeleteParams,
  BuildAssemblyDeleteResponse,
  BuildAssemblyListParams,
  BuildAssemblyRetrieveParams,
  BuildAssemblySetCustomFieldsParams,
  BuildAssemblyUpdateParams,
} from './build-assemblies';
import * as ChecksAPI from './checks';
import {
  Check,
  CheckCountParams,
  CheckCreateParams,
  CheckDeleteParams,
  CheckDeleteResponse,
  CheckListParams,
  CheckRetrieveParams,
  CheckSetCustomFieldsParams,
  CheckUpdateParams,
  CheckVoidParams,
  CheckVoidResponse,
  Checks,
  ChecksCursorPage,
} from './checks';
import * as ClassesAPI from './classes';
import {
  Class,
  ClassCountParams,
  ClassCreateParams,
  ClassListParams,
  ClassListResponse,
  ClassRetrieveParams,
  ClassUpdateParams,
  Classes,
} from './classes';
import * as CompanyAPI from './company';
import { Company, CompanyResource, CompanyRetrieveParams } from './company';
import * as CreditCardChargesAPI from './credit-card-charges';
import {
  CreditCardCharge,
  CreditCardChargeCountParams,
  CreditCardChargeCreateParams,
  CreditCardChargeDeleteParams,
  CreditCardChargeDeleteResponse,
  CreditCardChargeListParams,
  CreditCardChargeRetrieveParams,
  CreditCardChargeSetCustomFieldsParams,
  CreditCardChargeUpdateParams,
  CreditCardChargeVoidParams,
  CreditCardChargeVoidResponse,
  CreditCardCharges,
  CreditCardChargesCursorPage,
} from './credit-card-charges';
import * as CreditCardCreditsAPI from './credit-card-credits';
import {
  CreditCardCredit,
  CreditCardCreditCountParams,
  CreditCardCreditCreateParams,
  CreditCardCreditDeleteParams,
  CreditCardCreditDeleteResponse,
  CreditCardCreditListParams,
  CreditCardCreditRetrieveParams,
  CreditCardCreditSetCustomFieldsParams,
  CreditCardCreditUpdateParams,
  CreditCardCreditVoidParams,
  CreditCardCreditVoidResponse,
  CreditCardCredits,
  CreditCardCreditsCursorPage,
} from './credit-card-credits';
import * as CreditCardRefundsAPI from './credit-card-refunds';
import {
  CreditCardRefund,
  CreditCardRefundCountParams,
  CreditCardRefundCreateParams,
  CreditCardRefundDeleteParams,
  CreditCardRefundDeleteResponse,
  CreditCardRefundListParams,
  CreditCardRefundRetrieveParams,
  CreditCardRefundSetCustomFieldsParams,
  CreditCardRefundVoidParams,
  CreditCardRefundVoidResponse,
  CreditCardRefunds,
  CreditCardRefundsCursorPage,
} from './credit-card-refunds';
import * as CreditMemosAPI from './credit-memos';
import {
  CreditMemo,
  CreditMemoCountParams,
  CreditMemoCreateParams,
  CreditMemoDeleteParams,
  CreditMemoDeleteResponse,
  CreditMemoListParams,
  CreditMemoRetrieveParams,
  CreditMemoSetCustomFieldsParams,
  CreditMemoUpdateParams,
  CreditMemoVoidParams,
  CreditMemoVoidResponse,
  CreditMemos,
  CreditMemosCursorPage,
} from './credit-memos';
import * as CurrenciesAPI from './currencies';
import {
  Currencies,
  Currency,
  CurrencyCountParams,
  CurrencyCreateParams,
  CurrencyListParams,
  CurrencyListResponse,
  CurrencyRetrieveParams,
  CurrencyUpdateParams,
} from './currencies';
import * as CustomFieldDefinitionsAPI from './custom-field-definitions';
import {
  CustomFieldDefinition,
  CustomFieldDefinitionCountParams,
  CustomFieldDefinitionCreateParams,
  CustomFieldDefinitionDeleteParams,
  CustomFieldDefinitionDeleteResponse,
  CustomFieldDefinitionListParams,
  CustomFieldDefinitionListResponse,
  CustomFieldDefinitionUpdateParams,
  CustomFieldDefinitions,
} from './custom-field-definitions';
import * as CustomerTypesAPI from './customer-types';
import {
  CustomerType,
  CustomerTypeCountParams,
  CustomerTypeCreateParams,
  CustomerTypeListParams,
  CustomerTypeListResponse,
  CustomerTypeRetrieveParams,
  CustomerTypes,
} from './customer-types';
import * as CustomersAPI from './customers';
import {
  Customer,
  CustomerCountParams,
  CustomerCreateParams,
  CustomerListParams,
  CustomerRetrieveParams,
  CustomerSetCustomFieldsParams,
  CustomerUpdateParams,
  Customers,
  CustomersCursorPage,
} from './customers';
import * as DateDrivenTermsAPI from './date-driven-terms';
import {
  DateDrivenTerm,
  DateDrivenTermCountParams,
  DateDrivenTermCreateParams,
  DateDrivenTermListParams,
  DateDrivenTermListResponse,
  DateDrivenTermRetrieveParams,
  DateDrivenTerms,
} from './date-driven-terms';
import * as DeletedListObjectsAPI from './deleted-list-objects';
import {
  DeletedListObject,
  DeletedListObjectCountParams,
  DeletedListObjectListParams,
  DeletedListObjectListResponse,
  DeletedListObjects,
} from './deleted-list-objects';
import * as DeletedTransactionsAPI from './deleted-transactions';
import {
  DeletedTransaction,
  DeletedTransactionCountParams,
  DeletedTransactionListParams,
  DeletedTransactionListResponse,
  DeletedTransactions,
} from './deleted-transactions';
import * as DepositsAPI from './deposits';
import {
  Deposit,
  DepositCountParams,
  DepositCreateParams,
  DepositDeleteParams,
  DepositDeleteResponse,
  DepositListParams,
  DepositRetrieveParams,
  DepositSetCustomFieldsParams,
  DepositUpdateParams,
  DepositVoidParams,
  DepositVoidResponse,
  Deposits,
  DepositsCursorPage,
} from './deposits';
import * as DiscountItemsAPI from './discount-items';
import {
  DiscountItem,
  DiscountItemCountParams,
  DiscountItemCreateParams,
  DiscountItemListParams,
  DiscountItemRetrieveParams,
  DiscountItemSetCustomFieldsParams,
  DiscountItemUpdateParams,
  DiscountItems,
  DiscountItemsCursorPage,
} from './discount-items';
import * as EmployeesAPI from './employees';
import {
  Employee,
  EmployeeCountParams,
  EmployeeCreateParams,
  EmployeeListParams,
  EmployeeListResponse,
  EmployeeRetrieveParams,
  EmployeeSetCustomFieldsParams,
  EmployeeUpdateParams,
  Employees,
} from './employees';
import * as EstimatesAPI from './estimates';
import {
  Estimate,
  EstimateCountParams,
  EstimateCreateParams,
  EstimateDeleteParams,
  EstimateDeleteResponse,
  EstimateListParams,
  EstimateRetrieveParams,
  EstimateSetCustomFieldsParams,
  EstimateUpdateParams,
  Estimates,
  EstimatesCursorPage,
} from './estimates';
import * as InventoryAdjustmentsAPI from './inventory-adjustments';
import {
  InventoryAdjustment,
  InventoryAdjustmentCountParams,
  InventoryAdjustmentCreateParams,
  InventoryAdjustmentDeleteParams,
  InventoryAdjustmentDeleteResponse,
  InventoryAdjustmentListParams,
  InventoryAdjustmentListResponse,
  InventoryAdjustmentRetrieveParams,
  InventoryAdjustmentSetCustomFieldsParams,
  InventoryAdjustmentUpdateParams,
  InventoryAdjustmentVoidParams,
  InventoryAdjustmentVoidResponse,
  InventoryAdjustments,
} from './inventory-adjustments';
import * as InventoryAssemblyItemsAPI from './inventory-assembly-items';
import {
  InventoryAssemblyItem,
  InventoryAssemblyItemCountParams,
  InventoryAssemblyItemCreateParams,
  InventoryAssemblyItemListParams,
  InventoryAssemblyItemRetrieveParams,
  InventoryAssemblyItemSetCustomFieldsParams,
  InventoryAssemblyItemUpdateParams,
  InventoryAssemblyItems,
  InventoryAssemblyItemsCursorPage,
} from './inventory-assembly-items';
import * as InventoryItemsAPI from './inventory-items';
import {
  InventoryItem,
  InventoryItemCountParams,
  InventoryItemCreateParams,
  InventoryItemListParams,
  InventoryItemRetrieveParams,
  InventoryItemSetCustomFieldsParams,
  InventoryItemUpdateParams,
  InventoryItems,
  InventoryItemsCursorPage,
} from './inventory-items';
import * as InventorySitesAPI from './inventory-sites';
import {
  InventorySite,
  InventorySiteCountParams,
  InventorySiteCreateParams,
  InventorySiteListParams,
  InventorySiteListResponse,
  InventorySiteRetrieveParams,
  InventorySiteUpdateParams,
  InventorySites,
} from './inventory-sites';
import * as InvoicesAPI from './invoices';
import {
  Invoice,
  InvoiceCountParams,
  InvoiceCreateParams,
  InvoiceDeleteParams,
  InvoiceDeleteResponse,
  InvoiceListParams,
  InvoiceRetrieveParams,
  InvoiceSetCustomFieldsParams,
  InvoiceUpdateParams,
  InvoiceVoidParams,
  InvoiceVoidResponse,
  Invoices,
  InvoicesCursorPage,
} from './invoices';
import * as ItemGroupsAPI from './item-groups';
import {
  ItemGroup,
  ItemGroupCountParams,
  ItemGroupCreateParams,
  ItemGroupListParams,
  ItemGroupRetrieveParams,
  ItemGroupSetCustomFieldsParams,
  ItemGroupUpdateParams,
  ItemGroups,
  ItemGroupsCursorPage,
} from './item-groups';
import * as ItemReceiptsAPI from './item-receipts';
import {
  ItemReceipt,
  ItemReceiptCountParams,
  ItemReceiptCreateParams,
  ItemReceiptDeleteParams,
  ItemReceiptDeleteResponse,
  ItemReceiptListParams,
  ItemReceiptRetrieveParams,
  ItemReceiptSetCustomFieldsParams,
  ItemReceiptUpdateParams,
  ItemReceiptVoidParams,
  ItemReceiptVoidResponse,
  ItemReceipts,
  ItemReceiptsCursorPage,
} from './item-receipts';
import * as ItemSitesAPI from './item-sites';
import {
  ItemSite,
  ItemSiteCountParams,
  ItemSiteListParams,
  ItemSiteRetrieveParams,
  ItemSites,
  ItemSitesCursorPage,
} from './item-sites';
import * as JournalEntriesAPI from './journal-entries';
import {
  JournalEntries,
  JournalEntriesCursorPage,
  JournalEntry,
  JournalEntryCountParams,
  JournalEntryCreateParams,
  JournalEntryDeleteParams,
  JournalEntryDeleteResponse,
  JournalEntryListParams,
  JournalEntryRetrieveParams,
  JournalEntrySetCustomFieldsParams,
  JournalEntryUpdateParams,
  JournalEntryVoidParams,
  JournalEntryVoidResponse,
} from './journal-entries';
import * as NonInventoryItemsAPI from './non-inventory-items';
import {
  NonInventoryItem,
  NonInventoryItemCountParams,
  NonInventoryItemCreateParams,
  NonInventoryItemListParams,
  NonInventoryItemRetrieveParams,
  NonInventoryItemSetCustomFieldsParams,
  NonInventoryItemUpdateParams,
  NonInventoryItems,
  NonInventoryItemsCursorPage,
} from './non-inventory-items';
import * as OtherChargeItemsAPI from './other-charge-items';
import {
  OtherChargeItem,
  OtherChargeItemCountParams,
  OtherChargeItemCreateParams,
  OtherChargeItemListParams,
  OtherChargeItemRetrieveParams,
  OtherChargeItemSetCustomFieldsParams,
  OtherChargeItemUpdateParams,
  OtherChargeItems,
  OtherChargeItemsCursorPage,
} from './other-charge-items';
import * as OtherNamesAPI from './other-names';
import {
  OtherName,
  OtherNameCountParams,
  OtherNameCreateParams,
  OtherNameListParams,
  OtherNameListResponse,
  OtherNameRetrieveParams,
  OtherNameSetCustomFieldsParams,
  OtherNameUpdateParams,
  OtherNames,
} from './other-names';
import * as PaymentMethodsAPI from './payment-methods';
import {
  PaymentMethod,
  PaymentMethodCountParams,
  PaymentMethodCreateParams,
  PaymentMethodListParams,
  PaymentMethodListResponse,
  PaymentMethodRetrieveParams,
  PaymentMethods,
} from './payment-methods';
import * as PaymentsToDepositAPI from './payments-to-deposit';
import {
  PaymentToDeposit,
  PaymentsToDeposit,
  PaymentsToDepositCountParams,
  PaymentsToDepositListParams,
  PaymentsToDepositListResponse,
} from './payments-to-deposit';
import * as PayrollWageItemsAPI from './payroll-wage-items';
import {
  PayrollWageItem,
  PayrollWageItemCountParams,
  PayrollWageItemCreateParams,
  PayrollWageItemListParams,
  PayrollWageItemListResponse,
  PayrollWageItemRetrieveParams,
  PayrollWageItems,
} from './payroll-wage-items';
import * as PreferencesAPI from './preferences';
import { PreferenceRetrieveParams, Preferences } from './preferences';
import * as PriceLevelsAPI from './price-levels';
import {
  PriceLevel,
  PriceLevelCountParams,
  PriceLevelCreateParams,
  PriceLevelListParams,
  PriceLevelListResponse,
  PriceLevelRetrieveParams,
  PriceLevelUpdateParams,
  PriceLevels,
} from './price-levels';
import * as PurchaseOrdersAPI from './purchase-orders';
import {
  PurchaseOrder,
  PurchaseOrderCountParams,
  PurchaseOrderCreateParams,
  PurchaseOrderDeleteParams,
  PurchaseOrderDeleteResponse,
  PurchaseOrderListParams,
  PurchaseOrderRetrieveParams,
  PurchaseOrderSetCustomFieldsParams,
  PurchaseOrderUpdateParams,
  PurchaseOrders,
  PurchaseOrdersCursorPage,
} from './purchase-orders';
import * as ReceivePaymentsAPI from './receive-payments';
import {
  ReceivePayment,
  ReceivePaymentCountParams,
  ReceivePaymentCreateParams,
  ReceivePaymentDeleteParams,
  ReceivePaymentDeleteResponse,
  ReceivePaymentListParams,
  ReceivePaymentRetrieveParams,
  ReceivePaymentSetCustomFieldsParams,
  ReceivePaymentUpdateParams,
  ReceivePayments,
  ReceivePaymentsCursorPage,
} from './receive-payments';
import * as ReportsAPI from './reports';
import {
  Report,
  ReportAgingParams,
  ReportBudgetSummaryParams,
  ReportCustomDetailParams,
  ReportCustomSummaryParams,
  ReportGeneralDetailParams,
  ReportGeneralSummaryParams,
  ReportJobParams,
  ReportPayrollDetailParams,
  ReportPayrollSummaryParams,
  ReportTimeParams,
  Reports,
} from './reports';
import * as SalesOrdersAPI from './sales-orders';
import {
  SalesOrder,
  SalesOrderCountParams,
  SalesOrderCreateParams,
  SalesOrderDeleteParams,
  SalesOrderDeleteResponse,
  SalesOrderListParams,
  SalesOrderRetrieveParams,
  SalesOrderSetCustomFieldsParams,
  SalesOrderUpdateParams,
  SalesOrders,
  SalesOrdersCursorPage,
} from './sales-orders';
import * as SalesReceiptsAPI from './sales-receipts';
import {
  SalesReceipt,
  SalesReceiptCountParams,
  SalesReceiptCreateParams,
  SalesReceiptDeleteParams,
  SalesReceiptDeleteResponse,
  SalesReceiptListParams,
  SalesReceiptRetrieveParams,
  SalesReceiptSetCustomFieldsParams,
  SalesReceiptUpdateParams,
  SalesReceiptVoidParams,
  SalesReceiptVoidResponse,
  SalesReceipts,
  SalesReceiptsCursorPage,
} from './sales-receipts';
import * as SalesRepresentativesAPI from './sales-representatives';
import {
  SalesRepresentative,
  SalesRepresentativeCountParams,
  SalesRepresentativeCreateParams,
  SalesRepresentativeListParams,
  SalesRepresentativeListResponse,
  SalesRepresentativeRetrieveParams,
  SalesRepresentativeUpdateParams,
  SalesRepresentatives,
} from './sales-representatives';
import * as SalesTaxCodesAPI from './sales-tax-codes';
import {
  SalesTaxCode,
  SalesTaxCodeCountParams,
  SalesTaxCodeCreateParams,
  SalesTaxCodeListParams,
  SalesTaxCodeListResponse,
  SalesTaxCodeRetrieveParams,
  SalesTaxCodeUpdateParams,
  SalesTaxCodes,
} from './sales-tax-codes';
import * as SalesTaxGroupItemsAPI from './sales-tax-group-items';
import {
  SalesTaxGroupItem,
  SalesTaxGroupItemCountParams,
  SalesTaxGroupItemCreateParams,
  SalesTaxGroupItemListParams,
  SalesTaxGroupItemRetrieveParams,
  SalesTaxGroupItemSetCustomFieldsParams,
  SalesTaxGroupItemUpdateParams,
  SalesTaxGroupItems,
  SalesTaxGroupItemsCursorPage,
} from './sales-tax-group-items';
import * as SalesTaxItemsAPI from './sales-tax-items';
import {
  SalesTaxItem,
  SalesTaxItemCountParams,
  SalesTaxItemCreateParams,
  SalesTaxItemListParams,
  SalesTaxItemRetrieveParams,
  SalesTaxItemSetCustomFieldsParams,
  SalesTaxItemUpdateParams,
  SalesTaxItems,
  SalesTaxItemsCursorPage,
} from './sales-tax-items';
import * as SalesTaxPaymentChecksAPI from './sales-tax-payment-checks';
import {
  SalesTaxPaymentCheck,
  SalesTaxPaymentCheckCountParams,
  SalesTaxPaymentCheckCreateParams,
  SalesTaxPaymentCheckDeleteParams,
  SalesTaxPaymentCheckDeleteResponse,
  SalesTaxPaymentCheckListParams,
  SalesTaxPaymentCheckRetrieveParams,
  SalesTaxPaymentCheckSetCustomFieldsParams,
  SalesTaxPaymentCheckUpdateParams,
  SalesTaxPaymentChecks,
  SalesTaxPaymentChecksCursorPage,
} from './sales-tax-payment-checks';
import * as ServiceItemsAPI from './service-items';
import {
  ServiceItem,
  ServiceItemCountParams,
  ServiceItemCreateParams,
  ServiceItemListParams,
  ServiceItemRetrieveParams,
  ServiceItemSetCustomFieldsParams,
  ServiceItemUpdateParams,
  ServiceItems,
  ServiceItemsCursorPage,
} from './service-items';
import * as ShippingMethodsAPI from './shipping-methods';
import {
  ShippingMethod,
  ShippingMethodCountParams,
  ShippingMethodCreateParams,
  ShippingMethodListParams,
  ShippingMethodListResponse,
  ShippingMethodRetrieveParams,
  ShippingMethods,
} from './shipping-methods';
import * as StandardTermsAPI from './standard-terms';
import {
  StandardTerm,
  StandardTermCountParams,
  StandardTermCreateParams,
  StandardTermListParams,
  StandardTermListResponse,
  StandardTermRetrieveParams,
  StandardTerms,
} from './standard-terms';
import * as SubtotalItemsAPI from './subtotal-items';
import {
  SubtotalItem,
  SubtotalItemCountParams,
  SubtotalItemCreateParams,
  SubtotalItemListParams,
  SubtotalItemRetrieveParams,
  SubtotalItemSetCustomFieldsParams,
  SubtotalItemUpdateParams,
  SubtotalItems,
  SubtotalItemsCursorPage,
} from './subtotal-items';
import * as TemplatesAPI from './templates';
import {
  Template,
  TemplateCountParams,
  TemplateListParams,
  TemplateListResponse,
  Templates,
} from './templates';
import * as TimeTrackingActivitiesAPI from './time-tracking-activities';
import {
  TimeTrackingActivities,
  TimeTrackingActivitiesCursorPage,
  TimeTrackingActivity,
  TimeTrackingActivityCountParams,
  TimeTrackingActivityCreateParams,
  TimeTrackingActivityDeleteParams,
  TimeTrackingActivityDeleteResponse,
  TimeTrackingActivityListParams,
  TimeTrackingActivityRetrieveParams,
  TimeTrackingActivityUpdateParams,
} from './time-tracking-activities';
import * as TransactionsAPI from './transactions';
import {
  Transaction,
  TransactionCountParams,
  TransactionListParams,
  TransactionRetrieveParams,
  Transactions,
  TransactionsCursorPage,
} from './transactions';
import * as TransfersAPI from './transfers';
import {
  Transfer,
  TransferCountParams,
  TransferCreateParams,
  TransferListParams,
  TransferRetrieveParams,
  TransferUpdateParams,
  Transfers,
  TransfersCursorPage,
} from './transfers';
import * as UnitOfMeasureSetsAPI from './unit-of-measure-sets';
import {
  UnitOfMeasureSet,
  UnitOfMeasureSetCountParams,
  UnitOfMeasureSetCreateParams,
  UnitOfMeasureSetListParams,
  UnitOfMeasureSetListResponse,
  UnitOfMeasureSetRetrieveParams,
  UnitOfMeasureSets,
} from './unit-of-measure-sets';
import * as VendorCreditsAPI from './vendor-credits';
import {
  VendorCredit,
  VendorCreditCountParams,
  VendorCreditCreateParams,
  VendorCreditDeleteParams,
  VendorCreditDeleteResponse,
  VendorCreditListParams,
  VendorCreditRetrieveParams,
  VendorCreditSetCustomFieldsParams,
  VendorCreditUpdateParams,
  VendorCreditVoidParams,
  VendorCreditVoidResponse,
  VendorCredits,
  VendorCreditsCursorPage,
} from './vendor-credits';
import * as VendorsAPI from './vendors';
import {
  Vendor,
  VendorCountParams,
  VendorCreateParams,
  VendorListParams,
  VendorRetrieveParams,
  VendorSetCustomFieldsParams,
  VendorUpdateParams,
  Vendors,
  VendorsCursorPage,
} from './vendors';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';

export class Qbd extends APIResource {
  accountTaxLines: AccountTaxLinesAPI.AccountTaxLines = new AccountTaxLinesAPI.AccountTaxLines(this._client);
  accounts: AccountsAPI.Accounts = new AccountsAPI.Accounts(this._client);
  billCheckPayments: BillCheckPaymentsAPI.BillCheckPayments = new BillCheckPaymentsAPI.BillCheckPayments(
    this._client,
  );
  billCreditCardPayments: BillCreditCardPaymentsAPI.BillCreditCardPayments =
    new BillCreditCardPaymentsAPI.BillCreditCardPayments(this._client);
  bills: BillsAPI.Bills = new BillsAPI.Bills(this._client);
  billsToPay: BillsToPayAPI.BillsToPay = new BillsToPayAPI.BillsToPay(this._client);
  buildAssemblies: BuildAssembliesAPI.BuildAssemblies = new BuildAssembliesAPI.BuildAssemblies(this._client);
  checks: ChecksAPI.Checks = new ChecksAPI.Checks(this._client);
  classes: ClassesAPI.Classes = new ClassesAPI.Classes(this._client);
  company: CompanyAPI.CompanyResource = new CompanyAPI.CompanyResource(this._client);
  creditCardCharges: CreditCardChargesAPI.CreditCardCharges = new CreditCardChargesAPI.CreditCardCharges(
    this._client,
  );
  creditCardCredits: CreditCardCreditsAPI.CreditCardCredits = new CreditCardCreditsAPI.CreditCardCredits(
    this._client,
  );
  creditCardRefunds: CreditCardRefundsAPI.CreditCardRefunds = new CreditCardRefundsAPI.CreditCardRefunds(
    this._client,
  );
  creditMemos: CreditMemosAPI.CreditMemos = new CreditMemosAPI.CreditMemos(this._client);
  currencies: CurrenciesAPI.Currencies = new CurrenciesAPI.Currencies(this._client);
  customFieldDefinitions: CustomFieldDefinitionsAPI.CustomFieldDefinitions =
    new CustomFieldDefinitionsAPI.CustomFieldDefinitions(this._client);
  customerTypes: CustomerTypesAPI.CustomerTypes = new CustomerTypesAPI.CustomerTypes(this._client);
  customers: CustomersAPI.Customers = new CustomersAPI.Customers(this._client);
  dateDrivenTerms: DateDrivenTermsAPI.DateDrivenTerms = new DateDrivenTermsAPI.DateDrivenTerms(this._client);
  deletedListObjects: DeletedListObjectsAPI.DeletedListObjects = new DeletedListObjectsAPI.DeletedListObjects(
    this._client,
  );
  deletedTransactions: DeletedTransactionsAPI.DeletedTransactions =
    new DeletedTransactionsAPI.DeletedTransactions(this._client);
  deposits: DepositsAPI.Deposits = new DepositsAPI.Deposits(this._client);
  discountItems: DiscountItemsAPI.DiscountItems = new DiscountItemsAPI.DiscountItems(this._client);
  employees: EmployeesAPI.Employees = new EmployeesAPI.Employees(this._client);
  estimates: EstimatesAPI.Estimates = new EstimatesAPI.Estimates(this._client);
  inventoryAdjustments: InventoryAdjustmentsAPI.InventoryAdjustments =
    new InventoryAdjustmentsAPI.InventoryAdjustments(this._client);
  inventoryAssemblyItems: InventoryAssemblyItemsAPI.InventoryAssemblyItems =
    new InventoryAssemblyItemsAPI.InventoryAssemblyItems(this._client);
  inventoryItems: InventoryItemsAPI.InventoryItems = new InventoryItemsAPI.InventoryItems(this._client);
  inventorySites: InventorySitesAPI.InventorySites = new InventorySitesAPI.InventorySites(this._client);
  invoices: InvoicesAPI.Invoices = new InvoicesAPI.Invoices(this._client);
  itemGroups: ItemGroupsAPI.ItemGroups = new ItemGroupsAPI.ItemGroups(this._client);
  itemReceipts: ItemReceiptsAPI.ItemReceipts = new ItemReceiptsAPI.ItemReceipts(this._client);
  itemSites: ItemSitesAPI.ItemSites = new ItemSitesAPI.ItemSites(this._client);
  journalEntries: JournalEntriesAPI.JournalEntries = new JournalEntriesAPI.JournalEntries(this._client);
  nonInventoryItems: NonInventoryItemsAPI.NonInventoryItems = new NonInventoryItemsAPI.NonInventoryItems(
    this._client,
  );
  otherChargeItems: OtherChargeItemsAPI.OtherChargeItems = new OtherChargeItemsAPI.OtherChargeItems(
    this._client,
  );
  otherNames: OtherNamesAPI.OtherNames = new OtherNamesAPI.OtherNames(this._client);
  paymentMethods: PaymentMethodsAPI.PaymentMethods = new PaymentMethodsAPI.PaymentMethods(this._client);
  paymentsToDeposit: PaymentsToDepositAPI.PaymentsToDeposit = new PaymentsToDepositAPI.PaymentsToDeposit(
    this._client,
  );
  payrollWageItems: PayrollWageItemsAPI.PayrollWageItems = new PayrollWageItemsAPI.PayrollWageItems(
    this._client,
  );
  preferences: PreferencesAPI.Preferences = new PreferencesAPI.Preferences(this._client);
  priceLevels: PriceLevelsAPI.PriceLevels = new PriceLevelsAPI.PriceLevels(this._client);
  purchaseOrders: PurchaseOrdersAPI.PurchaseOrders = new PurchaseOrdersAPI.PurchaseOrders(this._client);
  receivePayments: ReceivePaymentsAPI.ReceivePayments = new ReceivePaymentsAPI.ReceivePayments(this._client);
  reports: ReportsAPI.Reports = new ReportsAPI.Reports(this._client);
  salesOrders: SalesOrdersAPI.SalesOrders = new SalesOrdersAPI.SalesOrders(this._client);
  salesReceipts: SalesReceiptsAPI.SalesReceipts = new SalesReceiptsAPI.SalesReceipts(this._client);
  salesRepresentatives: SalesRepresentativesAPI.SalesRepresentatives =
    new SalesRepresentativesAPI.SalesRepresentatives(this._client);
  salesTaxCodes: SalesTaxCodesAPI.SalesTaxCodes = new SalesTaxCodesAPI.SalesTaxCodes(this._client);
  salesTaxGroupItems: SalesTaxGroupItemsAPI.SalesTaxGroupItems = new SalesTaxGroupItemsAPI.SalesTaxGroupItems(
    this._client,
  );
  salesTaxItems: SalesTaxItemsAPI.SalesTaxItems = new SalesTaxItemsAPI.SalesTaxItems(this._client);
  salesTaxPaymentChecks: SalesTaxPaymentChecksAPI.SalesTaxPaymentChecks =
    new SalesTaxPaymentChecksAPI.SalesTaxPaymentChecks(this._client);
  serviceItems: ServiceItemsAPI.ServiceItems = new ServiceItemsAPI.ServiceItems(this._client);
  shippingMethods: ShippingMethodsAPI.ShippingMethods = new ShippingMethodsAPI.ShippingMethods(this._client);
  standardTerms: StandardTermsAPI.StandardTerms = new StandardTermsAPI.StandardTerms(this._client);
  subtotalItems: SubtotalItemsAPI.SubtotalItems = new SubtotalItemsAPI.SubtotalItems(this._client);
  templates: TemplatesAPI.Templates = new TemplatesAPI.Templates(this._client);
  timeTrackingActivities: TimeTrackingActivitiesAPI.TimeTrackingActivities =
    new TimeTrackingActivitiesAPI.TimeTrackingActivities(this._client);
  transactions: TransactionsAPI.Transactions = new TransactionsAPI.Transactions(this._client);
  transfers: TransfersAPI.Transfers = new TransfersAPI.Transfers(this._client);
  unitOfMeasureSets: UnitOfMeasureSetsAPI.UnitOfMeasureSets = new UnitOfMeasureSetsAPI.UnitOfMeasureSets(
    this._client,
  );
  vendorCredits: VendorCreditsAPI.VendorCredits = new VendorCreditsAPI.VendorCredits(this._client);
  vendors: VendorsAPI.Vendors = new VendorsAPI.Vendors(this._client);

  /**
   * Checks whether the specified QuickBooks Desktop connection is active and can
   * process requests end-to-end. This is useful for showing a "connection status"
   * indicator in your app. If an error occurs, the typical Conductor error response
   * will be returned. As with any request to QuickBooks Desktop, the health check
   * may fail if the application is not running, the wrong company file is open, or
   * if a modal dialog is open. Timeout is 60 seconds.
   *
   * @example
   * ```ts
   * const response = await conductor.qbd.healthCheck({
   *   conductorEndUserId: 'end_usr_1234567abcdefg',
   * });
   * ```
   */
  healthCheck(params: QbdHealthCheckParams, options?: RequestOptions): APIPromise<QbdHealthCheckResponse> {
    const { conductorEndUserId } = params;
    return this._client.get('/quickbooks-desktop/health-check', {
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }
}

export interface Count {
  /**
   * The total number of objects that match the filters.
   */
  count: number;

  /**
   * The type of object. This value is always `"count"`.
   */
  objectType: 'count';
}

export interface QbdHealthCheckResponse {
  /**
   * The time, in milliseconds, that it took to perform the health check end-to-end.
   */
  duration: number;

  /**
   * The status of the health check.
   */
  status: 'ok';
}

export interface QbdHealthCheckParams {
  /**
   * The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;
}

Qbd.AccountTaxLines = AccountTaxLines;
Qbd.Accounts = Accounts;
Qbd.BillCheckPayments = BillCheckPayments;
Qbd.BillCreditCardPayments = BillCreditCardPayments;
Qbd.Bills = Bills;
Qbd.BillsToPay = BillsToPay;
Qbd.BuildAssemblies = BuildAssemblies;
Qbd.Checks = Checks;
Qbd.Classes = Classes;
Qbd.CompanyResource = CompanyResource;
Qbd.CreditCardCharges = CreditCardCharges;
Qbd.CreditCardCredits = CreditCardCredits;
Qbd.CreditCardRefunds = CreditCardRefunds;
Qbd.CreditMemos = CreditMemos;
Qbd.Currencies = Currencies;
Qbd.CustomFieldDefinitions = CustomFieldDefinitions;
Qbd.CustomerTypes = CustomerTypes;
Qbd.Customers = Customers;
Qbd.DateDrivenTerms = DateDrivenTerms;
Qbd.DeletedListObjects = DeletedListObjects;
Qbd.DeletedTransactions = DeletedTransactions;
Qbd.Deposits = Deposits;
Qbd.DiscountItems = DiscountItems;
Qbd.Employees = Employees;
Qbd.Estimates = Estimates;
Qbd.InventoryAdjustments = InventoryAdjustments;
Qbd.InventoryAssemblyItems = InventoryAssemblyItems;
Qbd.InventoryItems = InventoryItems;
Qbd.InventorySites = InventorySites;
Qbd.Invoices = Invoices;
Qbd.ItemGroups = ItemGroups;
Qbd.ItemReceipts = ItemReceipts;
Qbd.ItemSites = ItemSites;
Qbd.JournalEntries = JournalEntries;
Qbd.NonInventoryItems = NonInventoryItems;
Qbd.OtherChargeItems = OtherChargeItems;
Qbd.OtherNames = OtherNames;
Qbd.PaymentMethods = PaymentMethods;
Qbd.PaymentsToDeposit = PaymentsToDeposit;
Qbd.PayrollWageItems = PayrollWageItems;
Qbd.PriceLevels = PriceLevels;
Qbd.PurchaseOrders = PurchaseOrders;
Qbd.ReceivePayments = ReceivePayments;
Qbd.Reports = Reports;
Qbd.SalesOrders = SalesOrders;
Qbd.SalesReceipts = SalesReceipts;
Qbd.SalesRepresentatives = SalesRepresentatives;
Qbd.SalesTaxCodes = SalesTaxCodes;
Qbd.SalesTaxGroupItems = SalesTaxGroupItems;
Qbd.SalesTaxItems = SalesTaxItems;
Qbd.SalesTaxPaymentChecks = SalesTaxPaymentChecks;
Qbd.ServiceItems = ServiceItems;
Qbd.ShippingMethods = ShippingMethods;
Qbd.StandardTerms = StandardTerms;
Qbd.SubtotalItems = SubtotalItems;
Qbd.Templates = Templates;
Qbd.TimeTrackingActivities = TimeTrackingActivities;
Qbd.Transactions = Transactions;
Qbd.Transfers = Transfers;
Qbd.UnitOfMeasureSets = UnitOfMeasureSets;
Qbd.VendorCredits = VendorCredits;
Qbd.Vendors = Vendors;

export declare namespace Qbd {
  export {
    type Count as Count,
    type QbdHealthCheckResponse as QbdHealthCheckResponse,
    type QbdHealthCheckParams as QbdHealthCheckParams,
  };

  export {
    AccountTaxLines as AccountTaxLines,
    type AccountTaxLine as AccountTaxLine,
    type AccountTaxLineListResponse as AccountTaxLineListResponse,
    type AccountTaxLineListParams as AccountTaxLineListParams,
  };

  export {
    Accounts as Accounts,
    type Account as Account,
    type AccountListResponse as AccountListResponse,
    type AccountCreateParams as AccountCreateParams,
    type AccountRetrieveParams as AccountRetrieveParams,
    type AccountUpdateParams as AccountUpdateParams,
    type AccountListParams as AccountListParams,
    type AccountCountParams as AccountCountParams,
    type AccountSetCustomFieldsParams as AccountSetCustomFieldsParams,
  };

  export {
    BillCheckPayments as BillCheckPayments,
    type BillCheckPayment as BillCheckPayment,
    type BillCheckPaymentDeleteResponse as BillCheckPaymentDeleteResponse,
    type BillCheckPaymentVoidResponse as BillCheckPaymentVoidResponse,
    type BillCheckPaymentsCursorPage as BillCheckPaymentsCursorPage,
    type BillCheckPaymentCreateParams as BillCheckPaymentCreateParams,
    type BillCheckPaymentRetrieveParams as BillCheckPaymentRetrieveParams,
    type BillCheckPaymentUpdateParams as BillCheckPaymentUpdateParams,
    type BillCheckPaymentListParams as BillCheckPaymentListParams,
    type BillCheckPaymentDeleteParams as BillCheckPaymentDeleteParams,
    type BillCheckPaymentCountParams as BillCheckPaymentCountParams,
    type BillCheckPaymentSetCustomFieldsParams as BillCheckPaymentSetCustomFieldsParams,
    type BillCheckPaymentVoidParams as BillCheckPaymentVoidParams,
  };

  export {
    BillCreditCardPayments as BillCreditCardPayments,
    type BillCreditCardPayment as BillCreditCardPayment,
    type BillCreditCardPaymentDeleteResponse as BillCreditCardPaymentDeleteResponse,
    type BillCreditCardPaymentVoidResponse as BillCreditCardPaymentVoidResponse,
    type BillCreditCardPaymentsCursorPage as BillCreditCardPaymentsCursorPage,
    type BillCreditCardPaymentCreateParams as BillCreditCardPaymentCreateParams,
    type BillCreditCardPaymentRetrieveParams as BillCreditCardPaymentRetrieveParams,
    type BillCreditCardPaymentListParams as BillCreditCardPaymentListParams,
    type BillCreditCardPaymentDeleteParams as BillCreditCardPaymentDeleteParams,
    type BillCreditCardPaymentCountParams as BillCreditCardPaymentCountParams,
    type BillCreditCardPaymentSetCustomFieldsParams as BillCreditCardPaymentSetCustomFieldsParams,
    type BillCreditCardPaymentVoidParams as BillCreditCardPaymentVoidParams,
  };

  export {
    Bills as Bills,
    type Bill as Bill,
    type BillDeleteResponse as BillDeleteResponse,
    type BillVoidResponse as BillVoidResponse,
    type BillsCursorPage as BillsCursorPage,
    type BillCreateParams as BillCreateParams,
    type BillRetrieveParams as BillRetrieveParams,
    type BillUpdateParams as BillUpdateParams,
    type BillListParams as BillListParams,
    type BillDeleteParams as BillDeleteParams,
    type BillCountParams as BillCountParams,
    type BillSetCustomFieldsParams as BillSetCustomFieldsParams,
    type BillVoidParams as BillVoidParams,
  };

  export {
    BillsToPay as BillsToPay,
    type BillToPay as BillToPay,
    type BillsToPayListResponse as BillsToPayListResponse,
    type BillsToPayListParams as BillsToPayListParams,
    type BillsToPayCountParams as BillsToPayCountParams,
  };

  export {
    BuildAssemblies as BuildAssemblies,
    type BuildAssembly as BuildAssembly,
    type BuildAssemblyDeleteResponse as BuildAssemblyDeleteResponse,
    type BuildAssembliesCursorPage as BuildAssembliesCursorPage,
    type BuildAssemblyCreateParams as BuildAssemblyCreateParams,
    type BuildAssemblyRetrieveParams as BuildAssemblyRetrieveParams,
    type BuildAssemblyUpdateParams as BuildAssemblyUpdateParams,
    type BuildAssemblyListParams as BuildAssemblyListParams,
    type BuildAssemblyDeleteParams as BuildAssemblyDeleteParams,
    type BuildAssemblyCountParams as BuildAssemblyCountParams,
    type BuildAssemblySetCustomFieldsParams as BuildAssemblySetCustomFieldsParams,
  };

  export {
    Checks as Checks,
    type Check as Check,
    type CheckDeleteResponse as CheckDeleteResponse,
    type CheckVoidResponse as CheckVoidResponse,
    type ChecksCursorPage as ChecksCursorPage,
    type CheckCreateParams as CheckCreateParams,
    type CheckRetrieveParams as CheckRetrieveParams,
    type CheckUpdateParams as CheckUpdateParams,
    type CheckListParams as CheckListParams,
    type CheckDeleteParams as CheckDeleteParams,
    type CheckCountParams as CheckCountParams,
    type CheckSetCustomFieldsParams as CheckSetCustomFieldsParams,
    type CheckVoidParams as CheckVoidParams,
  };

  export {
    Classes as Classes,
    type Class as Class,
    type ClassListResponse as ClassListResponse,
    type ClassCreateParams as ClassCreateParams,
    type ClassRetrieveParams as ClassRetrieveParams,
    type ClassUpdateParams as ClassUpdateParams,
    type ClassListParams as ClassListParams,
    type ClassCountParams as ClassCountParams,
  };

  export {
    CompanyResource as CompanyResource,
    type Company as Company,
    type CompanyRetrieveParams as CompanyRetrieveParams,
  };

  export {
    CreditCardCharges as CreditCardCharges,
    type CreditCardCharge as CreditCardCharge,
    type CreditCardChargeDeleteResponse as CreditCardChargeDeleteResponse,
    type CreditCardChargeVoidResponse as CreditCardChargeVoidResponse,
    type CreditCardChargesCursorPage as CreditCardChargesCursorPage,
    type CreditCardChargeCreateParams as CreditCardChargeCreateParams,
    type CreditCardChargeRetrieveParams as CreditCardChargeRetrieveParams,
    type CreditCardChargeUpdateParams as CreditCardChargeUpdateParams,
    type CreditCardChargeListParams as CreditCardChargeListParams,
    type CreditCardChargeDeleteParams as CreditCardChargeDeleteParams,
    type CreditCardChargeCountParams as CreditCardChargeCountParams,
    type CreditCardChargeSetCustomFieldsParams as CreditCardChargeSetCustomFieldsParams,
    type CreditCardChargeVoidParams as CreditCardChargeVoidParams,
  };

  export {
    CreditCardCredits as CreditCardCredits,
    type CreditCardCredit as CreditCardCredit,
    type CreditCardCreditDeleteResponse as CreditCardCreditDeleteResponse,
    type CreditCardCreditVoidResponse as CreditCardCreditVoidResponse,
    type CreditCardCreditsCursorPage as CreditCardCreditsCursorPage,
    type CreditCardCreditCreateParams as CreditCardCreditCreateParams,
    type CreditCardCreditRetrieveParams as CreditCardCreditRetrieveParams,
    type CreditCardCreditUpdateParams as CreditCardCreditUpdateParams,
    type CreditCardCreditListParams as CreditCardCreditListParams,
    type CreditCardCreditDeleteParams as CreditCardCreditDeleteParams,
    type CreditCardCreditCountParams as CreditCardCreditCountParams,
    type CreditCardCreditSetCustomFieldsParams as CreditCardCreditSetCustomFieldsParams,
    type CreditCardCreditVoidParams as CreditCardCreditVoidParams,
  };

  export {
    CreditCardRefunds as CreditCardRefunds,
    type CreditCardRefund as CreditCardRefund,
    type CreditCardRefundDeleteResponse as CreditCardRefundDeleteResponse,
    type CreditCardRefundVoidResponse as CreditCardRefundVoidResponse,
    type CreditCardRefundsCursorPage as CreditCardRefundsCursorPage,
    type CreditCardRefundCreateParams as CreditCardRefundCreateParams,
    type CreditCardRefundRetrieveParams as CreditCardRefundRetrieveParams,
    type CreditCardRefundListParams as CreditCardRefundListParams,
    type CreditCardRefundDeleteParams as CreditCardRefundDeleteParams,
    type CreditCardRefundCountParams as CreditCardRefundCountParams,
    type CreditCardRefundSetCustomFieldsParams as CreditCardRefundSetCustomFieldsParams,
    type CreditCardRefundVoidParams as CreditCardRefundVoidParams,
  };

  export {
    CreditMemos as CreditMemos,
    type CreditMemo as CreditMemo,
    type CreditMemoDeleteResponse as CreditMemoDeleteResponse,
    type CreditMemoVoidResponse as CreditMemoVoidResponse,
    type CreditMemosCursorPage as CreditMemosCursorPage,
    type CreditMemoCreateParams as CreditMemoCreateParams,
    type CreditMemoRetrieveParams as CreditMemoRetrieveParams,
    type CreditMemoUpdateParams as CreditMemoUpdateParams,
    type CreditMemoListParams as CreditMemoListParams,
    type CreditMemoDeleteParams as CreditMemoDeleteParams,
    type CreditMemoCountParams as CreditMemoCountParams,
    type CreditMemoSetCustomFieldsParams as CreditMemoSetCustomFieldsParams,
    type CreditMemoVoidParams as CreditMemoVoidParams,
  };

  export {
    Currencies as Currencies,
    type Currency as Currency,
    type CurrencyListResponse as CurrencyListResponse,
    type CurrencyCreateParams as CurrencyCreateParams,
    type CurrencyRetrieveParams as CurrencyRetrieveParams,
    type CurrencyUpdateParams as CurrencyUpdateParams,
    type CurrencyListParams as CurrencyListParams,
    type CurrencyCountParams as CurrencyCountParams,
  };

  export {
    CustomFieldDefinitions as CustomFieldDefinitions,
    type CustomFieldDefinition as CustomFieldDefinition,
    type CustomFieldDefinitionListResponse as CustomFieldDefinitionListResponse,
    type CustomFieldDefinitionDeleteResponse as CustomFieldDefinitionDeleteResponse,
    type CustomFieldDefinitionCreateParams as CustomFieldDefinitionCreateParams,
    type CustomFieldDefinitionUpdateParams as CustomFieldDefinitionUpdateParams,
    type CustomFieldDefinitionListParams as CustomFieldDefinitionListParams,
    type CustomFieldDefinitionDeleteParams as CustomFieldDefinitionDeleteParams,
    type CustomFieldDefinitionCountParams as CustomFieldDefinitionCountParams,
  };

  export {
    CustomerTypes as CustomerTypes,
    type CustomerType as CustomerType,
    type CustomerTypeListResponse as CustomerTypeListResponse,
    type CustomerTypeCreateParams as CustomerTypeCreateParams,
    type CustomerTypeRetrieveParams as CustomerTypeRetrieveParams,
    type CustomerTypeListParams as CustomerTypeListParams,
    type CustomerTypeCountParams as CustomerTypeCountParams,
  };

  export {
    Customers as Customers,
    type Customer as Customer,
    type CustomersCursorPage as CustomersCursorPage,
    type CustomerCreateParams as CustomerCreateParams,
    type CustomerRetrieveParams as CustomerRetrieveParams,
    type CustomerUpdateParams as CustomerUpdateParams,
    type CustomerListParams as CustomerListParams,
    type CustomerCountParams as CustomerCountParams,
    type CustomerSetCustomFieldsParams as CustomerSetCustomFieldsParams,
  };

  export {
    DateDrivenTerms as DateDrivenTerms,
    type DateDrivenTerm as DateDrivenTerm,
    type DateDrivenTermListResponse as DateDrivenTermListResponse,
    type DateDrivenTermCreateParams as DateDrivenTermCreateParams,
    type DateDrivenTermRetrieveParams as DateDrivenTermRetrieveParams,
    type DateDrivenTermListParams as DateDrivenTermListParams,
    type DateDrivenTermCountParams as DateDrivenTermCountParams,
  };

  export {
    DeletedListObjects as DeletedListObjects,
    type DeletedListObject as DeletedListObject,
    type DeletedListObjectListResponse as DeletedListObjectListResponse,
    type DeletedListObjectListParams as DeletedListObjectListParams,
    type DeletedListObjectCountParams as DeletedListObjectCountParams,
  };

  export {
    DeletedTransactions as DeletedTransactions,
    type DeletedTransaction as DeletedTransaction,
    type DeletedTransactionListResponse as DeletedTransactionListResponse,
    type DeletedTransactionListParams as DeletedTransactionListParams,
    type DeletedTransactionCountParams as DeletedTransactionCountParams,
  };

  export {
    Deposits as Deposits,
    type Deposit as Deposit,
    type DepositDeleteResponse as DepositDeleteResponse,
    type DepositVoidResponse as DepositVoidResponse,
    type DepositsCursorPage as DepositsCursorPage,
    type DepositCreateParams as DepositCreateParams,
    type DepositRetrieveParams as DepositRetrieveParams,
    type DepositUpdateParams as DepositUpdateParams,
    type DepositListParams as DepositListParams,
    type DepositDeleteParams as DepositDeleteParams,
    type DepositCountParams as DepositCountParams,
    type DepositSetCustomFieldsParams as DepositSetCustomFieldsParams,
    type DepositVoidParams as DepositVoidParams,
  };

  export {
    DiscountItems as DiscountItems,
    type DiscountItem as DiscountItem,
    type DiscountItemsCursorPage as DiscountItemsCursorPage,
    type DiscountItemCreateParams as DiscountItemCreateParams,
    type DiscountItemRetrieveParams as DiscountItemRetrieveParams,
    type DiscountItemUpdateParams as DiscountItemUpdateParams,
    type DiscountItemListParams as DiscountItemListParams,
    type DiscountItemCountParams as DiscountItemCountParams,
    type DiscountItemSetCustomFieldsParams as DiscountItemSetCustomFieldsParams,
  };

  export {
    Employees as Employees,
    type Employee as Employee,
    type EmployeeListResponse as EmployeeListResponse,
    type EmployeeCreateParams as EmployeeCreateParams,
    type EmployeeRetrieveParams as EmployeeRetrieveParams,
    type EmployeeUpdateParams as EmployeeUpdateParams,
    type EmployeeListParams as EmployeeListParams,
    type EmployeeCountParams as EmployeeCountParams,
    type EmployeeSetCustomFieldsParams as EmployeeSetCustomFieldsParams,
  };

  export {
    Estimates as Estimates,
    type Estimate as Estimate,
    type EstimateDeleteResponse as EstimateDeleteResponse,
    type EstimatesCursorPage as EstimatesCursorPage,
    type EstimateCreateParams as EstimateCreateParams,
    type EstimateRetrieveParams as EstimateRetrieveParams,
    type EstimateUpdateParams as EstimateUpdateParams,
    type EstimateListParams as EstimateListParams,
    type EstimateDeleteParams as EstimateDeleteParams,
    type EstimateCountParams as EstimateCountParams,
    type EstimateSetCustomFieldsParams as EstimateSetCustomFieldsParams,
  };

  export {
    InventoryAdjustments as InventoryAdjustments,
    type InventoryAdjustment as InventoryAdjustment,
    type InventoryAdjustmentListResponse as InventoryAdjustmentListResponse,
    type InventoryAdjustmentDeleteResponse as InventoryAdjustmentDeleteResponse,
    type InventoryAdjustmentVoidResponse as InventoryAdjustmentVoidResponse,
    type InventoryAdjustmentCreateParams as InventoryAdjustmentCreateParams,
    type InventoryAdjustmentRetrieveParams as InventoryAdjustmentRetrieveParams,
    type InventoryAdjustmentUpdateParams as InventoryAdjustmentUpdateParams,
    type InventoryAdjustmentListParams as InventoryAdjustmentListParams,
    type InventoryAdjustmentDeleteParams as InventoryAdjustmentDeleteParams,
    type InventoryAdjustmentCountParams as InventoryAdjustmentCountParams,
    type InventoryAdjustmentSetCustomFieldsParams as InventoryAdjustmentSetCustomFieldsParams,
    type InventoryAdjustmentVoidParams as InventoryAdjustmentVoidParams,
  };

  export {
    InventoryAssemblyItems as InventoryAssemblyItems,
    type InventoryAssemblyItem as InventoryAssemblyItem,
    type InventoryAssemblyItemsCursorPage as InventoryAssemblyItemsCursorPage,
    type InventoryAssemblyItemCreateParams as InventoryAssemblyItemCreateParams,
    type InventoryAssemblyItemRetrieveParams as InventoryAssemblyItemRetrieveParams,
    type InventoryAssemblyItemUpdateParams as InventoryAssemblyItemUpdateParams,
    type InventoryAssemblyItemListParams as InventoryAssemblyItemListParams,
    type InventoryAssemblyItemCountParams as InventoryAssemblyItemCountParams,
    type InventoryAssemblyItemSetCustomFieldsParams as InventoryAssemblyItemSetCustomFieldsParams,
  };

  export {
    InventoryItems as InventoryItems,
    type InventoryItem as InventoryItem,
    type InventoryItemsCursorPage as InventoryItemsCursorPage,
    type InventoryItemCreateParams as InventoryItemCreateParams,
    type InventoryItemRetrieveParams as InventoryItemRetrieveParams,
    type InventoryItemUpdateParams as InventoryItemUpdateParams,
    type InventoryItemListParams as InventoryItemListParams,
    type InventoryItemCountParams as InventoryItemCountParams,
    type InventoryItemSetCustomFieldsParams as InventoryItemSetCustomFieldsParams,
  };

  export {
    InventorySites as InventorySites,
    type InventorySite as InventorySite,
    type InventorySiteListResponse as InventorySiteListResponse,
    type InventorySiteCreateParams as InventorySiteCreateParams,
    type InventorySiteRetrieveParams as InventorySiteRetrieveParams,
    type InventorySiteUpdateParams as InventorySiteUpdateParams,
    type InventorySiteListParams as InventorySiteListParams,
    type InventorySiteCountParams as InventorySiteCountParams,
  };

  export {
    Invoices as Invoices,
    type Invoice as Invoice,
    type InvoiceDeleteResponse as InvoiceDeleteResponse,
    type InvoiceVoidResponse as InvoiceVoidResponse,
    type InvoicesCursorPage as InvoicesCursorPage,
    type InvoiceCreateParams as InvoiceCreateParams,
    type InvoiceRetrieveParams as InvoiceRetrieveParams,
    type InvoiceUpdateParams as InvoiceUpdateParams,
    type InvoiceListParams as InvoiceListParams,
    type InvoiceDeleteParams as InvoiceDeleteParams,
    type InvoiceCountParams as InvoiceCountParams,
    type InvoiceSetCustomFieldsParams as InvoiceSetCustomFieldsParams,
    type InvoiceVoidParams as InvoiceVoidParams,
  };

  export {
    ItemGroups as ItemGroups,
    type ItemGroup as ItemGroup,
    type ItemGroupsCursorPage as ItemGroupsCursorPage,
    type ItemGroupCreateParams as ItemGroupCreateParams,
    type ItemGroupRetrieveParams as ItemGroupRetrieveParams,
    type ItemGroupUpdateParams as ItemGroupUpdateParams,
    type ItemGroupListParams as ItemGroupListParams,
    type ItemGroupCountParams as ItemGroupCountParams,
    type ItemGroupSetCustomFieldsParams as ItemGroupSetCustomFieldsParams,
  };

  export {
    ItemReceipts as ItemReceipts,
    type ItemReceipt as ItemReceipt,
    type ItemReceiptDeleteResponse as ItemReceiptDeleteResponse,
    type ItemReceiptVoidResponse as ItemReceiptVoidResponse,
    type ItemReceiptsCursorPage as ItemReceiptsCursorPage,
    type ItemReceiptCreateParams as ItemReceiptCreateParams,
    type ItemReceiptRetrieveParams as ItemReceiptRetrieveParams,
    type ItemReceiptUpdateParams as ItemReceiptUpdateParams,
    type ItemReceiptListParams as ItemReceiptListParams,
    type ItemReceiptDeleteParams as ItemReceiptDeleteParams,
    type ItemReceiptCountParams as ItemReceiptCountParams,
    type ItemReceiptSetCustomFieldsParams as ItemReceiptSetCustomFieldsParams,
    type ItemReceiptVoidParams as ItemReceiptVoidParams,
  };

  export {
    ItemSites as ItemSites,
    type ItemSite as ItemSite,
    type ItemSitesCursorPage as ItemSitesCursorPage,
    type ItemSiteRetrieveParams as ItemSiteRetrieveParams,
    type ItemSiteListParams as ItemSiteListParams,
    type ItemSiteCountParams as ItemSiteCountParams,
  };

  export {
    JournalEntries as JournalEntries,
    type JournalEntry as JournalEntry,
    type JournalEntryDeleteResponse as JournalEntryDeleteResponse,
    type JournalEntryVoidResponse as JournalEntryVoidResponse,
    type JournalEntriesCursorPage as JournalEntriesCursorPage,
    type JournalEntryCreateParams as JournalEntryCreateParams,
    type JournalEntryRetrieveParams as JournalEntryRetrieveParams,
    type JournalEntryUpdateParams as JournalEntryUpdateParams,
    type JournalEntryListParams as JournalEntryListParams,
    type JournalEntryDeleteParams as JournalEntryDeleteParams,
    type JournalEntryCountParams as JournalEntryCountParams,
    type JournalEntrySetCustomFieldsParams as JournalEntrySetCustomFieldsParams,
    type JournalEntryVoidParams as JournalEntryVoidParams,
  };

  export {
    NonInventoryItems as NonInventoryItems,
    type NonInventoryItem as NonInventoryItem,
    type NonInventoryItemsCursorPage as NonInventoryItemsCursorPage,
    type NonInventoryItemCreateParams as NonInventoryItemCreateParams,
    type NonInventoryItemRetrieveParams as NonInventoryItemRetrieveParams,
    type NonInventoryItemUpdateParams as NonInventoryItemUpdateParams,
    type NonInventoryItemListParams as NonInventoryItemListParams,
    type NonInventoryItemCountParams as NonInventoryItemCountParams,
    type NonInventoryItemSetCustomFieldsParams as NonInventoryItemSetCustomFieldsParams,
  };

  export {
    OtherChargeItems as OtherChargeItems,
    type OtherChargeItem as OtherChargeItem,
    type OtherChargeItemsCursorPage as OtherChargeItemsCursorPage,
    type OtherChargeItemCreateParams as OtherChargeItemCreateParams,
    type OtherChargeItemRetrieveParams as OtherChargeItemRetrieveParams,
    type OtherChargeItemUpdateParams as OtherChargeItemUpdateParams,
    type OtherChargeItemListParams as OtherChargeItemListParams,
    type OtherChargeItemCountParams as OtherChargeItemCountParams,
    type OtherChargeItemSetCustomFieldsParams as OtherChargeItemSetCustomFieldsParams,
  };

  export {
    OtherNames as OtherNames,
    type OtherName as OtherName,
    type OtherNameListResponse as OtherNameListResponse,
    type OtherNameCreateParams as OtherNameCreateParams,
    type OtherNameRetrieveParams as OtherNameRetrieveParams,
    type OtherNameUpdateParams as OtherNameUpdateParams,
    type OtherNameListParams as OtherNameListParams,
    type OtherNameCountParams as OtherNameCountParams,
    type OtherNameSetCustomFieldsParams as OtherNameSetCustomFieldsParams,
  };

  export {
    PaymentMethods as PaymentMethods,
    type PaymentMethod as PaymentMethod,
    type PaymentMethodListResponse as PaymentMethodListResponse,
    type PaymentMethodCreateParams as PaymentMethodCreateParams,
    type PaymentMethodRetrieveParams as PaymentMethodRetrieveParams,
    type PaymentMethodListParams as PaymentMethodListParams,
    type PaymentMethodCountParams as PaymentMethodCountParams,
  };

  export {
    PaymentsToDeposit as PaymentsToDeposit,
    type PaymentToDeposit as PaymentToDeposit,
    type PaymentsToDepositListResponse as PaymentsToDepositListResponse,
    type PaymentsToDepositListParams as PaymentsToDepositListParams,
    type PaymentsToDepositCountParams as PaymentsToDepositCountParams,
  };

  export {
    PayrollWageItems as PayrollWageItems,
    type PayrollWageItem as PayrollWageItem,
    type PayrollWageItemListResponse as PayrollWageItemListResponse,
    type PayrollWageItemCreateParams as PayrollWageItemCreateParams,
    type PayrollWageItemRetrieveParams as PayrollWageItemRetrieveParams,
    type PayrollWageItemListParams as PayrollWageItemListParams,
    type PayrollWageItemCountParams as PayrollWageItemCountParams,
  };

  export { type Preferences as Preferences, type PreferenceRetrieveParams as PreferenceRetrieveParams };

  export {
    PriceLevels as PriceLevels,
    type PriceLevel as PriceLevel,
    type PriceLevelListResponse as PriceLevelListResponse,
    type PriceLevelCreateParams as PriceLevelCreateParams,
    type PriceLevelRetrieveParams as PriceLevelRetrieveParams,
    type PriceLevelUpdateParams as PriceLevelUpdateParams,
    type PriceLevelListParams as PriceLevelListParams,
    type PriceLevelCountParams as PriceLevelCountParams,
  };

  export {
    PurchaseOrders as PurchaseOrders,
    type PurchaseOrder as PurchaseOrder,
    type PurchaseOrderDeleteResponse as PurchaseOrderDeleteResponse,
    type PurchaseOrdersCursorPage as PurchaseOrdersCursorPage,
    type PurchaseOrderCreateParams as PurchaseOrderCreateParams,
    type PurchaseOrderRetrieveParams as PurchaseOrderRetrieveParams,
    type PurchaseOrderUpdateParams as PurchaseOrderUpdateParams,
    type PurchaseOrderListParams as PurchaseOrderListParams,
    type PurchaseOrderDeleteParams as PurchaseOrderDeleteParams,
    type PurchaseOrderCountParams as PurchaseOrderCountParams,
    type PurchaseOrderSetCustomFieldsParams as PurchaseOrderSetCustomFieldsParams,
  };

  export {
    ReceivePayments as ReceivePayments,
    type ReceivePayment as ReceivePayment,
    type ReceivePaymentDeleteResponse as ReceivePaymentDeleteResponse,
    type ReceivePaymentsCursorPage as ReceivePaymentsCursorPage,
    type ReceivePaymentCreateParams as ReceivePaymentCreateParams,
    type ReceivePaymentRetrieveParams as ReceivePaymentRetrieveParams,
    type ReceivePaymentUpdateParams as ReceivePaymentUpdateParams,
    type ReceivePaymentListParams as ReceivePaymentListParams,
    type ReceivePaymentDeleteParams as ReceivePaymentDeleteParams,
    type ReceivePaymentCountParams as ReceivePaymentCountParams,
    type ReceivePaymentSetCustomFieldsParams as ReceivePaymentSetCustomFieldsParams,
  };

  export {
    Reports as Reports,
    type Report as Report,
    type ReportAgingParams as ReportAgingParams,
    type ReportBudgetSummaryParams as ReportBudgetSummaryParams,
    type ReportCustomDetailParams as ReportCustomDetailParams,
    type ReportCustomSummaryParams as ReportCustomSummaryParams,
    type ReportGeneralDetailParams as ReportGeneralDetailParams,
    type ReportGeneralSummaryParams as ReportGeneralSummaryParams,
    type ReportJobParams as ReportJobParams,
    type ReportPayrollDetailParams as ReportPayrollDetailParams,
    type ReportPayrollSummaryParams as ReportPayrollSummaryParams,
    type ReportTimeParams as ReportTimeParams,
  };

  export {
    SalesOrders as SalesOrders,
    type SalesOrder as SalesOrder,
    type SalesOrderDeleteResponse as SalesOrderDeleteResponse,
    type SalesOrdersCursorPage as SalesOrdersCursorPage,
    type SalesOrderCreateParams as SalesOrderCreateParams,
    type SalesOrderRetrieveParams as SalesOrderRetrieveParams,
    type SalesOrderUpdateParams as SalesOrderUpdateParams,
    type SalesOrderListParams as SalesOrderListParams,
    type SalesOrderDeleteParams as SalesOrderDeleteParams,
    type SalesOrderCountParams as SalesOrderCountParams,
    type SalesOrderSetCustomFieldsParams as SalesOrderSetCustomFieldsParams,
  };

  export {
    SalesReceipts as SalesReceipts,
    type SalesReceipt as SalesReceipt,
    type SalesReceiptDeleteResponse as SalesReceiptDeleteResponse,
    type SalesReceiptVoidResponse as SalesReceiptVoidResponse,
    type SalesReceiptsCursorPage as SalesReceiptsCursorPage,
    type SalesReceiptCreateParams as SalesReceiptCreateParams,
    type SalesReceiptRetrieveParams as SalesReceiptRetrieveParams,
    type SalesReceiptUpdateParams as SalesReceiptUpdateParams,
    type SalesReceiptListParams as SalesReceiptListParams,
    type SalesReceiptDeleteParams as SalesReceiptDeleteParams,
    type SalesReceiptCountParams as SalesReceiptCountParams,
    type SalesReceiptSetCustomFieldsParams as SalesReceiptSetCustomFieldsParams,
    type SalesReceiptVoidParams as SalesReceiptVoidParams,
  };

  export {
    SalesRepresentatives as SalesRepresentatives,
    type SalesRepresentative as SalesRepresentative,
    type SalesRepresentativeListResponse as SalesRepresentativeListResponse,
    type SalesRepresentativeCreateParams as SalesRepresentativeCreateParams,
    type SalesRepresentativeRetrieveParams as SalesRepresentativeRetrieveParams,
    type SalesRepresentativeUpdateParams as SalesRepresentativeUpdateParams,
    type SalesRepresentativeListParams as SalesRepresentativeListParams,
    type SalesRepresentativeCountParams as SalesRepresentativeCountParams,
  };

  export {
    SalesTaxCodes as SalesTaxCodes,
    type SalesTaxCode as SalesTaxCode,
    type SalesTaxCodeListResponse as SalesTaxCodeListResponse,
    type SalesTaxCodeCreateParams as SalesTaxCodeCreateParams,
    type SalesTaxCodeRetrieveParams as SalesTaxCodeRetrieveParams,
    type SalesTaxCodeUpdateParams as SalesTaxCodeUpdateParams,
    type SalesTaxCodeListParams as SalesTaxCodeListParams,
    type SalesTaxCodeCountParams as SalesTaxCodeCountParams,
  };

  export {
    SalesTaxGroupItems as SalesTaxGroupItems,
    type SalesTaxGroupItem as SalesTaxGroupItem,
    type SalesTaxGroupItemsCursorPage as SalesTaxGroupItemsCursorPage,
    type SalesTaxGroupItemCreateParams as SalesTaxGroupItemCreateParams,
    type SalesTaxGroupItemRetrieveParams as SalesTaxGroupItemRetrieveParams,
    type SalesTaxGroupItemUpdateParams as SalesTaxGroupItemUpdateParams,
    type SalesTaxGroupItemListParams as SalesTaxGroupItemListParams,
    type SalesTaxGroupItemCountParams as SalesTaxGroupItemCountParams,
    type SalesTaxGroupItemSetCustomFieldsParams as SalesTaxGroupItemSetCustomFieldsParams,
  };

  export {
    SalesTaxItems as SalesTaxItems,
    type SalesTaxItem as SalesTaxItem,
    type SalesTaxItemsCursorPage as SalesTaxItemsCursorPage,
    type SalesTaxItemCreateParams as SalesTaxItemCreateParams,
    type SalesTaxItemRetrieveParams as SalesTaxItemRetrieveParams,
    type SalesTaxItemUpdateParams as SalesTaxItemUpdateParams,
    type SalesTaxItemListParams as SalesTaxItemListParams,
    type SalesTaxItemCountParams as SalesTaxItemCountParams,
    type SalesTaxItemSetCustomFieldsParams as SalesTaxItemSetCustomFieldsParams,
  };

  export {
    SalesTaxPaymentChecks as SalesTaxPaymentChecks,
    type SalesTaxPaymentCheck as SalesTaxPaymentCheck,
    type SalesTaxPaymentCheckDeleteResponse as SalesTaxPaymentCheckDeleteResponse,
    type SalesTaxPaymentChecksCursorPage as SalesTaxPaymentChecksCursorPage,
    type SalesTaxPaymentCheckCreateParams as SalesTaxPaymentCheckCreateParams,
    type SalesTaxPaymentCheckRetrieveParams as SalesTaxPaymentCheckRetrieveParams,
    type SalesTaxPaymentCheckUpdateParams as SalesTaxPaymentCheckUpdateParams,
    type SalesTaxPaymentCheckListParams as SalesTaxPaymentCheckListParams,
    type SalesTaxPaymentCheckDeleteParams as SalesTaxPaymentCheckDeleteParams,
    type SalesTaxPaymentCheckCountParams as SalesTaxPaymentCheckCountParams,
    type SalesTaxPaymentCheckSetCustomFieldsParams as SalesTaxPaymentCheckSetCustomFieldsParams,
  };

  export {
    ServiceItems as ServiceItems,
    type ServiceItem as ServiceItem,
    type ServiceItemsCursorPage as ServiceItemsCursorPage,
    type ServiceItemCreateParams as ServiceItemCreateParams,
    type ServiceItemRetrieveParams as ServiceItemRetrieveParams,
    type ServiceItemUpdateParams as ServiceItemUpdateParams,
    type ServiceItemListParams as ServiceItemListParams,
    type ServiceItemCountParams as ServiceItemCountParams,
    type ServiceItemSetCustomFieldsParams as ServiceItemSetCustomFieldsParams,
  };

  export {
    ShippingMethods as ShippingMethods,
    type ShippingMethod as ShippingMethod,
    type ShippingMethodListResponse as ShippingMethodListResponse,
    type ShippingMethodCreateParams as ShippingMethodCreateParams,
    type ShippingMethodRetrieveParams as ShippingMethodRetrieveParams,
    type ShippingMethodListParams as ShippingMethodListParams,
    type ShippingMethodCountParams as ShippingMethodCountParams,
  };

  export {
    StandardTerms as StandardTerms,
    type StandardTerm as StandardTerm,
    type StandardTermListResponse as StandardTermListResponse,
    type StandardTermCreateParams as StandardTermCreateParams,
    type StandardTermRetrieveParams as StandardTermRetrieveParams,
    type StandardTermListParams as StandardTermListParams,
    type StandardTermCountParams as StandardTermCountParams,
  };

  export {
    SubtotalItems as SubtotalItems,
    type SubtotalItem as SubtotalItem,
    type SubtotalItemsCursorPage as SubtotalItemsCursorPage,
    type SubtotalItemCreateParams as SubtotalItemCreateParams,
    type SubtotalItemRetrieveParams as SubtotalItemRetrieveParams,
    type SubtotalItemUpdateParams as SubtotalItemUpdateParams,
    type SubtotalItemListParams as SubtotalItemListParams,
    type SubtotalItemCountParams as SubtotalItemCountParams,
    type SubtotalItemSetCustomFieldsParams as SubtotalItemSetCustomFieldsParams,
  };

  export {
    Templates as Templates,
    type Template as Template,
    type TemplateListResponse as TemplateListResponse,
    type TemplateListParams as TemplateListParams,
    type TemplateCountParams as TemplateCountParams,
  };

  export {
    TimeTrackingActivities as TimeTrackingActivities,
    type TimeTrackingActivity as TimeTrackingActivity,
    type TimeTrackingActivityDeleteResponse as TimeTrackingActivityDeleteResponse,
    type TimeTrackingActivitiesCursorPage as TimeTrackingActivitiesCursorPage,
    type TimeTrackingActivityCreateParams as TimeTrackingActivityCreateParams,
    type TimeTrackingActivityRetrieveParams as TimeTrackingActivityRetrieveParams,
    type TimeTrackingActivityUpdateParams as TimeTrackingActivityUpdateParams,
    type TimeTrackingActivityListParams as TimeTrackingActivityListParams,
    type TimeTrackingActivityDeleteParams as TimeTrackingActivityDeleteParams,
    type TimeTrackingActivityCountParams as TimeTrackingActivityCountParams,
  };

  export {
    Transactions as Transactions,
    type Transaction as Transaction,
    type TransactionsCursorPage as TransactionsCursorPage,
    type TransactionRetrieveParams as TransactionRetrieveParams,
    type TransactionListParams as TransactionListParams,
    type TransactionCountParams as TransactionCountParams,
  };

  export {
    Transfers as Transfers,
    type Transfer as Transfer,
    type TransfersCursorPage as TransfersCursorPage,
    type TransferCreateParams as TransferCreateParams,
    type TransferRetrieveParams as TransferRetrieveParams,
    type TransferUpdateParams as TransferUpdateParams,
    type TransferListParams as TransferListParams,
    type TransferCountParams as TransferCountParams,
  };

  export {
    UnitOfMeasureSets as UnitOfMeasureSets,
    type UnitOfMeasureSet as UnitOfMeasureSet,
    type UnitOfMeasureSetListResponse as UnitOfMeasureSetListResponse,
    type UnitOfMeasureSetCreateParams as UnitOfMeasureSetCreateParams,
    type UnitOfMeasureSetRetrieveParams as UnitOfMeasureSetRetrieveParams,
    type UnitOfMeasureSetListParams as UnitOfMeasureSetListParams,
    type UnitOfMeasureSetCountParams as UnitOfMeasureSetCountParams,
  };

  export {
    VendorCredits as VendorCredits,
    type VendorCredit as VendorCredit,
    type VendorCreditDeleteResponse as VendorCreditDeleteResponse,
    type VendorCreditVoidResponse as VendorCreditVoidResponse,
    type VendorCreditsCursorPage as VendorCreditsCursorPage,
    type VendorCreditCreateParams as VendorCreditCreateParams,
    type VendorCreditRetrieveParams as VendorCreditRetrieveParams,
    type VendorCreditUpdateParams as VendorCreditUpdateParams,
    type VendorCreditListParams as VendorCreditListParams,
    type VendorCreditDeleteParams as VendorCreditDeleteParams,
    type VendorCreditCountParams as VendorCreditCountParams,
    type VendorCreditSetCustomFieldsParams as VendorCreditSetCustomFieldsParams,
    type VendorCreditVoidParams as VendorCreditVoidParams,
  };

  export {
    Vendors as Vendors,
    type Vendor as Vendor,
    type VendorsCursorPage as VendorsCursorPage,
    type VendorCreateParams as VendorCreateParams,
    type VendorRetrieveParams as VendorRetrieveParams,
    type VendorUpdateParams as VendorUpdateParams,
    type VendorListParams as VendorListParams,
    type VendorCountParams as VendorCountParams,
    type VendorSetCustomFieldsParams as VendorSetCustomFieldsParams,
  };
}
