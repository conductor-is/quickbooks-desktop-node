// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as QbdAPI from './qbd';
import { APIPromise } from '../../core/api-promise';
import { CursorPage, type CursorPageParams, PagePromise } from '../../core/pagination';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Invoices extends APIResource {
  /**
   * Creates an invoice to bill a customer when goods or services were delivered
   * before payment. Use a sales receipt instead if the sale was paid in full.
   *
   * @example
   * ```ts
   * const invoice = await conductor.qbd.invoices.create({
   *   customerId: '80000001-1234567890',
   *   transactionDate: '2024-10-01',
   *   conductorEndUserId: 'end_usr_1234567abcdefg',
   * });
   * ```
   */
  create(params: InvoiceCreateParams, options?: RequestOptions): APIPromise<Invoice> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post('/quickbooks-desktop/invoices', {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Retrieves an invoice by ID.
   *
   * **IMPORTANT**: If you need to fetch multiple specific invoices by ID, use the
   * list endpoint instead with the `ids` parameter. It accepts an array of IDs so
   * you can batch the request into a single call, which is significantly faster.
   *
   * **NOTE**: The response automatically includes any linked transactions.
   *
   * @example
   * ```ts
   * const invoice = await conductor.qbd.invoices.retrieve(
   *   '123ABC-1234567890',
   *   { conductorEndUserId: 'end_usr_1234567abcdefg' },
   * );
   * ```
   */
  retrieve(id: string, params: InvoiceRetrieveParams, options?: RequestOptions): APIPromise<Invoice> {
    const { conductorEndUserId, ...query } = params;
    return this._client.get(path`/quickbooks-desktop/invoices/${id}`, {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Updates an existing invoice.
   *
   * **IMPORTANT**:
   *
   * 1. The invoice's line items (`lines`) and line item groups (`lineGroups`) share
   *    one list. If you include either array in your update, QuickBooks Desktop
   *    removes every entry in that list whose `id` you omit. **Sending `lines`
   *    without `lineGroups` removes all existing line item groups.** **Sending
   *    `lineGroups` without `lines` removes all existing line items.** To keep a
   *    line or group unchanged, include an object with just its `id` in the
   *    corresponding array. You do not need to list the lines inside an unchanged
   *    group.
   *
   * 2. To add a new line item or line item group, include it in the corresponding
   *    array with the `id` field set to `-1`.
   *
   * 3. To leave the entire list unchanged, omit both `lines` and `lineGroups`.
   *
   * @example
   * ```ts
   * const invoice = await conductor.qbd.invoices.update(
   *   '123ABC-1234567890',
   *   {
   *     revisionNumber: '1721172183',
   *     conductorEndUserId: 'end_usr_1234567abcdefg',
   *   },
   * );
   * ```
   */
  update(id: string, params: InvoiceUpdateParams, options?: RequestOptions): APIPromise<Invoice> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post(path`/quickbooks-desktop/invoices/${id}`, {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Returns a list of invoices. Use the `cursor` parameter to paginate through the
   * results.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const invoice of conductor.qbd.invoices.list({
   *   conductorEndUserId: 'end_usr_1234567abcdefg',
   * })) {
   *   // ...
   * }
   * ```
   */
  list(params: InvoiceListParams, options?: RequestOptions): PagePromise<InvoicesCursorPage, Invoice> {
    const { conductorEndUserId, ...query } = params;
    return this._client.getAPIList('/quickbooks-desktop/invoices', CursorPage<Invoice>, {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Permanently deletes an invoice. The deletion will fail if the invoice is
   * currently in use or has any linked transactions that are in use.
   *
   * @example
   * ```ts
   * const invoice = await conductor.qbd.invoices.delete(
   *   '123ABC-1234567890',
   *   { conductorEndUserId: 'end_usr_1234567abcdefg' },
   * );
   * ```
   */
  delete(
    id: string,
    params: InvoiceDeleteParams,
    options?: RequestOptions,
  ): APIPromise<InvoiceDeleteResponse> {
    const { conductorEndUserId } = params;
    return this._client.delete(path`/quickbooks-desktop/invoices/${id}`, {
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Returns the total number of invoices that match your filters, without fetching
   * the records themselves. It accepts only the list operation's filter parameters.
   * Only paginated lists return `remainingCount`, the number of records left after
   * the current page.
   *
   * @example
   * ```ts
   * const count = await conductor.qbd.invoices.count({
   *   conductorEndUserId: 'end_usr_1234567abcdefg',
   * });
   * ```
   */
  count(params: InvoiceCountParams, options?: RequestOptions): APIPromise<QbdAPI.Count> {
    const { conductorEndUserId, ...query } = params;
    return this._client.get('/quickbooks-desktop/invoices/count', {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Sets or clears custom field values on an invoice and its lines. Custom fields
   * defined for items go on the lines, and those defined for customers, vendors, and
   * employees go on the invoice itself. Each value you send replaces the existing
   * value of its custom field. To clear a custom field's existing value, send an
   * empty string. Custom fields you omit from your request keep their existing
   * values.
   *
   * If the request fails, QuickBooks may still have saved some of the values you
   * sent, because it saves each value separately. The error names the custom fields
   * QuickBooks did not save. You can safely send the same request again.
   *
   * **NOTE**: This request has no `revisionNumber` parameter, but it still updates
   * the invoice's `revisionNumber`. Use the `revisionNumber` returned in the
   * response for your next update.
   *
   * @example
   * ```ts
   * const invoice =
   *   await conductor.qbd.invoices.setCustomFields(
   *     '123ABC-1234567890',
   *     { conductorEndUserId: 'end_usr_1234567abcdefg' },
   *   );
   * ```
   */
  setCustomFields(
    id: string,
    params: InvoiceSetCustomFieldsParams,
    options?: RequestOptions,
  ): APIPromise<Invoice> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post(path`/quickbooks-desktop/invoices/${id}/set-custom-fields`, {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Voids an invoice by setting its amount to zero while keeping a record of it in
   * QuickBooks. The void will fail if the invoice is currently in use or has any
   * linked transactions that are in use.
   *
   * @example
   * ```ts
   * const response = await conductor.qbd.invoices.void(
   *   '123ABC-1234567890',
   *   { conductorEndUserId: 'end_usr_1234567abcdefg' },
   * );
   * ```
   */
  void(id: string, params: InvoiceVoidParams, options?: RequestOptions): APIPromise<InvoiceVoidResponse> {
    const { conductorEndUserId } = params;
    return this._client.post(path`/quickbooks-desktop/invoices/${id}/void`, {
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }
}

export type InvoicesCursorPage = CursorPage<Invoice>;

export interface Invoice {
  /**
   * The unique identifier assigned by QuickBooks to this invoice. This ID is unique
   * across all transaction types.
   */
  id: string;

  /**
   * The total amount applied to this invoice, represented as a decimal string.
   */
  appliedAmount: string | null;

  /**
   * The outstanding balance of this invoice after applying any credits or payments.
   * Calculated as `subtotal` + `salesTaxTotal` - `appliedAmount`. Represented as a
   * decimal string.
   */
  balanceRemaining: string | null;

  /**
   * The outstanding balance of this invoice converted to the home currency of the
   * QuickBooks company file. Represented as a decimal string.
   */
  balanceRemainingInHomeCurrency: string | null;

  /**
   * The invoice's billing address.
   */
  billingAddress: Invoice.BillingAddress | null;

  /**
   * The invoice's class. Classes can be used to categorize objects into meaningful
   * segments, such as department, location, or type of work. In QuickBooks, class
   * tracking is off by default. A class defined here is automatically used in this
   * invoice's line items unless overridden at the line item level.
   */
  class: Invoice.Class | null;

  /**
   * The date and time when this invoice was created, in ISO 8601 format
   * (YYYY-MM-DDThh:mm:ss±hh:mm), which QuickBooks Desktop interprets in the local
   * timezone of the end-user's computer.
   */
  createdAt: string;

  /**
   * The invoice's currency. For built-in currencies, the name and code are standard
   * ISO 4217 international values. For user-defined currencies, all values are
   * editable.
   */
  currency: Invoice.Currency | null;

  /**
   * The customer or customer-job associated with this invoice.
   */
  customer: Invoice.Customer | null;

  /**
   * The message to display to the customer on the invoice.
   */
  customerMessage: Invoice.CustomerMessage | null;

  /**
   * The custom fields that have a value on this invoice, for the owners named in the
   * request's `customFieldOwnerIds` (by default, the public custom fields).
   *
   * **NOTE**: To set or clear custom field values, use the set-custom-fields
   * endpoint. An update cannot change them, and its response returns this as an
   * empty array even when values exist; retrieve the record to see them.
   */
  customFields: Array<Invoice.CustomField>;

  /**
   * The predefined template in QuickBooks that determines the layout and formatting
   * for this invoice when printed or displayed.
   */
  documentTemplate: Invoice.DocumentTemplate | null;

  /**
   * The date by which this invoice must be paid, in ISO 8601 format (YYYY-MM-DD).
   */
  dueDate: string | null;

  /**
   * The market exchange rate between this invoice's currency and the home currency
   * in QuickBooks at the time of this transaction. Represented as a decimal value
   * (e.g., 1.2345 for 1 EUR = 1.2345 USD if USD is the home currency).
   */
  exchangeRate: number | null;

  /**
   * A globally unique identifier (GUID) you, the developer, can provide for tracking
   * this object in your external system. This field is immutable and can only be set
   * during object creation.
   */
  externalId: string | null;

  /**
   * Whether this invoice includes a finance charge. This field is immutable and can
   * only be set during invoice creation.
   */
  isFinanceCharge: boolean | null;

  /**
   * Indicates whether this invoice has been paid in full. When `true`, `openAmount`
   * will be 0.
   */
  isPaid: boolean | null;

  /**
   * Indicates whether this invoice has not been completed or is in a draft version.
   */
  isPending: boolean | null;

  /**
   * Indicates whether this invoice is included in the queue of documents for
   * QuickBooks to email to the customer.
   */
  isQueuedForEmail: boolean | null;

  /**
   * Indicates whether this invoice is included in the queue of documents for
   * QuickBooks to print.
   */
  isQueuedForPrint: boolean | null;

  /**
   * The invoice's line item groups, each representing a predefined set of related
   * items.
   */
  lineGroups: Array<Invoice.LineGroup>;

  /**
   * This array shows the order in which QuickBooks Desktop stores the invoice's line
   * items and groups. `lineOrder` lists one value for each row, from top to bottom.
   * `line` means the next row in `lines`. `line_group` means the next row in
   * `lineGroups`.
   *
   * For example, `lineGroups` lists groups A and B. `lines` lists A's service
   * charge, then B's. If `lineOrder` is
   * `["line_group", "line", "line_group", "line"]`, the four rows are
   * `lineGroups[0]`, `lines[0]`, `lineGroups[1]`, and `lines[1]`. Each charge
   * appears directly below its group.
   *
   * **NOTE**: Each group counts once. `lineOrder` excludes lines inside groups.
   * Every response includes `lineOrder`. It is `[]` when `lines` and `lineGroups`
   * are empty, including when `includeLineItems=false`.
   */
  lineOrder: Array<'line' | 'line_group'>;

  /**
   * The invoice's line items, each representing a single product or service sold.
   */
  lines: Array<Invoice.Line>;

  /**
   * The invoice's linked transactions, such as payments applied, credits used, or
   * associated purchase orders.
   *
   * **IMPORTANT**: You must specify the parameter `includeLinkedTransactions` when
   * fetching a list of invoices to receive this field because it is not returned by
   * default.
   */
  linkedTransactions: Array<Invoice.LinkedTransaction>;

  /**
   * A memo or note for this invoice that appears in reports, but not on the invoice.
   * Use `customerMessage` to add a note to this invoice.
   */
  memo: string | null;

  /**
   * The type of object. This value is always `"qbd_invoice"`.
   */
  objectType: 'qbd_invoice';

  /**
   * A built-in custom field for additional information specific to this invoice.
   * Unlike the user-defined fields in the `customFields` array, this is a standard
   * QuickBooks field that exists for all invoices for convenience. Developers often
   * use this field for tracking information that doesn't fit into other standard
   * QuickBooks fields. Unlike `otherCustomField1` and `otherCustomField2`, which are
   * line item fields, this exists at the transaction level. Hidden by default in the
   * QuickBooks UI.
   */
  otherCustomField: string | null;

  /**
   * The customer's Purchase Order (PO) number associated with this invoice. This
   * field is often used to cross-reference the invoice with the customer's
   * purchasing system.
   */
  purchaseOrderNumber: string | null;

  /**
   * The Accounts-Receivable (A/R) account to which this invoice is assigned, used to
   * track the amount owed. If omitted, QuickBooks Desktop uses the default A/R
   * account configured in the company file.
   *
   * **IMPORTANT**: If this invoice is linked to other transactions, this A/R account
   * must match the `receivablesAccount` used in all linked transactions.
   */
  receivablesAccount: Invoice.ReceivablesAccount | null;

  /**
   * The case-sensitive user-defined reference number for this invoice, which can be
   * used to identify the transaction in QuickBooks. This value is not required to be
   * unique and can be arbitrarily changed by the QuickBooks user.
   */
  refNumber: string | null;

  /**
   * The current QuickBooks-assigned revision number of this invoice object, which
   * changes each time the object is modified. When updating this object, you must
   * provide the most recent `revisionNumber` to ensure you're working with the
   * latest data; otherwise, the update will return an error.
   */
  revisionNumber: string;

  /**
   * The invoice's sales representative. Sales representatives can be employees,
   * vendors, or other names in QuickBooks.
   */
  salesRepresentative: Invoice.SalesRepresentative | null;

  /**
   * The sales-tax code for this invoice, determining whether it is taxable or
   * non-taxable. This can be overridden at the transaction-line level.
   *
   * Default codes include "Non" (non-taxable) and "Tax" (taxable), but custom codes
   * can also be created in QuickBooks Desktop. If QuickBooks Desktop is not set up
   * to charge sales tax (via the "Do You Charge Sales Tax?" preference), it assigns
   * the default non-taxable sales-tax code configured in the company file to all
   * sales.
   */
  salesTaxCode: Invoice.SalesTaxCode | null;

  /**
   * The sales-tax item used to calculate the actual tax amount for this invoice's
   * transactions by applying a specific tax rate collected for a single tax agency.
   * Unlike `salesTaxCode`, which only indicates general taxability, this field
   * drives the actual tax calculation and reporting.
   *
   * For invoices, while using this field to specify a single tax item/group that
   * applies uniformly is recommended, complex tax scenarios may require alternative
   * approaches. In such cases, you can set this field to a 0% tax item
   * (conventionally named "Tax Calculated On Invoice") and handle tax calculations
   * through line items instead. When using line items for taxes, note that only
   * individual tax items (not tax groups) can be used, subtotals can help apply a
   * tax to multiple items but only the first tax line after a subtotal is calculated
   * automatically (subsequent tax lines require manual amounts), and the rate column
   * will always display the actual tax amount rather than the rate percentage.
   */
  salesTaxItem: Invoice.SalesTaxItem | null;

  /**
   * The sales tax percentage applied to this invoice, represented as a decimal
   * string.
   */
  salesTaxPercentage: string | null;

  /**
   * The total amount of sales tax charged for this invoice, represented as a decimal
   * string.
   */
  salesTaxTotal: string | null;

  /**
   * The origin location from where the product associated with this invoice is
   * shipped. This is the point at which ownership and liability for goods transfer
   * from seller to buyer. Internally, QuickBooks uses the term "FOB" for this field,
   * which stands for "freight on board". This field is informational and has no
   * accounting implications.
   */
  shipmentOrigin: string | null;

  /**
   * The invoice's shipping address.
   */
  shippingAddress: Invoice.ShippingAddress | null;

  /**
   * The date when the products or services for this invoice were shipped or are
   * expected to be shipped, in ISO 8601 format (YYYY-MM-DD).
   */
  shippingDate: string | null;

  /**
   * The shipping method used for this invoice, such as standard mail or overnight
   * delivery.
   */
  shippingMethod: Invoice.ShippingMethod | null;

  /**
   * The subtotal of this invoice, which is the sum of all invoice lines before taxes
   * and payments are applied, represented as a decimal string.
   */
  subtotal: string;

  /**
   * The suggested discount amount for this invoice, represented as a decimal string.
   */
  suggestedDiscountAmount: string | null;

  /**
   * The date when the `suggestedDiscountAmount` for this invoice would apply, in ISO
   * 8601 format (YYYY-MM-DD).
   */
  suggestedDiscountDate: string | null;

  /**
   * The invoice's payment terms, defining when payment is due and any applicable
   * discounts.
   */
  terms: Invoice.Terms | null;

  /**
   * The date of this invoice, in ISO 8601 format (YYYY-MM-DD).
   */
  transactionDate: string;

  /**
   * The date and time when this invoice was last updated, in ISO 8601 format
   * (YYYY-MM-DDThh:mm:ss±hh:mm), which QuickBooks Desktop interprets in the local
   * timezone of the end-user's computer.
   */
  updatedAt: string;
}

export namespace Invoice {
  /**
   * The invoice's billing address.
   */
  export interface BillingAddress {
    /**
     * The city, district, suburb, town, or village name of the address.
     */
    city: string | null;

    /**
     * The country name of the address.
     */
    country: string | null;

    /**
     * The first line of the address (e.g., street, PO Box, or company name).
     */
    line1: string | null;

    /**
     * The second line of the address, if needed (e.g., apartment, suite, unit, or
     * building).
     */
    line2: string | null;

    /**
     * The third line of the address, if needed.
     */
    line3: string | null;

    /**
     * The fourth line of the address, if needed.
     */
    line4: string | null;

    /**
     * The fifth line of the address, if needed.
     */
    line5: string | null;

    /**
     * A note written at the bottom of the address in the form in which it appears,
     * such as the invoice form.
     */
    note: string | null;

    /**
     * The postal code or ZIP code of the address.
     */
    postalCode: string | null;

    /**
     * The state, county, province, or region name of the address.
     */
    state: string | null;
  }

  /**
   * The invoice's class. Classes can be used to categorize objects into meaningful
   * segments, such as department, location, or type of work. In QuickBooks, class
   * tracking is off by default. A class defined here is automatically used in this
   * invoice's line items unless overridden at the line item level.
   */
  export interface Class {
    /**
     * The unique identifier assigned by QuickBooks to this object. This ID is unique
     * across all objects of the same type, but not across different QuickBooks object
     * types.
     */
    id: string | null;

    /**
     * The fully-qualified unique name for this object, formed by combining the names
     * of its parent objects with its own `name`, separated by colons. Not
     * case-sensitive.
     */
    fullName: string | null;
  }

  /**
   * The invoice's currency. For built-in currencies, the name and code are standard
   * ISO 4217 international values. For user-defined currencies, all values are
   * editable.
   */
  export interface Currency {
    /**
     * The unique identifier assigned by QuickBooks to this object. This ID is unique
     * across all objects of the same type, but not across different QuickBooks object
     * types.
     */
    id: string | null;

    /**
     * The fully-qualified unique name for this object, formed by combining the names
     * of its parent objects with its own `name`, separated by colons. Not
     * case-sensitive.
     */
    fullName: string | null;
  }

  /**
   * The customer or customer-job associated with this invoice.
   */
  export interface Customer {
    /**
     * The unique identifier assigned by QuickBooks to this object. This ID is unique
     * across all objects of the same type, but not across different QuickBooks object
     * types.
     */
    id: string | null;

    /**
     * The fully-qualified unique name for this object, formed by combining the names
     * of its parent objects with its own `name`, separated by colons. Not
     * case-sensitive.
     */
    fullName: string | null;
  }

  /**
   * The message to display to the customer on the invoice.
   */
  export interface CustomerMessage {
    /**
     * The unique identifier assigned by QuickBooks to this object. This ID is unique
     * across all objects of the same type, but not across different QuickBooks object
     * types.
     */
    id: string | null;

    /**
     * The fully-qualified unique name for this object, formed by combining the names
     * of its parent objects with its own `name`, separated by colons. Not
     * case-sensitive.
     */
    fullName: string | null;
  }

  export interface CustomField {
    /**
     * The name of the custom field, unique for the specified `ownerId`. For public
     * custom fields, this name is visible as a label in the QuickBooks UI.
     */
    name: string;

    /**
     * The owner of this custom field: `"0"` for a public custom field, which
     * QuickBooks users define and see, or an application's GUID in braces for a
     * private custom field, which appears only in requests that name that owner.
     */
    ownerId: string;

    /**
     * The data type of this custom field.
     */
    type:
      | 'amount_type'
      | 'date_time_type'
      | 'integer_type'
      | 'percent_type'
      | 'price_type'
      | 'quantity_type'
      | 'string_1024_type'
      | 'string_255_type';

    /**
     * The value of this custom field.
     */
    value: string;
  }

  /**
   * The predefined template in QuickBooks that determines the layout and formatting
   * for this invoice when printed or displayed.
   */
  export interface DocumentTemplate {
    /**
     * The unique identifier assigned by QuickBooks to this object. This ID is unique
     * across all objects of the same type, but not across different QuickBooks object
     * types.
     */
    id: string | null;

    /**
     * The fully-qualified unique name for this object, formed by combining the names
     * of its parent objects with its own `name`, separated by colons. Not
     * case-sensitive.
     */
    fullName: string | null;
  }

  export interface LineGroup {
    /**
     * The unique identifier assigned by QuickBooks to this invoice line group. This ID
     * is unique across all transaction line types.
     */
    id: string;

    /**
     * The custom fields that have a value on this invoice line group, for the owners
     * named in the request's `customFieldOwnerIds` (by default, the public custom
     * fields).
     *
     * **NOTE**: To set or clear custom field values, use the invoice's
     * set-custom-fields endpoint. An update cannot change them, and its response
     * returns this as an empty array even when values exist; retrieve the invoice to
     * see them.
     */
    customFields: Array<LineGroup.CustomField>;

    /**
     * A description of this invoice line group.
     */
    description: string | null;

    /**
     * The invoice line group's item group, representing a predefined set of items
     * bundled because they are commonly purchased together or grouped for faster
     * entry.
     */
    itemGroup: LineGroup.ItemGroup;

    /**
     * The invoice line group's line items, each representing a single product or
     * service sold.
     */
    lines: Array<LineGroup.Line>;

    /**
     * The type of object. This value is always `"qbd_invoice_line_group"`.
     */
    objectType: 'qbd_invoice_line_group';

    /**
     * Specifies an alternative unit-of-measure set when updating this invoice line
     * group's `unitOfMeasure` field (e.g., "pound" or "kilogram"). This allows you to
     * select units from a different set than the item's default unit-of-measure set,
     * which remains unchanged on the item itself. The override applies only to this
     * specific line. For example, you can sell an item typically measured in volume
     * units using weight units in a specific transaction by specifying a different
     * unit-of-measure set with this field.
     *
     * **IMPORTANT**: Right after QuickBooks Desktop launches, it can briefly report an
     * alternate `id` for a unit-of-measure set, so match on `fullName` when joining to
     * the unit-of-measure sets list.
     */
    overrideUnitOfMeasureSet: LineGroup.OverrideUnitOfMeasureSet | null;

    /**
     * The quantity of the item group associated with this invoice line group. This
     * field cannot be cleared.
     *
     * **NOTE**: Do not use this field if the associated item group is a discount item
     * group.
     */
    quantity: number | null;

    /**
     * The date on which the service for this invoice line group was or will be
     * performed, in ISO 8601 format (YYYY-MM-DD). This is particularly relevant for
     * service items.
     */
    serviceDate: string | null;

    /**
     * Indicates whether the individual items in this invoice line group and their
     * separate amounts appear on printed forms.
     */
    shouldPrintItemsInGroup: boolean;

    /**
     * The total monetary amount of this invoice line group, equivalent to the sum of
     * the amounts in `lines`, represented as a decimal string.
     */
    totalAmount: string;

    /**
     * The unit-of-measure used for the `quantity` in this invoice line group. Must be
     * a valid unit within the item's available units of measure.
     */
    unitOfMeasure: string | null;
  }

  export namespace LineGroup {
    export interface CustomField {
      /**
       * The name of the custom field, unique for the specified `ownerId`. For public
       * custom fields, this name is visible as a label in the QuickBooks UI.
       */
      name: string;

      /**
       * The owner of this custom field: `"0"` for a public custom field, which
       * QuickBooks users define and see, or an application's GUID in braces for a
       * private custom field, which appears only in requests that name that owner.
       */
      ownerId: string;

      /**
       * The data type of this custom field.
       */
      type:
        | 'amount_type'
        | 'date_time_type'
        | 'integer_type'
        | 'percent_type'
        | 'price_type'
        | 'quantity_type'
        | 'string_1024_type'
        | 'string_255_type';

      /**
       * The value of this custom field.
       */
      value: string;
    }

    /**
     * The invoice line group's item group, representing a predefined set of items
     * bundled because they are commonly purchased together or grouped for faster
     * entry.
     */
    export interface ItemGroup {
      /**
       * The unique identifier assigned by QuickBooks to this object. This ID is unique
       * across all objects of the same type, but not across different QuickBooks object
       * types.
       */
      id: string | null;

      /**
       * The fully-qualified unique name for this object, formed by combining the names
       * of its parent objects with its own `name`, separated by colons. Not
       * case-sensitive.
       */
      fullName: string | null;
    }

    export interface Line {
      /**
       * The unique identifier assigned by QuickBooks to this invoice line. This ID is
       * unique across all transaction line types.
       */
      id: string;

      /**
       * The monetary amount of this invoice line, represented as a decimal string. If
       * both `quantity` and `rate` are specified but not `amount`, QuickBooks will use
       * them to calculate `amount`. If `amount`, `rate`, and `quantity` are all
       * unspecified, then QuickBooks will calculate `amount` based on a `quantity` of
       * `1` and the suggested `rate`. This field cannot be cleared.
       */
      amount: string | null;

      /**
       * The invoice line's class. Classes can be used to categorize objects into
       * meaningful segments, such as department, location, or type of work. In
       * QuickBooks, class tracking is off by default. If a class is specified for the
       * entire parent transaction, it is automatically applied to all invoice lines
       * unless overridden here, at the transaction line level.
       */
      class: Line.Class | null;

      /**
       * The custom fields that have a value on this invoice line, for the owners named
       * in the request's `customFieldOwnerIds` (by default, the public custom fields).
       *
       * **NOTE**: To set or clear custom field values, use the invoice's
       * set-custom-fields endpoint. An update cannot change them, and its response
       * returns this as an empty array even when values exist; retrieve the invoice to
       * see them.
       */
      customFields: Array<Line.CustomField>;

      /**
       * A description of this invoice line.
       */
      description: string | null;

      /**
       * The expiration date for the serial number or lot number of the item associated
       * with this invoice line, in ISO 8601 format (YYYY-MM-DD). This is particularly
       * relevant for perishable or time-sensitive inventory items. Note that this field
       * is only supported on QuickBooks Desktop 2023 or later.
       */
      expirationDate: string | null;

      /**
       * The site location where inventory for the item associated with this invoice line
       * is stored.
       */
      inventorySite: Line.InventorySite | null;

      /**
       * The specific location (e.g., bin or shelf) within the inventory site where the
       * item associated with this invoice line is stored.
       */
      inventorySiteLocation: Line.InventorySiteLocation | null;

      /**
       * The item associated with this invoice line. This can refer to any good or
       * service that the business buys or sells, including item types such as a service
       * item, inventory item, or special calculation item like a discount item or
       * sales-tax item.
       */
      item: Line.Item | null;

      /**
       * The lot number of the item associated with this invoice line. Used for tracking
       * groups of inventory items that are purchased or manufactured together.
       */
      lotNumber: string | null;

      /**
       * The type of object. This value is always `"qbd_invoice_line"`.
       */
      objectType: 'qbd_invoice_line';

      /**
       * A built-in custom field for additional information specific to this invoice
       * line. Unlike the user-defined fields in the `customFields` array, this is a
       * standard QuickBooks field that exists for all invoice lines for convenience.
       * Developers often use this field for tracking information that doesn't fit into
       * other standard QuickBooks fields. Hidden by default in the QuickBooks UI.
       */
      otherCustomField1: string | null;

      /**
       * A second built-in custom field for additional information specific to this
       * invoice line. Unlike the user-defined fields in the `customFields` array, this
       * is a standard QuickBooks field that exists for all invoice lines for
       * convenience. Like `otherCustomField1`, developers often use this field for
       * tracking information that doesn't fit into other standard QuickBooks fields.
       * Hidden by default in the QuickBooks UI.
       */
      otherCustomField2: string | null;

      /**
       * Specifies an alternative unit-of-measure set when updating this invoice line's
       * `unitOfMeasure` field (e.g., "pound" or "kilogram"). This allows you to select
       * units from a different set than the item's default unit-of-measure set, which
       * remains unchanged on the item itself. The override applies only to this specific
       * line. For example, you can sell an item typically measured in volume units using
       * weight units in a specific transaction by specifying a different unit-of-measure
       * set with this field.
       *
       * **IMPORTANT**: Right after QuickBooks Desktop launches, it can briefly report an
       * alternate `id` for a unit-of-measure set, so match on `fullName` when joining to
       * the unit-of-measure sets list.
       */
      overrideUnitOfMeasureSet: Line.OverrideUnitOfMeasureSet | null;

      /**
       * The quantity of the item associated with this invoice line. This field cannot be
       * cleared.
       *
       * **NOTE**: Do not use this field if the associated item is a discount item.
       */
      quantity: number | null;

      /**
       * The price per unit for this invoice line. If both `rate` and `amount` are
       * specified, `rate` will be ignored. If both `quantity` and `amount` are specified
       * but not `rate`, QuickBooks will use them to calculate `rate`. Represented as a
       * decimal string. This field cannot be cleared.
       */
      rate: string | null;

      /**
       * The price of this invoice line expressed as a percentage. Typically used for
       * discount or markup items.
       */
      ratePercent: string | null;

      /**
       * The sales-tax code for this invoice line, determining whether it is taxable or
       * non-taxable. If set, this overrides any sales-tax codes defined on the parent
       * transaction or the associated item.
       *
       * Default codes include "Non" (non-taxable) and "Tax" (taxable), but custom codes
       * can also be created in QuickBooks Desktop. If QuickBooks Desktop is not set up
       * to charge sales tax (via the "Do You Charge Sales Tax?" preference), it assigns
       * the default non-taxable sales-tax code configured in the company file to all
       * sales.
       */
      salesTaxCode: Line.SalesTaxCode | null;

      /**
       * The serial number of the item associated with this invoice line. This is used
       * for tracking individual units of serialized inventory items.
       */
      serialNumber: string | null;

      /**
       * The date on which the service for this invoice line was or will be performed, in
       * ISO 8601 format (YYYY-MM-DD). This is particularly relevant for service items.
       */
      serviceDate: string | null;

      /**
       * The unit-of-measure used for the `quantity` in this invoice line. Must be a
       * valid unit within the item's available units of measure.
       */
      unitOfMeasure: string | null;
    }

    export namespace Line {
      /**
       * The invoice line's class. Classes can be used to categorize objects into
       * meaningful segments, such as department, location, or type of work. In
       * QuickBooks, class tracking is off by default. If a class is specified for the
       * entire parent transaction, it is automatically applied to all invoice lines
       * unless overridden here, at the transaction line level.
       */
      export interface Class {
        /**
         * The unique identifier assigned by QuickBooks to this object. This ID is unique
         * across all objects of the same type, but not across different QuickBooks object
         * types.
         */
        id: string | null;

        /**
         * The fully-qualified unique name for this object, formed by combining the names
         * of its parent objects with its own `name`, separated by colons. Not
         * case-sensitive.
         */
        fullName: string | null;
      }

      export interface CustomField {
        /**
         * The name of the custom field, unique for the specified `ownerId`. For public
         * custom fields, this name is visible as a label in the QuickBooks UI.
         */
        name: string;

        /**
         * The owner of this custom field: `"0"` for a public custom field, which
         * QuickBooks users define and see, or an application's GUID in braces for a
         * private custom field, which appears only in requests that name that owner.
         */
        ownerId: string;

        /**
         * The data type of this custom field.
         */
        type:
          | 'amount_type'
          | 'date_time_type'
          | 'integer_type'
          | 'percent_type'
          | 'price_type'
          | 'quantity_type'
          | 'string_1024_type'
          | 'string_255_type';

        /**
         * The value of this custom field.
         */
        value: string;
      }

      /**
       * The site location where inventory for the item associated with this invoice line
       * is stored.
       */
      export interface InventorySite {
        /**
         * The unique identifier assigned by QuickBooks to this object. This ID is unique
         * across all objects of the same type, but not across different QuickBooks object
         * types.
         */
        id: string | null;

        /**
         * The fully-qualified unique name for this object, formed by combining the names
         * of its parent objects with its own `name`, separated by colons. Not
         * case-sensitive.
         */
        fullName: string | null;
      }

      /**
       * The specific location (e.g., bin or shelf) within the inventory site where the
       * item associated with this invoice line is stored.
       */
      export interface InventorySiteLocation {
        /**
         * The unique identifier assigned by QuickBooks to this object. This ID is unique
         * across all objects of the same type, but not across different QuickBooks object
         * types.
         */
        id: string | null;

        /**
         * The fully-qualified unique name for this object, formed by combining the names
         * of its parent objects with its own `name`, separated by colons. Not
         * case-sensitive.
         */
        fullName: string | null;
      }

      /**
       * The item associated with this invoice line. This can refer to any good or
       * service that the business buys or sells, including item types such as a service
       * item, inventory item, or special calculation item like a discount item or
       * sales-tax item.
       */
      export interface Item {
        /**
         * The unique identifier assigned by QuickBooks to this object. This ID is unique
         * across all objects of the same type, but not across different QuickBooks object
         * types.
         */
        id: string | null;

        /**
         * The fully-qualified unique name for this object, formed by combining the names
         * of its parent objects with its own `name`, separated by colons. Not
         * case-sensitive.
         */
        fullName: string | null;
      }

      /**
       * Specifies an alternative unit-of-measure set when updating this invoice line's
       * `unitOfMeasure` field (e.g., "pound" or "kilogram"). This allows you to select
       * units from a different set than the item's default unit-of-measure set, which
       * remains unchanged on the item itself. The override applies only to this specific
       * line. For example, you can sell an item typically measured in volume units using
       * weight units in a specific transaction by specifying a different unit-of-measure
       * set with this field.
       *
       * **IMPORTANT**: Right after QuickBooks Desktop launches, it can briefly report an
       * alternate `id` for a unit-of-measure set, so match on `fullName` when joining to
       * the unit-of-measure sets list.
       */
      export interface OverrideUnitOfMeasureSet {
        /**
         * The unique identifier assigned by QuickBooks to this object. This ID is unique
         * across all objects of the same type, but not across different QuickBooks object
         * types.
         */
        id: string | null;

        /**
         * The fully-qualified unique name for this object, formed by combining the names
         * of its parent objects with its own `name`, separated by colons. Not
         * case-sensitive.
         */
        fullName: string | null;
      }

      /**
       * The sales-tax code for this invoice line, determining whether it is taxable or
       * non-taxable. If set, this overrides any sales-tax codes defined on the parent
       * transaction or the associated item.
       *
       * Default codes include "Non" (non-taxable) and "Tax" (taxable), but custom codes
       * can also be created in QuickBooks Desktop. If QuickBooks Desktop is not set up
       * to charge sales tax (via the "Do You Charge Sales Tax?" preference), it assigns
       * the default non-taxable sales-tax code configured in the company file to all
       * sales.
       */
      export interface SalesTaxCode {
        /**
         * The unique identifier assigned by QuickBooks to this object. This ID is unique
         * across all objects of the same type, but not across different QuickBooks object
         * types.
         */
        id: string | null;

        /**
         * The fully-qualified unique name for this object, formed by combining the names
         * of its parent objects with its own `name`, separated by colons. Not
         * case-sensitive.
         */
        fullName: string | null;
      }
    }

    /**
     * Specifies an alternative unit-of-measure set when updating this invoice line
     * group's `unitOfMeasure` field (e.g., "pound" or "kilogram"). This allows you to
     * select units from a different set than the item's default unit-of-measure set,
     * which remains unchanged on the item itself. The override applies only to this
     * specific line. For example, you can sell an item typically measured in volume
     * units using weight units in a specific transaction by specifying a different
     * unit-of-measure set with this field.
     *
     * **IMPORTANT**: Right after QuickBooks Desktop launches, it can briefly report an
     * alternate `id` for a unit-of-measure set, so match on `fullName` when joining to
     * the unit-of-measure sets list.
     */
    export interface OverrideUnitOfMeasureSet {
      /**
       * The unique identifier assigned by QuickBooks to this object. This ID is unique
       * across all objects of the same type, but not across different QuickBooks object
       * types.
       */
      id: string | null;

      /**
       * The fully-qualified unique name for this object, formed by combining the names
       * of its parent objects with its own `name`, separated by colons. Not
       * case-sensitive.
       */
      fullName: string | null;
    }
  }

  export interface Line {
    /**
     * The unique identifier assigned by QuickBooks to this invoice line. This ID is
     * unique across all transaction line types.
     */
    id: string;

    /**
     * The monetary amount of this invoice line, represented as a decimal string. If
     * both `quantity` and `rate` are specified but not `amount`, QuickBooks will use
     * them to calculate `amount`. If `amount`, `rate`, and `quantity` are all
     * unspecified, then QuickBooks will calculate `amount` based on a `quantity` of
     * `1` and the suggested `rate`. This field cannot be cleared.
     */
    amount: string | null;

    /**
     * The invoice line's class. Classes can be used to categorize objects into
     * meaningful segments, such as department, location, or type of work. In
     * QuickBooks, class tracking is off by default. If a class is specified for the
     * entire parent transaction, it is automatically applied to all invoice lines
     * unless overridden here, at the transaction line level.
     */
    class: Line.Class | null;

    /**
     * The custom fields that have a value on this invoice line, for the owners named
     * in the request's `customFieldOwnerIds` (by default, the public custom fields).
     *
     * **NOTE**: To set or clear custom field values, use the invoice's
     * set-custom-fields endpoint. An update cannot change them, and its response
     * returns this as an empty array even when values exist; retrieve the invoice to
     * see them.
     */
    customFields: Array<Line.CustomField>;

    /**
     * A description of this invoice line.
     */
    description: string | null;

    /**
     * The expiration date for the serial number or lot number of the item associated
     * with this invoice line, in ISO 8601 format (YYYY-MM-DD). This is particularly
     * relevant for perishable or time-sensitive inventory items. Note that this field
     * is only supported on QuickBooks Desktop 2023 or later.
     */
    expirationDate: string | null;

    /**
     * The site location where inventory for the item associated with this invoice line
     * is stored.
     */
    inventorySite: Line.InventorySite | null;

    /**
     * The specific location (e.g., bin or shelf) within the inventory site where the
     * item associated with this invoice line is stored.
     */
    inventorySiteLocation: Line.InventorySiteLocation | null;

    /**
     * The item associated with this invoice line. This can refer to any good or
     * service that the business buys or sells, including item types such as a service
     * item, inventory item, or special calculation item like a discount item or
     * sales-tax item.
     */
    item: Line.Item | null;

    /**
     * The lot number of the item associated with this invoice line. Used for tracking
     * groups of inventory items that are purchased or manufactured together.
     */
    lotNumber: string | null;

    /**
     * The type of object. This value is always `"qbd_invoice_line"`.
     */
    objectType: 'qbd_invoice_line';

    /**
     * A built-in custom field for additional information specific to this invoice
     * line. Unlike the user-defined fields in the `customFields` array, this is a
     * standard QuickBooks field that exists for all invoice lines for convenience.
     * Developers often use this field for tracking information that doesn't fit into
     * other standard QuickBooks fields. Hidden by default in the QuickBooks UI.
     */
    otherCustomField1: string | null;

    /**
     * A second built-in custom field for additional information specific to this
     * invoice line. Unlike the user-defined fields in the `customFields` array, this
     * is a standard QuickBooks field that exists for all invoice lines for
     * convenience. Like `otherCustomField1`, developers often use this field for
     * tracking information that doesn't fit into other standard QuickBooks fields.
     * Hidden by default in the QuickBooks UI.
     */
    otherCustomField2: string | null;

    /**
     * Specifies an alternative unit-of-measure set when updating this invoice line's
     * `unitOfMeasure` field (e.g., "pound" or "kilogram"). This allows you to select
     * units from a different set than the item's default unit-of-measure set, which
     * remains unchanged on the item itself. The override applies only to this specific
     * line. For example, you can sell an item typically measured in volume units using
     * weight units in a specific transaction by specifying a different unit-of-measure
     * set with this field.
     *
     * **IMPORTANT**: Right after QuickBooks Desktop launches, it can briefly report an
     * alternate `id` for a unit-of-measure set, so match on `fullName` when joining to
     * the unit-of-measure sets list.
     */
    overrideUnitOfMeasureSet: Line.OverrideUnitOfMeasureSet | null;

    /**
     * The quantity of the item associated with this invoice line. This field cannot be
     * cleared.
     *
     * **NOTE**: Do not use this field if the associated item is a discount item.
     */
    quantity: number | null;

    /**
     * The price per unit for this invoice line. If both `rate` and `amount` are
     * specified, `rate` will be ignored. If both `quantity` and `amount` are specified
     * but not `rate`, QuickBooks will use them to calculate `rate`. Represented as a
     * decimal string. This field cannot be cleared.
     */
    rate: string | null;

    /**
     * The price of this invoice line expressed as a percentage. Typically used for
     * discount or markup items.
     */
    ratePercent: string | null;

    /**
     * The sales-tax code for this invoice line, determining whether it is taxable or
     * non-taxable. If set, this overrides any sales-tax codes defined on the parent
     * transaction or the associated item.
     *
     * Default codes include "Non" (non-taxable) and "Tax" (taxable), but custom codes
     * can also be created in QuickBooks Desktop. If QuickBooks Desktop is not set up
     * to charge sales tax (via the "Do You Charge Sales Tax?" preference), it assigns
     * the default non-taxable sales-tax code configured in the company file to all
     * sales.
     */
    salesTaxCode: Line.SalesTaxCode | null;

    /**
     * The serial number of the item associated with this invoice line. This is used
     * for tracking individual units of serialized inventory items.
     */
    serialNumber: string | null;

    /**
     * The date on which the service for this invoice line was or will be performed, in
     * ISO 8601 format (YYYY-MM-DD). This is particularly relevant for service items.
     */
    serviceDate: string | null;

    /**
     * The unit-of-measure used for the `quantity` in this invoice line. Must be a
     * valid unit within the item's available units of measure.
     */
    unitOfMeasure: string | null;
  }

  export namespace Line {
    /**
     * The invoice line's class. Classes can be used to categorize objects into
     * meaningful segments, such as department, location, or type of work. In
     * QuickBooks, class tracking is off by default. If a class is specified for the
     * entire parent transaction, it is automatically applied to all invoice lines
     * unless overridden here, at the transaction line level.
     */
    export interface Class {
      /**
       * The unique identifier assigned by QuickBooks to this object. This ID is unique
       * across all objects of the same type, but not across different QuickBooks object
       * types.
       */
      id: string | null;

      /**
       * The fully-qualified unique name for this object, formed by combining the names
       * of its parent objects with its own `name`, separated by colons. Not
       * case-sensitive.
       */
      fullName: string | null;
    }

    export interface CustomField {
      /**
       * The name of the custom field, unique for the specified `ownerId`. For public
       * custom fields, this name is visible as a label in the QuickBooks UI.
       */
      name: string;

      /**
       * The owner of this custom field: `"0"` for a public custom field, which
       * QuickBooks users define and see, or an application's GUID in braces for a
       * private custom field, which appears only in requests that name that owner.
       */
      ownerId: string;

      /**
       * The data type of this custom field.
       */
      type:
        | 'amount_type'
        | 'date_time_type'
        | 'integer_type'
        | 'percent_type'
        | 'price_type'
        | 'quantity_type'
        | 'string_1024_type'
        | 'string_255_type';

      /**
       * The value of this custom field.
       */
      value: string;
    }

    /**
     * The site location where inventory for the item associated with this invoice line
     * is stored.
     */
    export interface InventorySite {
      /**
       * The unique identifier assigned by QuickBooks to this object. This ID is unique
       * across all objects of the same type, but not across different QuickBooks object
       * types.
       */
      id: string | null;

      /**
       * The fully-qualified unique name for this object, formed by combining the names
       * of its parent objects with its own `name`, separated by colons. Not
       * case-sensitive.
       */
      fullName: string | null;
    }

    /**
     * The specific location (e.g., bin or shelf) within the inventory site where the
     * item associated with this invoice line is stored.
     */
    export interface InventorySiteLocation {
      /**
       * The unique identifier assigned by QuickBooks to this object. This ID is unique
       * across all objects of the same type, but not across different QuickBooks object
       * types.
       */
      id: string | null;

      /**
       * The fully-qualified unique name for this object, formed by combining the names
       * of its parent objects with its own `name`, separated by colons. Not
       * case-sensitive.
       */
      fullName: string | null;
    }

    /**
     * The item associated with this invoice line. This can refer to any good or
     * service that the business buys or sells, including item types such as a service
     * item, inventory item, or special calculation item like a discount item or
     * sales-tax item.
     */
    export interface Item {
      /**
       * The unique identifier assigned by QuickBooks to this object. This ID is unique
       * across all objects of the same type, but not across different QuickBooks object
       * types.
       */
      id: string | null;

      /**
       * The fully-qualified unique name for this object, formed by combining the names
       * of its parent objects with its own `name`, separated by colons. Not
       * case-sensitive.
       */
      fullName: string | null;
    }

    /**
     * Specifies an alternative unit-of-measure set when updating this invoice line's
     * `unitOfMeasure` field (e.g., "pound" or "kilogram"). This allows you to select
     * units from a different set than the item's default unit-of-measure set, which
     * remains unchanged on the item itself. The override applies only to this specific
     * line. For example, you can sell an item typically measured in volume units using
     * weight units in a specific transaction by specifying a different unit-of-measure
     * set with this field.
     *
     * **IMPORTANT**: Right after QuickBooks Desktop launches, it can briefly report an
     * alternate `id` for a unit-of-measure set, so match on `fullName` when joining to
     * the unit-of-measure sets list.
     */
    export interface OverrideUnitOfMeasureSet {
      /**
       * The unique identifier assigned by QuickBooks to this object. This ID is unique
       * across all objects of the same type, but not across different QuickBooks object
       * types.
       */
      id: string | null;

      /**
       * The fully-qualified unique name for this object, formed by combining the names
       * of its parent objects with its own `name`, separated by colons. Not
       * case-sensitive.
       */
      fullName: string | null;
    }

    /**
     * The sales-tax code for this invoice line, determining whether it is taxable or
     * non-taxable. If set, this overrides any sales-tax codes defined on the parent
     * transaction or the associated item.
     *
     * Default codes include "Non" (non-taxable) and "Tax" (taxable), but custom codes
     * can also be created in QuickBooks Desktop. If QuickBooks Desktop is not set up
     * to charge sales tax (via the "Do You Charge Sales Tax?" preference), it assigns
     * the default non-taxable sales-tax code configured in the company file to all
     * sales.
     */
    export interface SalesTaxCode {
      /**
       * The unique identifier assigned by QuickBooks to this object. This ID is unique
       * across all objects of the same type, but not across different QuickBooks object
       * types.
       */
      id: string | null;

      /**
       * The fully-qualified unique name for this object, formed by combining the names
       * of its parent objects with its own `name`, separated by colons. Not
       * case-sensitive.
       */
      fullName: string | null;
    }
  }

  export interface LinkedTransaction {
    /**
     * The unique identifier assigned by QuickBooks to this linked transaction. This ID
     * is unique across all transaction types.
     */
    id: string;

    /**
     * The monetary amount of this linked transaction, represented as a decimal string.
     */
    amount: string | null;

    /**
     * Indicates the nature of the link between the transactions: `amount` denotes an
     * amount-based link (e.g., an invoice linked to a payment), and `quantity` denotes
     * a quantity-based link (e.g., an invoice created from a sales order based on the
     * quantity of items received).
     */
    linkType: 'amount' | 'quantity' | null;

    /**
     * The type of object. This value is always `"qbd_linked_transaction"`.
     */
    objectType: 'qbd_linked_transaction';

    /**
     * The case-sensitive user-defined reference number for this linked transaction,
     * which can be used to identify the transaction in QuickBooks. This value is not
     * required to be unique and can be arbitrarily changed by the QuickBooks user.
     */
    refNumber: string | null;

    /**
     * The date of this linked transaction, in ISO 8601 format (YYYY-MM-DD).
     */
    transactionDate: string;

    /**
     * The type of transaction for this linked transaction.
     */
    transactionType:
      | 'ar_refund_credit_card'
      | 'bill'
      | 'bill_payment_check'
      | 'bill_payment_credit_card'
      | 'build_assembly'
      | 'charge'
      | 'check'
      | 'credit_card_charge'
      | 'credit_card_credit'
      | 'credit_memo'
      | 'deposit'
      | 'estimate'
      | 'inventory_adjustment'
      | 'invoice'
      | 'item_receipt'
      | 'journal_entry'
      | 'liability_adjustment'
      | 'paycheck'
      | 'payroll_liability_check'
      | 'purchase_order'
      | 'receive_payment'
      | 'sales_order'
      | 'sales_receipt'
      | 'sales_tax_payment_check'
      | 'transfer'
      | 'vendor_credit'
      | 'ytd_adjustment'
      | 'transfer_inventory'
      | 'unknown';
  }

  /**
   * The Accounts-Receivable (A/R) account to which this invoice is assigned, used to
   * track the amount owed. If omitted, QuickBooks Desktop uses the default A/R
   * account configured in the company file.
   *
   * **IMPORTANT**: If this invoice is linked to other transactions, this A/R account
   * must match the `receivablesAccount` used in all linked transactions.
   */
  export interface ReceivablesAccount {
    /**
     * The unique identifier assigned by QuickBooks to this object. This ID is unique
     * across all objects of the same type, but not across different QuickBooks object
     * types.
     */
    id: string | null;

    /**
     * The fully-qualified unique name for this object, formed by combining the names
     * of its parent objects with its own `name`, separated by colons. Not
     * case-sensitive.
     */
    fullName: string | null;
  }

  /**
   * The invoice's sales representative. Sales representatives can be employees,
   * vendors, or other names in QuickBooks.
   */
  export interface SalesRepresentative {
    /**
     * The unique identifier assigned by QuickBooks to this object. This ID is unique
     * across all objects of the same type, but not across different QuickBooks object
     * types.
     */
    id: string | null;

    /**
     * The fully-qualified unique name for this object, formed by combining the names
     * of its parent objects with its own `name`, separated by colons. Not
     * case-sensitive.
     */
    fullName: string | null;
  }

  /**
   * The sales-tax code for this invoice, determining whether it is taxable or
   * non-taxable. This can be overridden at the transaction-line level.
   *
   * Default codes include "Non" (non-taxable) and "Tax" (taxable), but custom codes
   * can also be created in QuickBooks Desktop. If QuickBooks Desktop is not set up
   * to charge sales tax (via the "Do You Charge Sales Tax?" preference), it assigns
   * the default non-taxable sales-tax code configured in the company file to all
   * sales.
   */
  export interface SalesTaxCode {
    /**
     * The unique identifier assigned by QuickBooks to this object. This ID is unique
     * across all objects of the same type, but not across different QuickBooks object
     * types.
     */
    id: string | null;

    /**
     * The fully-qualified unique name for this object, formed by combining the names
     * of its parent objects with its own `name`, separated by colons. Not
     * case-sensitive.
     */
    fullName: string | null;
  }

  /**
   * The sales-tax item used to calculate the actual tax amount for this invoice's
   * transactions by applying a specific tax rate collected for a single tax agency.
   * Unlike `salesTaxCode`, which only indicates general taxability, this field
   * drives the actual tax calculation and reporting.
   *
   * For invoices, while using this field to specify a single tax item/group that
   * applies uniformly is recommended, complex tax scenarios may require alternative
   * approaches. In such cases, you can set this field to a 0% tax item
   * (conventionally named "Tax Calculated On Invoice") and handle tax calculations
   * through line items instead. When using line items for taxes, note that only
   * individual tax items (not tax groups) can be used, subtotals can help apply a
   * tax to multiple items but only the first tax line after a subtotal is calculated
   * automatically (subsequent tax lines require manual amounts), and the rate column
   * will always display the actual tax amount rather than the rate percentage.
   */
  export interface SalesTaxItem {
    /**
     * The unique identifier assigned by QuickBooks to this object. This ID is unique
     * across all objects of the same type, but not across different QuickBooks object
     * types.
     */
    id: string | null;

    /**
     * The fully-qualified unique name for this object, formed by combining the names
     * of its parent objects with its own `name`, separated by colons. Not
     * case-sensitive.
     */
    fullName: string | null;
  }

  /**
   * The invoice's shipping address.
   */
  export interface ShippingAddress {
    /**
     * The city, district, suburb, town, or village name of the address.
     */
    city: string | null;

    /**
     * The country name of the address.
     */
    country: string | null;

    /**
     * The first line of the address (e.g., street, PO Box, or company name).
     */
    line1: string | null;

    /**
     * The second line of the address, if needed (e.g., apartment, suite, unit, or
     * building).
     */
    line2: string | null;

    /**
     * The third line of the address, if needed.
     */
    line3: string | null;

    /**
     * The fourth line of the address, if needed.
     */
    line4: string | null;

    /**
     * The fifth line of the address, if needed.
     */
    line5: string | null;

    /**
     * A note written at the bottom of the address in the form in which it appears,
     * such as the invoice form.
     */
    note: string | null;

    /**
     * The postal code or ZIP code of the address.
     */
    postalCode: string | null;

    /**
     * The state, county, province, or region name of the address.
     */
    state: string | null;
  }

  /**
   * The shipping method used for this invoice, such as standard mail or overnight
   * delivery.
   */
  export interface ShippingMethod {
    /**
     * The unique identifier assigned by QuickBooks to this object. This ID is unique
     * across all objects of the same type, but not across different QuickBooks object
     * types.
     */
    id: string | null;

    /**
     * The fully-qualified unique name for this object, formed by combining the names
     * of its parent objects with its own `name`, separated by colons. Not
     * case-sensitive.
     */
    fullName: string | null;
  }

  /**
   * The invoice's payment terms, defining when payment is due and any applicable
   * discounts.
   */
  export interface Terms {
    /**
     * The unique identifier assigned by QuickBooks to this object. This ID is unique
     * across all objects of the same type, but not across different QuickBooks object
     * types.
     */
    id: string | null;

    /**
     * The fully-qualified unique name for this object, formed by combining the names
     * of its parent objects with its own `name`, separated by colons. Not
     * case-sensitive.
     */
    fullName: string | null;
  }
}

export interface InvoiceDeleteResponse {
  /**
   * The QuickBooks-assigned unique identifier of the deleted invoice.
   */
  id: string;

  /**
   * Indicates whether the invoice was deleted.
   */
  deleted: boolean;

  /**
   * The type of object. This value is always `"qbd_invoice"`.
   */
  objectType: 'qbd_invoice';

  /**
   * The case-sensitive user-defined reference number of the deleted invoice.
   */
  refNumber: string | null;
}

export interface InvoiceVoidResponse {
  /**
   * The QuickBooks-assigned unique identifier of the voided invoice.
   */
  id: string;

  /**
   * The date and time when this invoice was created, in ISO 8601 format
   * (YYYY-MM-DDThh:mm:ss+hh:mm), which QuickBooks Desktop interprets in the local
   * timezone of the end-user's computer.
   */
  createdAt: string | null;

  /**
   * The type of object. This value is always `"qbd_invoice"`.
   */
  objectType: 'qbd_invoice';

  /**
   * The case-sensitive user-defined reference number of the voided invoice.
   */
  refNumber: string | null;

  /**
   * The date and time when this invoice was last updated, in ISO 8601 format
   * (YYYY-MM-DDThh:mm:ss+hh:mm), which QuickBooks Desktop interprets in the local
   * timezone of the end-user's computer.
   */
  updatedAt: string | null;

  /**
   * Indicates whether the invoice was voided.
   */
  voided: boolean;
}

export interface InvoiceCreateParams {
  /**
   * Body param: The customer or customer-job associated with this invoice.
   */
  customerId: string;

  /**
   * Body param: The date of this invoice, in ISO 8601 format (YYYY-MM-DD).
   */
  transactionDate: string;

  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Body param: Credits to apply to this invoice, reducing its balance. This creates
   * a link between this invoice and the specified credit transactions.
   *
   * **IMPORTANT**: By default, QuickBooks will not return any information about the
   * linked transactions in this endpoint's response even when this request is
   * successful. To see the transactions linked via this field, refetch the invoice
   * and check the `linkedTransactions` response field. If fetching a list of
   * invoices, you must also specify the parameter `includeLinkedTransactions=true`
   * to see the `linkedTransactions` response field.
   */
  applyCredits?: Array<InvoiceCreateParams.ApplyCredit>;

  /**
   * Body param: The invoice's billing address.
   */
  billingAddress?: InvoiceCreateParams.BillingAddress;

  /**
   * Body param: The invoice's class. Classes can be used to categorize objects into
   * meaningful segments, such as department, location, or type of work. In
   * QuickBooks, class tracking is off by default. A class defined here is
   * automatically used in this invoice's line items unless overridden at the line
   * item level.
   */
  classId?: string;

  /**
   * Body param: The message to display to the customer on the invoice.
   */
  customerMessageId?: string;

  /**
   * Body param: The predefined template in QuickBooks that determines the layout and
   * formatting for this invoice when printed or displayed.
   */
  documentTemplateId?: string;

  /**
   * Body param: The date by which this invoice must be paid, in ISO 8601 format
   * (YYYY-MM-DD).
   *
   * **NOTE**: If `dueDate` is excluded when creating this invoice, QuickBooks might
   * determine the due date according to the terms set for this customer.
   */
  dueDate?: string;

  /**
   * Body param: The market exchange rate between this invoice's currency and the
   * home currency in QuickBooks at the time of this transaction. Represented as a
   * decimal value (e.g., 1.2345 for 1 EUR = 1.2345 USD if USD is the home currency).
   */
  exchangeRate?: number;

  /**
   * Body param: A globally unique identifier (GUID) you, the developer, can provide
   * for tracking this object in your external system. This field is immutable and
   * can only be set during object creation.
   *
   * **IMPORTANT**: This field must be formatted as a valid GUID; otherwise,
   * QuickBooks will return an error.
   */
  externalId?: string;

  /**
   * Body param: Whether this invoice includes a finance charge. This field is
   * immutable and can only be set during invoice creation.
   */
  isFinanceCharge?: boolean;

  /**
   * Body param: Indicates whether this invoice has not been completed or is in a
   * draft version.
   */
  isPending?: boolean;

  /**
   * Body param: Indicates whether this invoice is included in the queue of documents
   * for QuickBooks to email to the customer.
   */
  isQueuedForEmail?: boolean;

  /**
   * Body param: Indicates whether this invoice is included in the queue of documents
   * for QuickBooks to print.
   */
  isQueuedForPrint?: boolean;

  /**
   * Body param: The invoice's line item groups, each representing a predefined set
   * of related items.
   */
  lineGroups?: Array<InvoiceCreateParams.LineGroup>;

  /**
   * Body param: Use this array to choose where line items and groups appear on the
   * invoice. `lineOrder` lists one value for each row, from top to bottom. `line`
   * means the next row in `lines`. `line_group` means the next row in `lineGroups`.
   *
   * For example, `lineGroups` lists groups A and B. `lines` lists A's service
   * charge, then B's. To put each charge directly below its group, set `lineOrder`
   * to `["line_group", "line", "line_group", "line"]`. The four rows are
   * `lineGroups[0]`, `lines[0]`, `lineGroups[1]`, and `lines[1]`.
   *
   * **IMPORTANT**: Include one `line` per row in `lines` and one `line_group` per
   * group in `lineGroups`. Do not count lines inside groups. Conductor rejects other
   * values or incorrect counts with HTTP `400` (`INVALID_PARAMETERS`) before
   * contacting QuickBooks Desktop.
   *
   * **NOTE**: If you omit `lineOrder`, QuickBooks Desktop places all rows from
   * `lines` before those from `lineGroups`. Check `lineOrder` in the response to
   * verify the stored order.
   */
  lineOrder?: Array<'line' | 'line_group'>;

  /**
   * Body param: The invoice's line items, each representing a single product or
   * service sold.
   */
  lines?: Array<InvoiceCreateParams.Line>;

  /**
   * Body param: IDs of existing transactions that you wish to link to this invoice,
   * such as payments applied, credits used, or associated purchase orders. Note that
   * this links entire transactions, not individual transaction lines. If you want to
   * link individual lines in a transaction, instead use the field
   * `linkToTransactionLine` on this invoice's lines, if available.
   *
   * Transactions can only be linked when creating this invoice and cannot be
   * unlinked later.
   *
   * You can use both `linkToTransactionIds` (on this invoice) and
   * `linkToTransactionLine` (on its transaction lines) as long as they do NOT link
   * to the same transaction (otherwise, QuickBooks will return an error). QuickBooks
   * will also return an error if you attempt to link a transaction that is empty or
   * already closed.
   *
   * **IMPORTANT**: By default, QuickBooks will not return any information about the
   * linked transactions in this endpoint's response even when this request is
   * successful. To see the transactions linked via this field, refetch the invoice
   * and check the `linkedTransactions` response field. If fetching a list of
   * invoices, you must also specify the parameter `includeLinkedTransactions=true`
   * to see the `linkedTransactions` response field.
   */
  linkToTransactionIds?: Array<string>;

  /**
   * Body param: A memo or note for this invoice that appears in reports, but not on
   * the invoice. Use `customerMessage` to add a note to this invoice.
   *
   * Maximum length: 4095 characters.
   */
  memo?: string;

  /**
   * Body param: A built-in custom field for additional information specific to this
   * invoice. Unlike the user-defined fields in the `customFields` array, this is a
   * standard QuickBooks field that exists for all invoices for convenience.
   * Developers often use this field for tracking information that doesn't fit into
   * other standard QuickBooks fields. Unlike `otherCustomField1` and
   * `otherCustomField2`, which are line item fields, this exists at the transaction
   * level. Hidden by default in the QuickBooks UI.
   *
   * Maximum length: 29 characters.
   */
  otherCustomField?: string;

  /**
   * Body param: The customer's Purchase Order (PO) number associated with this
   * invoice. This field is often used to cross-reference the invoice with the
   * customer's purchasing system.
   *
   * Maximum length: 25 characters.
   */
  purchaseOrderNumber?: string;

  /**
   * Body param: The Accounts-Receivable (A/R) account to which this invoice is
   * assigned, used to track the amount owed. If omitted, QuickBooks Desktop uses the
   * default A/R account configured in the company file.
   *
   * **IMPORTANT**: If this invoice is linked to other transactions, this A/R account
   * must match the `receivablesAccount` used in all linked transactions.
   */
  receivablesAccountId?: string;

  /**
   * Body param: The case-sensitive user-defined reference number for this invoice,
   * which can be used to identify the transaction in QuickBooks. This value is not
   * required to be unique and can be arbitrarily changed by the QuickBooks user.
   * When left blank in this create request, this field will be left blank in
   * QuickBooks (i.e., it does _not_ auto-increment).
   *
   * Maximum length: 11 characters.
   */
  refNumber?: string;

  /**
   * Body param: The invoice's sales representative. Sales representatives can be
   * employees, vendors, or other names in QuickBooks.
   */
  salesRepresentativeId?: string;

  /**
   * Body param: The sales-tax code for this invoice, determining whether it is
   * taxable or non-taxable. This can be overridden at the transaction-line level.
   *
   * Default codes include "Non" (non-taxable) and "Tax" (taxable), but custom codes
   * can also be created in QuickBooks Desktop. If QuickBooks Desktop is not set up
   * to charge sales tax (via the "Do You Charge Sales Tax?" preference), it assigns
   * the default non-taxable sales-tax code configured in the company file to all
   * sales.
   */
  salesTaxCodeId?: string;

  /**
   * Body param: The sales-tax item used to calculate the actual tax amount for this
   * invoice's transactions by applying a specific tax rate collected for a single
   * tax agency. Unlike `salesTaxCode`, which only indicates general taxability, this
   * field drives the actual tax calculation and reporting.
   *
   * For invoices, while using this field to specify a single tax item/group that
   * applies uniformly is recommended, complex tax scenarios may require alternative
   * approaches. In such cases, you can set this field to a 0% tax item
   * (conventionally named "Tax Calculated On Invoice") and handle tax calculations
   * through line items instead. When using line items for taxes, note that only
   * individual tax items (not tax groups) can be used, subtotals can help apply a
   * tax to multiple items but only the first tax line after a subtotal is calculated
   * automatically (subsequent tax lines require manual amounts), and the rate column
   * will always display the actual tax amount rather than the rate percentage.
   */
  salesTaxItemId?: string;

  /**
   * Body param: The origin location from where the product associated with this
   * invoice is shipped. This is the point at which ownership and liability for goods
   * transfer from seller to buyer. Internally, QuickBooks uses the term "FOB" for
   * this field, which stands for "freight on board". This field is informational and
   * has no accounting implications.
   *
   * Maximum length: 13 characters.
   */
  shipmentOrigin?: string;

  /**
   * Body param: The invoice's shipping address.
   */
  shippingAddress?: InvoiceCreateParams.ShippingAddress;

  /**
   * Body param: The date when the products or services for this invoice were shipped
   * or are expected to be shipped, in ISO 8601 format (YYYY-MM-DD).
   */
  shippingDate?: string;

  /**
   * Body param: The shipping method used for this invoice, such as standard mail or
   * overnight delivery.
   */
  shippingMethodId?: string;

  /**
   * Body param: The invoice's payment terms, defining when payment is due and any
   * applicable discounts.
   */
  termsId?: string;
}

export namespace InvoiceCreateParams {
  export interface ApplyCredit {
    /**
     * The amount of the selected credit transaction to apply to this transaction,
     * represented as a decimal string.
     *
     * Decimal string format: exactly 2 decimal places when cents are included and up
     * to 13 digits before the decimal point (for example, "123.45").
     */
    appliedAmount: string;

    /**
     * The unique identifier of the credit transaction to apply to this transaction,
     * such as a credit memo, vendor credit, or journal-entry credit.
     */
    creditTransactionId: string;

    /**
     * Indicates whether to override the credit.
     */
    overrideCreditApplication?: boolean;
  }

  /**
   * The invoice's billing address.
   */
  export interface BillingAddress {
    /**
     * The city, district, suburb, town, or village name of the address.
     *
     * Maximum length: 31 characters.
     */
    city?: string;

    /**
     * The country name of the address.
     *
     * Maximum length: 31 characters.
     */
    country?: string;

    /**
     * The first line of the address (e.g., street, PO Box, or company name).
     *
     * Maximum length: 41 characters.
     */
    line1?: string;

    /**
     * The second line of the address, if needed (e.g., apartment, suite, unit, or
     * building).
     *
     * Maximum length: 41 characters.
     */
    line2?: string;

    /**
     * The third line of the address, if needed.
     *
     * Maximum length: 41 characters.
     */
    line3?: string;

    /**
     * The fourth line of the address, if needed.
     *
     * Maximum length: 41 characters.
     */
    line4?: string;

    /**
     * The fifth line of the address, if needed.
     *
     * Maximum length: 41 characters.
     */
    line5?: string;

    /**
     * A note written at the bottom of the address in the form in which it appears,
     * such as the invoice form.
     *
     * Maximum length: 41 characters.
     */
    note?: string;

    /**
     * The postal code or ZIP code of the address.
     *
     * Maximum length: 13 characters.
     */
    postalCode?: string;

    /**
     * The state, county, province, or region name of the address.
     *
     * Maximum length: 21 characters.
     */
    state?: string;
  }

  export interface LineGroup {
    /**
     * The invoice line group's item group, representing a predefined set of items
     * bundled because they are commonly purchased together or grouped for faster
     * entry.
     */
    itemGroupId: string;

    /**
     * The custom field values to set on this invoice line group when it is created. To
     * change them afterward, use the invoice's set-custom-fields endpoint.
     */
    customFields?: Array<LineGroup.CustomField>;

    /**
     * The site location where inventory for the item group associated with this
     * invoice line group is stored.
     */
    inventorySiteId?: string;

    /**
     * The specific location (e.g., bin or shelf) within the inventory site where the
     * item group associated with this invoice line group is stored.
     */
    inventorySiteLocationId?: string;

    /**
     * The quantity of the item group associated with this invoice line group. This
     * field cannot be cleared.
     *
     * **NOTE**: Do not use this field if the associated item group is a discount item
     * group.
     */
    quantity?: number;

    /**
     * The date on which the service for this invoice line group was or will be
     * performed, in ISO 8601 format (YYYY-MM-DD). This is particularly relevant for
     * service items.
     */
    serviceDate?: string;

    /**
     * The unit-of-measure used for the `quantity` in this invoice line group. Must be
     * a valid unit within the item's available units of measure.
     *
     * Maximum length: 31 characters.
     */
    unitOfMeasure?: string;
  }

  export namespace LineGroup {
    export interface CustomField {
      /**
       * The name of the custom field, unique for the specified `ownerId`. For public
       * custom fields, this name is visible as a label in the QuickBooks UI.
       *
       * Maximum length: 31 characters.
       */
      name: string;

      /**
       * The owner of this custom field: `"0"` for a public custom field, which
       * QuickBooks users define and see, or an application's GUID in braces for a
       * private custom field, which appears only in requests that name that owner.
       */
      ownerId: string;

      /**
       * The value of this custom field. A public custom field's value can have at most
       * 30 characters.
       */
      value: string;
    }
  }

  export interface Line {
    /**
     * The monetary amount of this invoice line, represented as a decimal string. If
     * both `quantity` and `rate` are specified but not `amount`, QuickBooks will use
     * them to calculate `amount`. If `amount`, `rate`, and `quantity` are all
     * unspecified, then QuickBooks will calculate `amount` based on a `quantity` of
     * `1` and the suggested `rate`. This field cannot be cleared.
     *
     * Decimal string format: exactly 2 decimal places when cents are included and up
     * to 13 digits before the decimal point (for example, "123.45").
     */
    amount?: string;

    /**
     * The invoice line's class. Classes can be used to categorize objects into
     * meaningful segments, such as department, location, or type of work. In
     * QuickBooks, class tracking is off by default. If a class is specified for the
     * entire parent transaction, it is automatically applied to all invoice lines
     * unless overridden here, at the transaction line level.
     */
    classId?: string;

    /**
     * The custom field values to set on this invoice line when it is created. To
     * change them afterward, use the invoice's set-custom-fields endpoint.
     */
    customFields?: Array<Line.CustomField>;

    /**
     * A description of this invoice line.
     *
     * Maximum length: 4095 characters.
     */
    description?: string;

    /**
     * The site location where inventory for the item associated with this invoice line
     * is stored.
     */
    inventorySiteId?: string;

    /**
     * The specific location (e.g., bin or shelf) within the inventory site where the
     * item associated with this invoice line is stored.
     */
    inventorySiteLocationId?: string;

    /**
     * The item associated with this invoice line. This can refer to any good or
     * service that the business buys or sells, including item types such as a service
     * item, inventory item, or special calculation item like a discount item or
     * sales-tax item.
     */
    itemId?: string;

    /**
     * An existing transaction line that you wish to link to this invoice line. Note
     * that this only links to a single transaction line item, not an entire
     * transaction. If you want to link an entire transaction and bring in all its
     * lines, instead use the field `linkToTransactionIds` on the parent transaction,
     * if available. For invoice lines, you can only link to sales orders; QuickBooks
     * does not support linking invoice lines to other transaction types.
     *
     * Transaction lines can only be linked when creating this invoice line and cannot
     * be unlinked later.
     *
     * **IMPORTANT**: If you use `linkToTransactionLine` on this invoice line, you
     * cannot use the field `itemId` on this line (QuickBooks will return an error)
     * because this field brings in all of the item information you need. You can,
     * however, specify whatever `quantity` or `rate` that you want, or any other
     * transaction line element other than `itemId`.
     *
     * If the parent transaction supports the `linkToTransactionIds` field, you can use
     * both `linkToTransactionLine` (on this invoice line) and `linkToTransactionIds`
     * (on its parent transaction) in the same request as long as they do NOT link to
     * the same transaction (otherwise, QuickBooks will return an error). QuickBooks
     * will also return an error if you attempt to link a transaction that is empty or
     * already closed, or if lines linking to the same transaction are not in that
     * transaction's line order.
     *
     * **IMPORTANT**: By default, QuickBooks will not return any information about the
     * linked transaction line in this endpoint's response even when this request is
     * successful. To see the transaction line linked via this field, refetch the
     * parent invoice and check the `linkedTransactions` response field. If fetching a
     * list of invoices, you must also specify the parameter
     * `includeLinkedTransactions=true` to see the `linkedTransactions` response field.
     */
    linkToTransactionLine?: Line.LinkToTransactionLine;

    /**
     * The lot number of the item associated with this invoice line. Used for tracking
     * groups of inventory items that are purchased or manufactured together.
     *
     * Maximum length: 40 characters.
     */
    lotNumber?: string;

    /**
     * A built-in custom field for additional information specific to this invoice
     * line. Unlike the user-defined fields in the `customFields` array, this is a
     * standard QuickBooks field that exists for all invoice lines for convenience.
     * Developers often use this field for tracking information that doesn't fit into
     * other standard QuickBooks fields. Hidden by default in the QuickBooks UI.
     *
     * Maximum length: 29 characters.
     */
    otherCustomField1?: string;

    /**
     * A second built-in custom field for additional information specific to this
     * invoice line. Unlike the user-defined fields in the `customFields` array, this
     * is a standard QuickBooks field that exists for all invoice lines for
     * convenience. Like `otherCustomField1`, developers often use this field for
     * tracking information that doesn't fit into other standard QuickBooks fields.
     * Hidden by default in the QuickBooks UI.
     *
     * Maximum length: 29 characters.
     */
    otherCustomField2?: string;

    /**
     * The account to use for this invoice line, overriding the default account
     * associated with the item.
     */
    overrideItemAccountId?: string;

    /**
     * The price level applied to this invoice line. This overrides any price level set
     * on the corresponding customer. The resulting invoice line will not show this
     * price level, only the final `rate` calculated from it.
     */
    priceLevelId?: string;

    /**
     * Specifies how to resolve price rule conflicts when adding or modifying this
     * invoice line.
     */
    priceRuleConflictStrategy?: 'base_price' | 'zero';

    /**
     * The quantity of the item associated with this invoice line. This field cannot be
     * cleared.
     *
     * **NOTE**: Do not use this field if the associated item is a discount item.
     */
    quantity?: number;

    /**
     * The price per unit for this invoice line. If both `rate` and `amount` are
     * specified, `rate` will be ignored. If both `quantity` and `amount` are specified
     * but not `rate`, QuickBooks will use them to calculate `rate`. Represented as a
     * decimal string. This field cannot be cleared.
     *
     * Decimal string format: up to 5 decimal places and up to 10 digits before the
     * decimal point (for example, "123.45").
     */
    rate?: string;

    /**
     * The price of this invoice line expressed as a percentage. Typically used for
     * discount or markup items.
     */
    ratePercent?: string;

    /**
     * The sales-tax code for this invoice line, determining whether it is taxable or
     * non-taxable. If set, this overrides any sales-tax codes defined on the parent
     * transaction or the associated item.
     *
     * Default codes include "Non" (non-taxable) and "Tax" (taxable), but custom codes
     * can also be created in QuickBooks Desktop. If QuickBooks Desktop is not set up
     * to charge sales tax (via the "Do You Charge Sales Tax?" preference), it assigns
     * the default non-taxable sales-tax code configured in the company file to all
     * sales.
     */
    salesTaxCodeId?: string;

    /**
     * The serial number of the item associated with this invoice line. This is used
     * for tracking individual units of serialized inventory items.
     *
     * Maximum length: 4095 characters.
     */
    serialNumber?: string;

    /**
     * The date on which the service for this invoice line was or will be performed, in
     * ISO 8601 format (YYYY-MM-DD). This is particularly relevant for service items.
     */
    serviceDate?: string;

    /**
     * The unit-of-measure used for the `quantity` in this invoice line. Must be a
     * valid unit within the item's available units of measure.
     *
     * Maximum length: 31 characters.
     */
    unitOfMeasure?: string;
  }

  export namespace Line {
    export interface CustomField {
      /**
       * The name of the custom field, unique for the specified `ownerId`. For public
       * custom fields, this name is visible as a label in the QuickBooks UI.
       *
       * Maximum length: 31 characters.
       */
      name: string;

      /**
       * The owner of this custom field: `"0"` for a public custom field, which
       * QuickBooks users define and see, or an application's GUID in braces for a
       * private custom field, which appears only in requests that name that owner.
       */
      ownerId: string;

      /**
       * The value of this custom field. A public custom field's value can have at most
       * 30 characters.
       */
      value: string;
    }

    /**
     * An existing transaction line that you wish to link to this invoice line. Note
     * that this only links to a single transaction line item, not an entire
     * transaction. If you want to link an entire transaction and bring in all its
     * lines, instead use the field `linkToTransactionIds` on the parent transaction,
     * if available. For invoice lines, you can only link to sales orders; QuickBooks
     * does not support linking invoice lines to other transaction types.
     *
     * Transaction lines can only be linked when creating this invoice line and cannot
     * be unlinked later.
     *
     * **IMPORTANT**: If you use `linkToTransactionLine` on this invoice line, you
     * cannot use the field `itemId` on this line (QuickBooks will return an error)
     * because this field brings in all of the item information you need. You can,
     * however, specify whatever `quantity` or `rate` that you want, or any other
     * transaction line element other than `itemId`.
     *
     * If the parent transaction supports the `linkToTransactionIds` field, you can use
     * both `linkToTransactionLine` (on this invoice line) and `linkToTransactionIds`
     * (on its parent transaction) in the same request as long as they do NOT link to
     * the same transaction (otherwise, QuickBooks will return an error). QuickBooks
     * will also return an error if you attempt to link a transaction that is empty or
     * already closed, or if lines linking to the same transaction are not in that
     * transaction's line order.
     *
     * **IMPORTANT**: By default, QuickBooks will not return any information about the
     * linked transaction line in this endpoint's response even when this request is
     * successful. To see the transaction line linked via this field, refetch the
     * parent invoice and check the `linkedTransactions` response field. If fetching a
     * list of invoices, you must also specify the parameter
     * `includeLinkedTransactions=true` to see the `linkedTransactions` response field.
     */
    export interface LinkToTransactionLine {
      /**
       * The ID of the transaction to which to link this transaction.
       */
      transactionId: string;

      /**
       * The ID of the transaction line to which to link this transaction.
       */
      transactionLineId: string;
    }
  }

  /**
   * The invoice's shipping address.
   */
  export interface ShippingAddress {
    /**
     * The city, district, suburb, town, or village name of the address.
     *
     * Maximum length: 31 characters.
     */
    city?: string;

    /**
     * The country name of the address.
     *
     * Maximum length: 31 characters.
     */
    country?: string;

    /**
     * The first line of the address (e.g., street, PO Box, or company name).
     *
     * Maximum length: 41 characters.
     */
    line1?: string;

    /**
     * The second line of the address, if needed (e.g., apartment, suite, unit, or
     * building).
     *
     * Maximum length: 41 characters.
     */
    line2?: string;

    /**
     * The third line of the address, if needed.
     *
     * Maximum length: 41 characters.
     */
    line3?: string;

    /**
     * The fourth line of the address, if needed.
     *
     * Maximum length: 41 characters.
     */
    line4?: string;

    /**
     * The fifth line of the address, if needed.
     *
     * Maximum length: 41 characters.
     */
    line5?: string;

    /**
     * A note written at the bottom of the address in the form in which it appears,
     * such as the invoice form.
     *
     * Maximum length: 41 characters.
     */
    note?: string;

    /**
     * The postal code or ZIP code of the address.
     *
     * Maximum length: 13 characters.
     */
    postalCode?: string;

    /**
     * The state, county, province, or region name of the address.
     *
     * Maximum length: 21 characters.
     */
    state?: string;
  }
}

export interface InvoiceRetrieveParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: The owners whose custom fields to return on invoices. Defaults to
   * `["0"]`, the public custom fields people create and see in QuickBooks. For an
   * application's private custom fields, list its owner ID, a GUID in braces. Only
   * listed owners are returned, so keep `"0"` for the public ones. QuickBooks
   * rejects the whole request if a listed private owner has no custom fields for
   * invoices.
   */
  customFieldOwnerIds?: Array<string>;
}

export interface InvoiceUpdateParams {
  /**
   * Body param: The current QuickBooks-assigned revision number of the invoice
   * object you are updating, which you can get by fetching the object first. Provide
   * the most recent `revisionNumber` to ensure you're working with the latest data;
   * otherwise, the update will return an error.
   */
  revisionNumber: string;

  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Body param: Credits to apply to this invoice, reducing its balance. This creates
   * a link between this invoice and the specified credit transactions. For
   * credit-only applications with no received payment amount, update the invoice
   * using this field.
   *
   * **IMPORTANT**: By default, QuickBooks will not return any information about the
   * linked transactions in this endpoint's response even when this request is
   * successful. To see the transactions linked via this field, refetch the invoice
   * and check the `linkedTransactions` response field. If fetching a list of
   * invoices, you must also specify the parameter `includeLinkedTransactions=true`
   * to see the `linkedTransactions` response field.
   */
  applyCredits?: Array<InvoiceUpdateParams.ApplyCredit>;

  /**
   * Body param: The invoice's billing address.
   *
   * **NOTE**: Address fields you omit keep their stored values; send a field as an
   * empty string to clear it.
   */
  billingAddress?: InvoiceUpdateParams.BillingAddress;

  /**
   * Body param: The invoice's class. Classes can be used to categorize objects into
   * meaningful segments, such as department, location, or type of work. In
   * QuickBooks, class tracking is off by default. A class defined here is
   * automatically used in this invoice's line items unless overridden at the line
   * item level.
   */
  classId?: string;

  /**
   * Body param: The customer or customer-job associated with this invoice.
   */
  customerId?: string;

  /**
   * Body param: The message to display to the customer on the invoice.
   */
  customerMessageId?: string;

  /**
   * Body param: The predefined template in QuickBooks that determines the layout and
   * formatting for this invoice when printed or displayed.
   */
  documentTemplateId?: string;

  /**
   * Body param: The date by which this invoice must be paid, in ISO 8601 format
   * (YYYY-MM-DD).
   */
  dueDate?: string;

  /**
   * Body param: The market exchange rate between this invoice's currency and the
   * home currency in QuickBooks at the time of this transaction. Represented as a
   * decimal value (e.g., 1.2345 for 1 EUR = 1.2345 USD if USD is the home currency).
   */
  exchangeRate?: number;

  /**
   * Body param: Indicates whether this invoice has not been completed or is in a
   * draft version.
   */
  isPending?: boolean;

  /**
   * Body param: Indicates whether this invoice is included in the queue of documents
   * for QuickBooks to email to the customer.
   */
  isQueuedForEmail?: boolean;

  /**
   * Body param: Indicates whether this invoice is included in the queue of documents
   * for QuickBooks to print.
   */
  isQueuedForPrint?: boolean;

  /**
   * Body param: The invoice's line item groups, each representing a predefined set
   * of related items.
   *
   * **IMPORTANT**:
   *
   * 1. The invoice's line item groups (`lineGroups`) and line items (`lines`) share
   *    one list. If you include either array in your update, QuickBooks Desktop
   *    removes every entry in that list whose `id` you omit. **Sending `lineGroups`
   *    without `lines` removes all existing line items.** To keep a line or group
   *    unchanged, include an object with just its `id` in the corresponding array.
   *    You do not need to list the lines inside an unchanged group.
   *
   * 2. To add a new line item group, include it here with the `id` field set to
   *    `-1`.
   *
   * 3. To leave the entire list unchanged, omit both `lineGroups` and `lines`.
   */
  lineGroups?: Array<InvoiceUpdateParams.LineGroup>;

  /**
   * Body param: Use this array to choose where new line items and groups appear on
   * the invoice. `lineOrder` lists one value per row you keep or add, from top to
   * bottom. `line` means the next row in `lines`. `line_group` means the next row in
   * `lineGroups`.
   *
   * For example, `lineGroups` lists groups A and B. `lines` lists A's service
   * charge, then B's. Set each charge's `id` to `-1`. To put each charge directly
   * below its group, set `lineOrder` to
   * `["line_group", "line", "line_group", "line"]`. The four rows are
   * `lineGroups[0]`, `lines[0]`, `lineGroups[1]`, and `lines[1]`.
   *
   * **IMPORTANT**: You choose only where new rows go. Keep existing rows in the
   * relative order last returned in `lineOrder`. Otherwise, QuickBooks Desktop
   * rejects the entire update (error `3290`, HTTP `502`, `QBD_REQUEST_ERROR`). Each
   * group counts once. Do not count its lines. Invalid values or counts return HTTP
   * `400` (`INVALID_PARAMETERS`).
   *
   * **NOTE**: Without `lineOrder`, a new line immediately follows the line you list
   * before it in `lines`. If listed first in `lines`, it goes first. A new group
   * goes directly before the next existing group you list in `lineGroups`. If there
   * is none, it goes last.
   */
  lineOrder?: Array<'line' | 'line_group'>;

  /**
   * Body param: The invoice's line items, each representing a single product or
   * service sold.
   *
   * **IMPORTANT**:
   *
   * 1. The invoice's line items (`lines`) and line item groups (`lineGroups`) share
   *    one list. If you include either array in your update, QuickBooks Desktop
   *    removes every entry in that list whose `id` you omit. **Sending `lines`
   *    without `lineGroups` removes all existing line item groups.** To keep a line
   *    or group unchanged, include an object with just its `id` in the corresponding
   *    array. You do not need to list the lines inside an unchanged group.
   *
   * 2. To add a new line item, include it here with the `id` field set to `-1`.
   *
   * 3. To leave the entire list unchanged, omit both `lines` and `lineGroups`.
   */
  lines?: Array<InvoiceUpdateParams.Line>;

  /**
   * Body param: A memo or note for this invoice that appears in reports, but not on
   * the invoice. Use `customerMessage` to add a note to this invoice.
   *
   * Maximum length: 4095 characters.
   */
  memo?: string;

  /**
   * Body param: A built-in custom field for additional information specific to this
   * invoice. Unlike the user-defined fields in the `customFields` array, this is a
   * standard QuickBooks field that exists for all invoices for convenience.
   * Developers often use this field for tracking information that doesn't fit into
   * other standard QuickBooks fields. Unlike `otherCustomField1` and
   * `otherCustomField2`, which are line item fields, this exists at the transaction
   * level. Hidden by default in the QuickBooks UI.
   *
   * Maximum length: 29 characters.
   */
  otherCustomField?: string;

  /**
   * Body param: The customer's Purchase Order (PO) number associated with this
   * invoice. This field is often used to cross-reference the invoice with the
   * customer's purchasing system.
   *
   * Maximum length: 25 characters.
   */
  purchaseOrderNumber?: string;

  /**
   * Body param: The Accounts-Receivable (A/R) account to which this invoice is
   * assigned, used to track the amount owed. If omitted, QuickBooks Desktop uses the
   * default A/R account configured in the company file.
   *
   * **IMPORTANT**: If this invoice is linked to other transactions, this A/R account
   * must match the `receivablesAccount` used in all linked transactions.
   */
  receivablesAccountId?: string;

  /**
   * Body param: The case-sensitive user-defined reference number for this invoice,
   * which can be used to identify the transaction in QuickBooks. This value is not
   * required to be unique and can be arbitrarily changed by the QuickBooks user.
   *
   * Maximum length: 11 characters.
   */
  refNumber?: string;

  /**
   * Body param: The invoice's sales representative. Sales representatives can be
   * employees, vendors, or other names in QuickBooks.
   */
  salesRepresentativeId?: string;

  /**
   * Body param: The sales-tax code for this invoice, determining whether it is
   * taxable or non-taxable. This can be overridden at the transaction-line level.
   *
   * Default codes include "Non" (non-taxable) and "Tax" (taxable), but custom codes
   * can also be created in QuickBooks Desktop. If QuickBooks Desktop is not set up
   * to charge sales tax (via the "Do You Charge Sales Tax?" preference), it assigns
   * the default non-taxable sales-tax code configured in the company file to all
   * sales.
   */
  salesTaxCodeId?: string;

  /**
   * Body param: The sales-tax item used to calculate the actual tax amount for this
   * invoice's transactions by applying a specific tax rate collected for a single
   * tax agency. Unlike `salesTaxCode`, which only indicates general taxability, this
   * field drives the actual tax calculation and reporting.
   *
   * For invoices, while using this field to specify a single tax item/group that
   * applies uniformly is recommended, complex tax scenarios may require alternative
   * approaches. In such cases, you can set this field to a 0% tax item
   * (conventionally named "Tax Calculated On Invoice") and handle tax calculations
   * through line items instead. When using line items for taxes, note that only
   * individual tax items (not tax groups) can be used, subtotals can help apply a
   * tax to multiple items but only the first tax line after a subtotal is calculated
   * automatically (subsequent tax lines require manual amounts), and the rate column
   * will always display the actual tax amount rather than the rate percentage.
   */
  salesTaxItemId?: string;

  /**
   * Body param: The origin location from where the product associated with this
   * invoice is shipped. This is the point at which ownership and liability for goods
   * transfer from seller to buyer. Internally, QuickBooks uses the term "FOB" for
   * this field, which stands for "freight on board". This field is informational and
   * has no accounting implications.
   *
   * Maximum length: 13 characters.
   */
  shipmentOrigin?: string;

  /**
   * Body param: The invoice's shipping address.
   *
   * **NOTE**: Address fields you omit keep their stored values; send a field as an
   * empty string to clear it.
   */
  shippingAddress?: InvoiceUpdateParams.ShippingAddress;

  /**
   * Body param: The date when the products or services for this invoice were shipped
   * or are expected to be shipped, in ISO 8601 format (YYYY-MM-DD).
   */
  shippingDate?: string;

  /**
   * Body param: The shipping method used for this invoice, such as standard mail or
   * overnight delivery.
   */
  shippingMethodId?: string;

  /**
   * Body param: The invoice's payment terms, defining when payment is due and any
   * applicable discounts.
   */
  termsId?: string;

  /**
   * Body param: The date of this invoice, in ISO 8601 format (YYYY-MM-DD).
   */
  transactionDate?: string;
}

export namespace InvoiceUpdateParams {
  export interface ApplyCredit {
    /**
     * The amount of the selected credit transaction to apply to this transaction,
     * represented as a decimal string.
     *
     * Decimal string format: exactly 2 decimal places when cents are included and up
     * to 13 digits before the decimal point (for example, "123.45").
     */
    appliedAmount: string;

    /**
     * The unique identifier of the credit transaction to apply to this transaction,
     * such as a credit memo, vendor credit, or journal-entry credit.
     */
    creditTransactionId: string;

    /**
     * Indicates whether to override the credit.
     */
    overrideCreditApplication?: boolean;
  }

  /**
   * The invoice's billing address.
   *
   * **NOTE**: Address fields you omit keep their stored values; send a field as an
   * empty string to clear it.
   */
  export interface BillingAddress {
    /**
     * The city, district, suburb, town, or village name of the address.
     *
     * Maximum length: 31 characters.
     */
    city?: string;

    /**
     * The country name of the address.
     *
     * Maximum length: 31 characters.
     */
    country?: string;

    /**
     * The first line of the address (e.g., street, PO Box, or company name).
     *
     * Maximum length: 41 characters.
     */
    line1?: string;

    /**
     * The second line of the address, if needed (e.g., apartment, suite, unit, or
     * building).
     *
     * Maximum length: 41 characters.
     */
    line2?: string;

    /**
     * The third line of the address, if needed.
     *
     * Maximum length: 41 characters.
     */
    line3?: string;

    /**
     * The fourth line of the address, if needed.
     *
     * Maximum length: 41 characters.
     */
    line4?: string;

    /**
     * The fifth line of the address, if needed.
     *
     * Maximum length: 41 characters.
     */
    line5?: string;

    /**
     * A note written at the bottom of the address in the form in which it appears,
     * such as the invoice form.
     *
     * Maximum length: 41 characters.
     */
    note?: string;

    /**
     * The postal code or ZIP code of the address.
     *
     * Maximum length: 13 characters.
     */
    postalCode?: string;

    /**
     * The state, county, province, or region name of the address.
     *
     * Maximum length: 21 characters.
     */
    state?: string;
  }

  export interface LineGroup {
    /**
     * The QuickBooks-assigned unique identifier of an existing invoice line group you
     * wish to retain or update.
     *
     * **IMPORTANT**: Set this field to `-1` for new invoice line groups you wish to
     * add.
     */
    id: string;

    /**
     * The invoice line group's item group, representing a predefined set of items
     * bundled because they are commonly purchased together or grouped for faster
     * entry.
     */
    itemGroupId?: string;

    /**
     * The invoice line group's line items, each representing a single product or
     * service sold.
     *
     * **IMPORTANT**:
     *
     * 1. Including this array in your update request will **REPLACE** all existing
     *    line items for the invoice line group with this array. To keep any existing
     *    line items, you must include them in this array even if they have not
     *    changed. **Any line items not included will be removed.**
     *
     * 2. To add a new line item, include it here with the `id` field set to `-1`.
     *
     * 3. If you do not wish to modify any line items, omit this field entirely to keep
     *    them unchanged.
     */
    lines?: Array<LineGroup.Line>;

    /**
     * Specifies an alternative unit-of-measure set when updating this invoice line
     * group's `unitOfMeasure` field (e.g., "pound" or "kilogram"). This allows you to
     * select units from a different set than the item's default unit-of-measure set,
     * which remains unchanged on the item itself. The override applies only to this
     * specific line. For example, you can sell an item typically measured in volume
     * units using weight units in a specific transaction by specifying a different
     * unit-of-measure set with this field.
     *
     * **IMPORTANT**: Right after QuickBooks Desktop launches, it can briefly report an
     * alternate `id` for a unit-of-measure set, so match on `fullName` when joining to
     * the unit-of-measure sets list.
     */
    overrideUnitOfMeasureSetId?: string;

    /**
     * The quantity of the item group associated with this invoice line group. This
     * field cannot be cleared.
     *
     * **NOTE**: Do not use this field if the associated item group is a discount item
     * group.
     */
    quantity?: number;

    /**
     * The unit-of-measure used for the `quantity` in this invoice line group. Must be
     * a valid unit within the item's available units of measure.
     *
     * Maximum length: 31 characters.
     */
    unitOfMeasure?: string;
  }

  export namespace LineGroup {
    export interface Line {
      /**
       * The QuickBooks-assigned unique identifier of an existing invoice line you wish
       * to retain or update.
       *
       * **IMPORTANT**: Set this field to `-1` for new invoice lines you wish to add.
       */
      id: string;

      /**
       * The monetary amount of this invoice line, represented as a decimal string. If
       * both `quantity` and `rate` are specified but not `amount`, QuickBooks will use
       * them to calculate `amount`. If `amount`, `rate`, and `quantity` are all
       * unspecified, then QuickBooks will calculate `amount` based on a `quantity` of
       * `1` and the suggested `rate`. This field cannot be cleared.
       *
       * Decimal string format: exactly 2 decimal places when cents are included and up
       * to 13 digits before the decimal point (for example, "123.45").
       */
      amount?: string;

      /**
       * The invoice line's class. Classes can be used to categorize objects into
       * meaningful segments, such as department, location, or type of work. In
       * QuickBooks, class tracking is off by default. If a class is specified for the
       * entire parent transaction, it is automatically applied to all invoice lines
       * unless overridden here, at the transaction line level.
       */
      classId?: string;

      /**
       * A description of this invoice line.
       *
       * Maximum length: 4095 characters.
       */
      description?: string;

      /**
       * The site location where inventory for the item associated with this invoice line
       * is stored.
       */
      inventorySiteId?: string;

      /**
       * The specific location (e.g., bin or shelf) within the inventory site where the
       * item associated with this invoice line is stored.
       */
      inventorySiteLocationId?: string;

      /**
       * The item associated with this invoice line. This can refer to any good or
       * service that the business buys or sells, including item types such as a service
       * item, inventory item, or special calculation item like a discount item or
       * sales-tax item.
       */
      itemId?: string;

      /**
       * The lot number of the item associated with this invoice line. Used for tracking
       * groups of inventory items that are purchased or manufactured together.
       *
       * Maximum length: 40 characters.
       */
      lotNumber?: string;

      /**
       * A built-in custom field for additional information specific to this invoice
       * line. Unlike the user-defined fields in the `customFields` array, this is a
       * standard QuickBooks field that exists for all invoice lines for convenience.
       * Developers often use this field for tracking information that doesn't fit into
       * other standard QuickBooks fields. Hidden by default in the QuickBooks UI.
       *
       * Maximum length: 29 characters.
       */
      otherCustomField1?: string;

      /**
       * A second built-in custom field for additional information specific to this
       * invoice line. Unlike the user-defined fields in the `customFields` array, this
       * is a standard QuickBooks field that exists for all invoice lines for
       * convenience. Like `otherCustomField1`, developers often use this field for
       * tracking information that doesn't fit into other standard QuickBooks fields.
       * Hidden by default in the QuickBooks UI.
       *
       * Maximum length: 29 characters.
       */
      otherCustomField2?: string;

      /**
       * The account to use for this invoice line, overriding the default account
       * associated with the item.
       */
      overrideItemAccountId?: string;

      /**
       * Specifies an alternative unit-of-measure set when updating this invoice line's
       * `unitOfMeasure` field (e.g., "pound" or "kilogram"). This allows you to select
       * units from a different set than the item's default unit-of-measure set, which
       * remains unchanged on the item itself. The override applies only to this specific
       * line. For example, you can sell an item typically measured in volume units using
       * weight units in a specific transaction by specifying a different unit-of-measure
       * set with this field.
       *
       * **IMPORTANT**: Right after QuickBooks Desktop launches, it can briefly report an
       * alternate `id` for a unit-of-measure set, so match on `fullName` when joining to
       * the unit-of-measure sets list.
       */
      overrideUnitOfMeasureSetId?: string;

      /**
       * The price level applied to this invoice line. This overrides any price level set
       * on the corresponding customer. The resulting invoice line will not show this
       * price level, only the final `rate` calculated from it.
       */
      priceLevelId?: string;

      /**
       * Specifies how to resolve price rule conflicts when adding or modifying this
       * invoice line.
       */
      priceRuleConflictStrategy?: 'base_price' | 'zero';

      /**
       * The quantity of the item associated with this invoice line. This field cannot be
       * cleared.
       *
       * **NOTE**: Do not use this field if the associated item is a discount item.
       */
      quantity?: number;

      /**
       * The price per unit for this invoice line. If both `rate` and `amount` are
       * specified, `rate` will be ignored. If both `quantity` and `amount` are specified
       * but not `rate`, QuickBooks will use them to calculate `rate`. Represented as a
       * decimal string. This field cannot be cleared.
       *
       * Decimal string format: up to 5 decimal places and up to 10 digits before the
       * decimal point (for example, "123.45").
       */
      rate?: string;

      /**
       * The price of this invoice line expressed as a percentage. Typically used for
       * discount or markup items.
       */
      ratePercent?: string;

      /**
       * The sales-tax code for this invoice line, determining whether it is taxable or
       * non-taxable. If set, this overrides any sales-tax codes defined on the parent
       * transaction or the associated item.
       *
       * Default codes include "Non" (non-taxable) and "Tax" (taxable), but custom codes
       * can also be created in QuickBooks Desktop. If QuickBooks Desktop is not set up
       * to charge sales tax (via the "Do You Charge Sales Tax?" preference), it assigns
       * the default non-taxable sales-tax code configured in the company file to all
       * sales.
       */
      salesTaxCodeId?: string;

      /**
       * The serial number of the item associated with this invoice line. This is used
       * for tracking individual units of serialized inventory items.
       *
       * Maximum length: 4095 characters.
       */
      serialNumber?: string;

      /**
       * The date on which the service for this invoice line was or will be performed, in
       * ISO 8601 format (YYYY-MM-DD). This is particularly relevant for service items.
       */
      serviceDate?: string;

      /**
       * The unit-of-measure used for the `quantity` in this invoice line. Must be a
       * valid unit within the item's available units of measure.
       *
       * Maximum length: 31 characters.
       */
      unitOfMeasure?: string;
    }
  }

  export interface Line {
    /**
     * The QuickBooks-assigned unique identifier of an existing invoice line you wish
     * to retain or update.
     *
     * **IMPORTANT**: Set this field to `-1` for new invoice lines you wish to add.
     */
    id: string;

    /**
     * The monetary amount of this invoice line, represented as a decimal string. If
     * both `quantity` and `rate` are specified but not `amount`, QuickBooks will use
     * them to calculate `amount`. If `amount`, `rate`, and `quantity` are all
     * unspecified, then QuickBooks will calculate `amount` based on a `quantity` of
     * `1` and the suggested `rate`. This field cannot be cleared.
     *
     * Decimal string format: exactly 2 decimal places when cents are included and up
     * to 13 digits before the decimal point (for example, "123.45").
     */
    amount?: string;

    /**
     * The invoice line's class. Classes can be used to categorize objects into
     * meaningful segments, such as department, location, or type of work. In
     * QuickBooks, class tracking is off by default. If a class is specified for the
     * entire parent transaction, it is automatically applied to all invoice lines
     * unless overridden here, at the transaction line level.
     */
    classId?: string;

    /**
     * A description of this invoice line.
     *
     * Maximum length: 4095 characters.
     */
    description?: string;

    /**
     * The site location where inventory for the item associated with this invoice line
     * is stored.
     */
    inventorySiteId?: string;

    /**
     * The specific location (e.g., bin or shelf) within the inventory site where the
     * item associated with this invoice line is stored.
     */
    inventorySiteLocationId?: string;

    /**
     * The item associated with this invoice line. This can refer to any good or
     * service that the business buys or sells, including item types such as a service
     * item, inventory item, or special calculation item like a discount item or
     * sales-tax item.
     */
    itemId?: string;

    /**
     * The lot number of the item associated with this invoice line. Used for tracking
     * groups of inventory items that are purchased or manufactured together.
     *
     * Maximum length: 40 characters.
     */
    lotNumber?: string;

    /**
     * A built-in custom field for additional information specific to this invoice
     * line. Unlike the user-defined fields in the `customFields` array, this is a
     * standard QuickBooks field that exists for all invoice lines for convenience.
     * Developers often use this field for tracking information that doesn't fit into
     * other standard QuickBooks fields. Hidden by default in the QuickBooks UI.
     *
     * Maximum length: 29 characters.
     */
    otherCustomField1?: string;

    /**
     * A second built-in custom field for additional information specific to this
     * invoice line. Unlike the user-defined fields in the `customFields` array, this
     * is a standard QuickBooks field that exists for all invoice lines for
     * convenience. Like `otherCustomField1`, developers often use this field for
     * tracking information that doesn't fit into other standard QuickBooks fields.
     * Hidden by default in the QuickBooks UI.
     *
     * Maximum length: 29 characters.
     */
    otherCustomField2?: string;

    /**
     * The account to use for this invoice line, overriding the default account
     * associated with the item.
     */
    overrideItemAccountId?: string;

    /**
     * Specifies an alternative unit-of-measure set when updating this invoice line's
     * `unitOfMeasure` field (e.g., "pound" or "kilogram"). This allows you to select
     * units from a different set than the item's default unit-of-measure set, which
     * remains unchanged on the item itself. The override applies only to this specific
     * line. For example, you can sell an item typically measured in volume units using
     * weight units in a specific transaction by specifying a different unit-of-measure
     * set with this field.
     *
     * **IMPORTANT**: Right after QuickBooks Desktop launches, it can briefly report an
     * alternate `id` for a unit-of-measure set, so match on `fullName` when joining to
     * the unit-of-measure sets list.
     */
    overrideUnitOfMeasureSetId?: string;

    /**
     * The price level applied to this invoice line. This overrides any price level set
     * on the corresponding customer. The resulting invoice line will not show this
     * price level, only the final `rate` calculated from it.
     */
    priceLevelId?: string;

    /**
     * Specifies how to resolve price rule conflicts when adding or modifying this
     * invoice line.
     */
    priceRuleConflictStrategy?: 'base_price' | 'zero';

    /**
     * The quantity of the item associated with this invoice line. This field cannot be
     * cleared.
     *
     * **NOTE**: Do not use this field if the associated item is a discount item.
     */
    quantity?: number;

    /**
     * The price per unit for this invoice line. If both `rate` and `amount` are
     * specified, `rate` will be ignored. If both `quantity` and `amount` are specified
     * but not `rate`, QuickBooks will use them to calculate `rate`. Represented as a
     * decimal string. This field cannot be cleared.
     *
     * Decimal string format: up to 5 decimal places and up to 10 digits before the
     * decimal point (for example, "123.45").
     */
    rate?: string;

    /**
     * The price of this invoice line expressed as a percentage. Typically used for
     * discount or markup items.
     */
    ratePercent?: string;

    /**
     * The sales-tax code for this invoice line, determining whether it is taxable or
     * non-taxable. If set, this overrides any sales-tax codes defined on the parent
     * transaction or the associated item.
     *
     * Default codes include "Non" (non-taxable) and "Tax" (taxable), but custom codes
     * can also be created in QuickBooks Desktop. If QuickBooks Desktop is not set up
     * to charge sales tax (via the "Do You Charge Sales Tax?" preference), it assigns
     * the default non-taxable sales-tax code configured in the company file to all
     * sales.
     */
    salesTaxCodeId?: string;

    /**
     * The serial number of the item associated with this invoice line. This is used
     * for tracking individual units of serialized inventory items.
     *
     * Maximum length: 4095 characters.
     */
    serialNumber?: string;

    /**
     * The date on which the service for this invoice line was or will be performed, in
     * ISO 8601 format (YYYY-MM-DD). This is particularly relevant for service items.
     */
    serviceDate?: string;

    /**
     * The unit-of-measure used for the `quantity` in this invoice line. Must be a
     * valid unit within the item's available units of measure.
     *
     * Maximum length: 31 characters.
     */
    unitOfMeasure?: string;
  }

  /**
   * The invoice's shipping address.
   *
   * **NOTE**: Address fields you omit keep their stored values; send a field as an
   * empty string to clear it.
   */
  export interface ShippingAddress {
    /**
     * The city, district, suburb, town, or village name of the address.
     *
     * Maximum length: 31 characters.
     */
    city?: string;

    /**
     * The country name of the address.
     *
     * Maximum length: 31 characters.
     */
    country?: string;

    /**
     * The first line of the address (e.g., street, PO Box, or company name).
     *
     * Maximum length: 41 characters.
     */
    line1?: string;

    /**
     * The second line of the address, if needed (e.g., apartment, suite, unit, or
     * building).
     *
     * Maximum length: 41 characters.
     */
    line2?: string;

    /**
     * The third line of the address, if needed.
     *
     * Maximum length: 41 characters.
     */
    line3?: string;

    /**
     * The fourth line of the address, if needed.
     *
     * Maximum length: 41 characters.
     */
    line4?: string;

    /**
     * The fifth line of the address, if needed.
     *
     * Maximum length: 41 characters.
     */
    line5?: string;

    /**
     * A note written at the bottom of the address in the form in which it appears,
     * such as the invoice form.
     *
     * Maximum length: 41 characters.
     */
    note?: string;

    /**
     * The postal code or ZIP code of the address.
     *
     * Maximum length: 13 characters.
     */
    postalCode?: string;

    /**
     * The state, county, province, or region name of the address.
     *
     * Maximum length: 21 characters.
     */
    state?: string;
  }
}

export interface InvoiceListParams extends CursorPageParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: Filter for invoices associated with these accounts.
   */
  accountIds?: Array<string>;

  /**
   * Query param: Filter for invoices in these currencies.
   */
  currencyIds?: Array<string>;

  /**
   * Query param: Filter for invoices created for these customers.
   */
  customerIds?: Array<string>;

  /**
   * Query param: The owners whose custom fields to return on invoices. Defaults to
   * `["0"]`, the public custom fields people create and see in QuickBooks. For an
   * application's private custom fields, list its owner ID, a GUID in braces. Only
   * listed owners are returned, so keep `"0"` for the public ones. QuickBooks
   * rejects the whole request if a listed private owner has no custom fields for
   * invoices.
   */
  customFieldOwnerIds?: Array<string>;

  /**
   * Query param: Filter for specific invoices by their QuickBooks-assigned unique
   * identifier(s).
   *
   * **IMPORTANT**: If you include this parameter, QuickBooks will ignore all other
   * query parameters for this request.
   *
   * **NOTE**: If any of the values you specify in this parameter are not found, the
   * request will return an error.
   */
  ids?: Array<string>;

  /**
   * Query param: Whether to include line items in the response. Defaults to `true`.
   */
  includeLineItems?: boolean;

  /**
   * Query param: Whether to include linked transactions in the response. Defaults to
   * `false`. For example, a payment linked to the corresponding invoice.
   */
  includeLinkedTransactions?: boolean;

  /**
   * Query param: Filter for invoices that are paid, not paid, or both.
   */
  paymentStatus?: 'all' | 'paid' | 'not_paid';

  /**
   * Query param: Filter for invoices whose `refNumber` contains this substring.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberStartsWith`
   * or `refNumberEndsWith`.
   */
  refNumberContains?: string;

  /**
   * Query param: Filter for invoices whose `refNumber` ends with this substring.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberContains` or
   * `refNumberStartsWith`.
   */
  refNumberEndsWith?: string;

  /**
   * Query param: Filter for invoices whose `refNumber` is greater than or equal to
   * this value. If omitted, the range will begin with the first number of the list.
   * Uses a numerical comparison for values that contain only digits; otherwise, uses
   * a lexicographical comparison.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberContains`,
   * `refNumberStartsWith`, or `refNumberEndsWith`.
   */
  refNumberFrom?: string;

  /**
   * Query param: Filter for specific invoices by their ref-number(s),
   * case-sensitive. In QuickBooks, ref-numbers are not required to be unique and can
   * be arbitrarily changed by the QuickBooks user.
   *
   * **IMPORTANT**: If you include this parameter, QuickBooks will ignore all other
   * query parameters for this request.
   *
   * **NOTE**: If any of the values you specify in this parameter are not found, the
   * request will return an error.
   */
  refNumbers?: Array<string>;

  /**
   * Query param: Filter for invoices whose `refNumber` starts with this substring.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberContains` or
   * `refNumberEndsWith`.
   */
  refNumberStartsWith?: string;

  /**
   * Query param: Filter for invoices whose `refNumber` is less than or equal to this
   * value. If omitted, the range will end with the last number of the list. Uses a
   * numerical comparison for values that contain only digits; otherwise, uses a
   * lexicographical comparison.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberContains`,
   * `refNumberStartsWith`, or `refNumberEndsWith`.
   */
  refNumberTo?: string;

  /**
   * Query param: Filter for invoices whose `date` field is on or after this date, in
   * ISO 8601 format (YYYY-MM-DD).
   *
   * **NOTE**: QuickBooks Desktop interprets this date as the **start of the
   * specified day** in the local timezone of the end-user's computer (e.g.,
   * `2025-01-01` → `2025-01-01T00:00:00`).
   *
   * **NOTE**: If you use this parameter, you cannot also use `updatedAfter` or
   * `updatedBefore`.
   */
  transactionDateFrom?: string;

  /**
   * Query param: Filter for invoices whose `date` field is on or before this date,
   * in ISO 8601 format (YYYY-MM-DD).
   *
   * **NOTE**: QuickBooks Desktop interprets this date as the **end of the specified
   * day** in the local timezone of the end-user's computer (e.g., `2025-01-01` →
   * `2025-01-01T23:59:59`).
   *
   * **NOTE**: If you use this parameter, you cannot also use `updatedAfter` or
   * `updatedBefore`.
   */
  transactionDateTo?: string;

  /**
   * Query param: Filter for invoices updated on or after this date/time. Accepts the
   * following ISO 8601 formats:
   *
   * - **date-only** (YYYY-MM-DD) - QuickBooks Desktop interprets the date as the
   *   **start of the specified day** in the local timezone of the end-user's
   *   computer (e.g., `2025-01-01` → `2025-01-01T00:00:00`).
   * - **datetime without timezone** (YYYY-MM-DDTHH:mm:ss) - QuickBooks Desktop
   *   interprets the timestamp in the local timezone of the end-user's computer.
   * - **datetime with timezone** (YYYY-MM-DDTHH:mm:ss±HH:mm) - QuickBooks Desktop
   *   interprets the timestamp using the specified timezone.
   */
  updatedAfter?: string;

  /**
   * Query param: Filter for invoices updated on or before this date/time. Accepts
   * the following ISO 8601 formats:
   *
   * - **date-only** (YYYY-MM-DD) - QuickBooks Desktop interprets the date as the
   *   **end of the specified day** in the local timezone of the end-user's computer
   *   (e.g., `2025-01-01` → `2025-01-01T23:59:59`).
   * - **datetime without timezone** (YYYY-MM-DDTHH:mm:ss) - QuickBooks Desktop
   *   interprets the timestamp in the local timezone of the end-user's computer.
   * - **datetime with timezone** (YYYY-MM-DDTHH:mm:ss±HH:mm) - QuickBooks Desktop
   *   interprets the timestamp using the specified timezone.
   */
  updatedBefore?: string;
}

export interface InvoiceDeleteParams {
  /**
   * The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;
}

export interface InvoiceCountParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: Filter for invoices associated with these accounts.
   */
  accountIds?: Array<string>;

  /**
   * Query param: Filter for invoices in these currencies.
   */
  currencyIds?: Array<string>;

  /**
   * Query param: Filter for invoices created for these customers.
   */
  customerIds?: Array<string>;

  /**
   * Query param: Filter for invoices that are paid, not paid, or both.
   */
  paymentStatus?: 'all' | 'paid' | 'not_paid';

  /**
   * Query param: Filter for invoices whose `refNumber` contains this substring.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberStartsWith`
   * or `refNumberEndsWith`.
   */
  refNumberContains?: string;

  /**
   * Query param: Filter for invoices whose `refNumber` ends with this substring.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberContains` or
   * `refNumberStartsWith`.
   */
  refNumberEndsWith?: string;

  /**
   * Query param: Filter for invoices whose `refNumber` is greater than or equal to
   * this value. If omitted, the range will begin with the first number of the list.
   * Uses a numerical comparison for values that contain only digits; otherwise, uses
   * a lexicographical comparison.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberContains`,
   * `refNumberStartsWith`, or `refNumberEndsWith`.
   */
  refNumberFrom?: string;

  /**
   * Query param: Filter for invoices whose `refNumber` starts with this substring.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberContains` or
   * `refNumberEndsWith`.
   */
  refNumberStartsWith?: string;

  /**
   * Query param: Filter for invoices whose `refNumber` is less than or equal to this
   * value. If omitted, the range will end with the last number of the list. Uses a
   * numerical comparison for values that contain only digits; otherwise, uses a
   * lexicographical comparison.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberContains`,
   * `refNumberStartsWith`, or `refNumberEndsWith`.
   */
  refNumberTo?: string;

  /**
   * Query param: Filter for invoices whose `date` field is on or after this date, in
   * ISO 8601 format (YYYY-MM-DD).
   *
   * **NOTE**: QuickBooks Desktop interprets this date as the **start of the
   * specified day** in the local timezone of the end-user's computer (e.g.,
   * `2025-01-01` → `2025-01-01T00:00:00`).
   *
   * **NOTE**: If you use this parameter, you cannot also use `updatedAfter` or
   * `updatedBefore`.
   */
  transactionDateFrom?: string;

  /**
   * Query param: Filter for invoices whose `date` field is on or before this date,
   * in ISO 8601 format (YYYY-MM-DD).
   *
   * **NOTE**: QuickBooks Desktop interprets this date as the **end of the specified
   * day** in the local timezone of the end-user's computer (e.g., `2025-01-01` →
   * `2025-01-01T23:59:59`).
   *
   * **NOTE**: If you use this parameter, you cannot also use `updatedAfter` or
   * `updatedBefore`.
   */
  transactionDateTo?: string;

  /**
   * Query param: Filter for invoices updated on or after this date/time. Accepts the
   * following ISO 8601 formats:
   *
   * - **date-only** (YYYY-MM-DD) - QuickBooks Desktop interprets the date as the
   *   **start of the specified day** in the local timezone of the end-user's
   *   computer (e.g., `2025-01-01` → `2025-01-01T00:00:00`).
   * - **datetime without timezone** (YYYY-MM-DDTHH:mm:ss) - QuickBooks Desktop
   *   interprets the timestamp in the local timezone of the end-user's computer.
   * - **datetime with timezone** (YYYY-MM-DDTHH:mm:ss±HH:mm) - QuickBooks Desktop
   *   interprets the timestamp using the specified timezone.
   */
  updatedAfter?: string;

  /**
   * Query param: Filter for invoices updated on or before this date/time. Accepts
   * the following ISO 8601 formats:
   *
   * - **date-only** (YYYY-MM-DD) - QuickBooks Desktop interprets the date as the
   *   **end of the specified day** in the local timezone of the end-user's computer
   *   (e.g., `2025-01-01` → `2025-01-01T23:59:59`).
   * - **datetime without timezone** (YYYY-MM-DDTHH:mm:ss) - QuickBooks Desktop
   *   interprets the timestamp in the local timezone of the end-user's computer.
   * - **datetime with timezone** (YYYY-MM-DDTHH:mm:ss±HH:mm) - QuickBooks Desktop
   *   interprets the timestamp using the specified timezone.
   */
  updatedBefore?: string;
}

export interface InvoiceSetCustomFieldsParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Body param: The custom field values to set or clear on the invoice itself, not
   * on its lines. Custom fields you leave out keep their values.
   *
   * **IMPORTANT**: You must specify `customFields`, `lines`, or both when setting
   * custom fields on an invoice.
   */
  customFields?: Array<InvoiceSetCustomFieldsParams.CustomField>;

  /**
   * Body param: The lines of the invoice whose custom field values to set or clear.
   * Lines you leave out are not changed.
   *
   * **IMPORTANT**: You must specify `customFields`, `lines`, or both when setting
   * custom fields on an invoice.
   */
  lines?: Array<InvoiceSetCustomFieldsParams.Line>;
}

export namespace InvoiceSetCustomFieldsParams {
  export interface CustomField {
    /**
     * The name of the custom field, as its definition and a record's `customFields`
     * show it. The custom field must already be defined for this type of record; to
     * list or create definitions, use the custom-field-definitions endpoint.
     * QuickBooks matches the name without regard to letter case.
     */
    name: string;

    /**
     * The value to set, which replaces the custom field's current value if it has one.
     * Send an empty string (`""`) to clear the custom field. A public custom field's
     * value can have at most 30 characters.
     */
    value: string;

    /**
     * The owner of the custom field. Defaults to `"0"`, the owner of public custom
     * fields, which QuickBooks users define and see. Any other owner is an
     * application's GUID in braces, such as
     * `"{6B063959-81B0-4622-85D6-F548C8CCB517}"`, whose private custom fields appear
     * only in requests that name it.
     */
    ownerId?: string;
  }

  export interface Line {
    /**
     * The QuickBooks-assigned unique identifier of the invoice line, line group, or
     * line inside a line group.
     */
    id: string;

    /**
     * The custom field values to set or clear on this line. Custom fields you leave
     * out keep their values.
     */
    customFields: Array<Line.CustomField>;
  }

  export namespace Line {
    export interface CustomField {
      /**
       * The name of the custom field, as its definition and a record's `customFields`
       * show it. The custom field must already be defined for this type of record; to
       * list or create definitions, use the custom-field-definitions endpoint.
       * QuickBooks matches the name without regard to letter case.
       */
      name: string;

      /**
       * The value to set, which replaces the custom field's current value if it has one.
       * Send an empty string (`""`) to clear the custom field. A public custom field's
       * value can have at most 30 characters.
       */
      value: string;

      /**
       * The owner of the custom field. Defaults to `"0"`, the owner of public custom
       * fields, which QuickBooks users define and see. Any other owner is an
       * application's GUID in braces, such as
       * `"{6B063959-81B0-4622-85D6-F548C8CCB517}"`, whose private custom fields appear
       * only in requests that name it.
       */
      ownerId?: string;
    }
  }
}

export interface InvoiceVoidParams {
  /**
   * The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;
}

export declare namespace Invoices {
  export {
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
}
