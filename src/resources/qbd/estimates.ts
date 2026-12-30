// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as QbdAPI from './qbd';
import { APIPromise } from '../../core/api-promise';
import { CursorPage, type CursorPageParams, PagePromise } from '../../core/pagination';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Estimates extends APIResource {
  /**
   * Creates a new estimate.
   *
   * @example
   * ```ts
   * const estimate = await conductor.qbd.estimates.create({
   *   customerId: '80000001-1234567890',
   *   transactionDate: '2024-10-01',
   *   conductorEndUserId: 'end_usr_1234567abcdefg',
   * });
   * ```
   */
  create(params: EstimateCreateParams, options?: RequestOptions): APIPromise<Estimate> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post('/quickbooks-desktop/estimates', {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Retrieves an estimate by ID.
   *
   * **IMPORTANT**: If you need to fetch multiple specific estimates by ID, use the
   * list endpoint instead with the `ids` parameter. It accepts an array of IDs so
   * you can batch the request into a single call, which is significantly faster.
   *
   * **NOTE**: The response automatically includes any linked transactions.
   *
   * @example
   * ```ts
   * const estimate = await conductor.qbd.estimates.retrieve(
   *   '123ABC-1234567890',
   *   { conductorEndUserId: 'end_usr_1234567abcdefg' },
   * );
   * ```
   */
  retrieve(id: string, params: EstimateRetrieveParams, options?: RequestOptions): APIPromise<Estimate> {
    const { conductorEndUserId, ...query } = params;
    return this._client.get(path`/quickbooks-desktop/estimates/${id}`, {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Updates an existing estimate.
   *
   * **IMPORTANT**:
   *
   * 1. The estimate's line items (`lines`) and line item groups (`lineGroups`) share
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
   * const estimate = await conductor.qbd.estimates.update(
   *   '123ABC-1234567890',
   *   {
   *     revisionNumber: '1721172183',
   *     conductorEndUserId: 'end_usr_1234567abcdefg',
   *   },
   * );
   * ```
   */
  update(id: string, params: EstimateUpdateParams, options?: RequestOptions): APIPromise<Estimate> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post(path`/quickbooks-desktop/estimates/${id}`, {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Returns a list of estimates. Use the `cursor` parameter to paginate through the
   * results.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const estimate of conductor.qbd.estimates.list({
   *   conductorEndUserId: 'end_usr_1234567abcdefg',
   * })) {
   *   // ...
   * }
   * ```
   */
  list(params: EstimateListParams, options?: RequestOptions): PagePromise<EstimatesCursorPage, Estimate> {
    const { conductorEndUserId, ...query } = params;
    return this._client.getAPIList('/quickbooks-desktop/estimates', CursorPage<Estimate>, {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Permanently deletes an estimate. The deletion will fail if the estimate is
   * currently in use or has any linked transactions that are in use.
   *
   * @example
   * ```ts
   * const estimate = await conductor.qbd.estimates.delete(
   *   '123ABC-1234567890',
   *   { conductorEndUserId: 'end_usr_1234567abcdefg' },
   * );
   * ```
   */
  delete(
    id: string,
    params: EstimateDeleteParams,
    options?: RequestOptions,
  ): APIPromise<EstimateDeleteResponse> {
    const { conductorEndUserId } = params;
    return this._client.delete(path`/quickbooks-desktop/estimates/${id}`, {
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Returns the total number of estimates that match your filters, without fetching
   * the records themselves. It accepts only the list operation's filter parameters.
   * Only paginated lists return `remainingCount`, the number of records left after
   * the current page.
   *
   * @example
   * ```ts
   * const count = await conductor.qbd.estimates.count({
   *   conductorEndUserId: 'end_usr_1234567abcdefg',
   * });
   * ```
   */
  count(params: EstimateCountParams, options?: RequestOptions): APIPromise<QbdAPI.Count> {
    const { conductorEndUserId, ...query } = params;
    return this._client.get('/quickbooks-desktop/estimates/count', {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Sets or clears custom field values on an estimate and its lines. Custom fields
   * defined for items go on the lines, and those defined for customers, vendors, and
   * employees go on the estimate itself. Each value you send replaces the existing
   * value of its custom field. To clear a custom field's existing value, send an
   * empty string. Custom fields you omit from your request keep their existing
   * values.
   *
   * If the request fails, QuickBooks may still have saved some of the values you
   * sent, because it saves each value separately. The error names the custom fields
   * QuickBooks did not save. You can safely send the same request again.
   *
   * **NOTE**: This request has no `revisionNumber` parameter, but it still updates
   * the estimate's `revisionNumber`. Use the `revisionNumber` returned in the
   * response for your next update.
   *
   * @example
   * ```ts
   * const estimate =
   *   await conductor.qbd.estimates.setCustomFields(
   *     '123ABC-1234567890',
   *     { conductorEndUserId: 'end_usr_1234567abcdefg' },
   *   );
   * ```
   */
  setCustomFields(
    id: string,
    params: EstimateSetCustomFieldsParams,
    options?: RequestOptions,
  ): APIPromise<Estimate> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post(path`/quickbooks-desktop/estimates/${id}/set-custom-fields`, {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }
}

export type EstimatesCursorPage = CursorPage<Estimate>;

export interface Estimate {
  /**
   * The unique identifier assigned by QuickBooks to this estimate. This ID is unique
   * across all transaction types.
   */
  id: string;

  /**
   * The estimate's billing address.
   */
  billingAddress: Estimate.BillingAddress | null;

  /**
   * The estimate's class. Classes can be used to categorize objects into meaningful
   * segments, such as department, location, or type of work. In QuickBooks, class
   * tracking is off by default. A class defined here is automatically used in this
   * estimate's line items unless overridden at the line item level.
   */
  class: Estimate.Class | null;

  /**
   * The date and time when this estimate was created, in ISO 8601 format
   * (YYYY-MM-DDThh:mm:ss±hh:mm), which QuickBooks Desktop interprets in the local
   * timezone of the end-user's computer.
   */
  createdAt: string;

  /**
   * The estimate's currency. For built-in currencies, the name and code are standard
   * ISO 4217 international values. For user-defined currencies, all values are
   * editable.
   */
  currency: Estimate.Currency | null;

  /**
   * The customer or customer-job associated with this estimate.
   */
  customer: Estimate.Customer;

  /**
   * The message to display to the customer on the estimate.
   */
  customerMessage: Estimate.CustomerMessage | null;

  /**
   * The custom fields that have a value on this estimate, for the owners named in
   * the request's `customFieldOwnerIds` (by default, the public custom fields).
   *
   * **NOTE**: To set or clear custom field values, use the set-custom-fields
   * endpoint. An update cannot change them, and its response returns this as an
   * empty array even when values exist; retrieve the record to see them.
   */
  customFields: Array<Estimate.CustomField>;

  /**
   * The predefined template in QuickBooks that determines the layout and formatting
   * for this estimate when printed or displayed.
   */
  documentTemplate: Estimate.DocumentTemplate | null;

  /**
   * The date by which this estimate must be paid, in ISO 8601 format (YYYY-MM-DD).
   */
  dueDate: string | null;

  /**
   * The market exchange rate between this estimate's currency and the home currency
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
   * Indicates whether this estimate is active. Inactive objects are typically hidden
   * from views and reports in QuickBooks. Defaults to `true`.
   */
  isActive: boolean;

  /**
   * Indicates whether this estimate is included in the queue of documents for
   * QuickBooks to email to the customer.
   */
  isQueuedForEmail: boolean | null;

  /**
   * The estimate's line item groups, each representing a predefined set of related
   * items.
   */
  lineGroups: Array<Estimate.LineGroup>;

  /**
   * This array shows the order in which QuickBooks Desktop stores the estimate's
   * line items and groups. `lineOrder` lists one value for each row, from top to
   * bottom. `line` means the next row in `lines`. `line_group` means the next row in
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
   * The estimate's line items, each representing a single product or service quoted.
   */
  lines: Array<Estimate.Line>;

  /**
   * The estimate's linked transactions, such as payments applied, credits used, or
   * associated purchase orders.
   *
   * **IMPORTANT**: You must specify the parameter `includeLinkedTransactions` when
   * fetching a list of estimates to receive this field because it is not returned by
   * default.
   */
  linkedTransactions: Array<Estimate.LinkedTransaction>;

  /**
   * A memo or note for this estimate that appears in reports, but not on the
   * estimate. Use `customerMessage` to add a note to this estimate.
   */
  memo: string | null;

  /**
   * The type of object. This value is always `"qbd_estimate"`.
   */
  objectType: 'qbd_estimate';

  /**
   * A built-in custom field for additional information specific to this estimate.
   * Unlike the user-defined fields in the `customFields` array, this is a standard
   * QuickBooks field that exists for all estimates for convenience. Developers often
   * use this field for tracking information that doesn't fit into other standard
   * QuickBooks fields. Unlike `otherCustomField1` and `otherCustomField2`, which are
   * line item fields, this exists at the transaction level. Hidden by default in the
   * QuickBooks UI.
   */
  otherCustomField: string | null;

  /**
   * The customer's Purchase Order (PO) number associated with this estimate. This
   * field is often used to cross-reference the estimate with the customer's
   * purchasing system.
   */
  purchaseOrderNumber: string | null;

  /**
   * The case-sensitive user-defined reference number for this estimate, which can be
   * used to identify the transaction in QuickBooks. This value is not required to be
   * unique and can be arbitrarily changed by the QuickBooks user.
   */
  refNumber: string | null;

  /**
   * The current QuickBooks-assigned revision number of this estimate object, which
   * changes each time the object is modified. When updating this object, you must
   * provide the most recent `revisionNumber` to ensure you're working with the
   * latest data; otherwise, the update will return an error.
   */
  revisionNumber: string;

  /**
   * The estimate's sales representative. Sales representatives can be employees,
   * vendors, or other names in QuickBooks.
   */
  salesRepresentative: Estimate.SalesRepresentative | null;

  /**
   * The sales-tax code for this estimate, determining whether it is taxable or
   * non-taxable. This can be overridden at the transaction-line level.
   *
   * Default codes include "Non" (non-taxable) and "Tax" (taxable), but custom codes
   * can also be created in QuickBooks Desktop. If QuickBooks Desktop is not set up
   * to charge sales tax (via the "Do You Charge Sales Tax?" preference), it assigns
   * the default non-taxable sales-tax code configured in the company file to all
   * sales.
   */
  salesTaxCode: Estimate.SalesTaxCode | null;

  /**
   * The sales-tax item used to calculate the actual tax amount for this estimate's
   * transactions by applying a specific tax rate collected for a single tax agency.
   * Unlike `salesTaxCode`, which only indicates general taxability, this field
   * drives the actual tax calculation and reporting.
   */
  salesTaxItem: Estimate.SalesTaxItem | null;

  /**
   * The sales tax percentage applied to this estimate, represented as a decimal
   * string.
   */
  salesTaxPercentage: string | null;

  /**
   * The total amount of sales tax charged for this estimate, represented as a
   * decimal string.
   */
  salesTaxTotal: string | null;

  /**
   * The origin location from where the product associated with this estimate is
   * shipped. This is the point at which ownership and liability for goods transfer
   * from seller to buyer. Internally, QuickBooks uses the term "FOB" for this field,
   * which stands for "freight on board". This field is informational and has no
   * accounting implications.
   */
  shipmentOrigin: string | null;

  /**
   * The estimate's shipping address.
   */
  shippingAddress: Estimate.ShippingAddress | null;

  /**
   * The subtotal of this estimate, which is the sum of all estimate lines before
   * taxes and payments are applied, represented as a decimal string.
   */
  subtotal: string;

  /**
   * The estimate's payment terms, defining when payment is due and any applicable
   * discounts.
   */
  terms: Estimate.Terms | null;

  /**
   * The total monetary amount of this estimate, equivalent to the sum of the amounts
   * in `lines` and `lineGroups`, represented as a decimal string.
   */
  totalAmount: string;

  /**
   * The total monetary amount of this estimate converted to the home currency of the
   * QuickBooks company file. Represented as a decimal string.
   */
  totalAmountInHomeCurrency: string | null;

  /**
   * The date of this estimate, in ISO 8601 format (YYYY-MM-DD).
   */
  transactionDate: string;

  /**
   * The date and time when this estimate was last updated, in ISO 8601 format
   * (YYYY-MM-DDThh:mm:ss±hh:mm), which QuickBooks Desktop interprets in the local
   * timezone of the end-user's computer.
   */
  updatedAt: string;
}

export namespace Estimate {
  /**
   * The estimate's billing address.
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
   * The estimate's class. Classes can be used to categorize objects into meaningful
   * segments, such as department, location, or type of work. In QuickBooks, class
   * tracking is off by default. A class defined here is automatically used in this
   * estimate's line items unless overridden at the line item level.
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
   * The estimate's currency. For built-in currencies, the name and code are standard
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
   * The customer or customer-job associated with this estimate.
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
   * The message to display to the customer on the estimate.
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
   * for this estimate when printed or displayed.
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
     * The unique identifier assigned by QuickBooks to this estimate line group. This
     * ID is unique across all transaction line types.
     */
    id: string;

    /**
     * The custom fields that have a value on this estimate line group, for the owners
     * named in the request's `customFieldOwnerIds` (by default, the public custom
     * fields).
     *
     * **NOTE**: To set or clear custom field values, use the estimate's
     * set-custom-fields endpoint. An update cannot change them, and its response
     * returns this as an empty array even when values exist; retrieve the estimate to
     * see them.
     */
    customFields: Array<LineGroup.CustomField>;

    /**
     * A description of this estimate line group.
     */
    description: string | null;

    /**
     * The estimate line group's item group, representing a predefined set of items
     * bundled because they are commonly purchased together or grouped for faster
     * entry.
     */
    itemGroup: LineGroup.ItemGroup;

    /**
     * The estimate line group's line items, each representing a single product or
     * service quoted.
     */
    lines: Array<LineGroup.Line>;

    /**
     * The type of object. This value is always `"qbd_estimate_line_group"`.
     */
    objectType: 'qbd_estimate_line_group';

    /**
     * Specifies an alternative unit-of-measure set when updating this estimate line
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
     * The quantity of the item group associated with this estimate line group. This
     * field cannot be cleared.
     *
     * **NOTE**: Do not use this field if the associated item group is a discount item
     * group.
     */
    quantity: number | null;

    /**
     * Indicates whether the individual items in this estimate line group and their
     * separate amounts appear on printed forms.
     */
    shouldPrintItemsInGroup: boolean;

    /**
     * The total monetary amount of this estimate line group, equivalent to the sum of
     * the amounts in `lines`, represented as a decimal string.
     */
    totalAmount: string;

    /**
     * The unit-of-measure used for the `quantity` in this estimate line group. Must be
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
     * The estimate line group's item group, representing a predefined set of items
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
       * The unique identifier assigned by QuickBooks to this estimate line. This ID is
       * unique across all transaction line types.
       */
      id: string;

      /**
       * The monetary amount of this estimate line, represented as a decimal string. If
       * both `quantity` and `rate` are specified but not `amount`, QuickBooks will
       * calculate `amount` using the rate and any markup you supply. The calculation is
       * `amount = (quantity * rate) * (1 + markupRate)` when `markupRate` is provided,
       * or `amount = (quantity * rate) * (1 + markupRatePercent/100)` when
       * `markupRatePercent` is provided. If `amount`, `rate`, and `quantity` are all
       * unspecified, QuickBooks will calculate `amount` based on a `quantity` of `1` and
       * the suggested `rate`. This field cannot be cleared.
       */
      amount: string | null;

      /**
       * The estimate line's class. Classes can be used to categorize objects into
       * meaningful segments, such as department, location, or type of work. In
       * QuickBooks, class tracking is off by default. If a class is specified for the
       * entire parent transaction, it is automatically applied to all estimate lines
       * unless overridden here, at the transaction line level.
       */
      class: Line.Class | null;

      /**
       * The custom fields that have a value on this estimate line, for the owners named
       * in the request's `customFieldOwnerIds` (by default, the public custom fields).
       *
       * **NOTE**: To set or clear custom field values, use the estimate's
       * set-custom-fields endpoint. An update cannot change them, and its response
       * returns this as an empty array even when values exist; retrieve the estimate to
       * see them.
       */
      customFields: Array<Line.CustomField>;

      /**
       * A description of this estimate line.
       */
      description: string | null;

      /**
       * The site location where inventory for the item associated with this estimate
       * line is stored.
       */
      inventorySite: Line.InventorySite | null;

      /**
       * The specific location (e.g., bin or shelf) within the inventory site where the
       * item associated with this estimate line is stored.
       */
      inventorySiteLocation: Line.InventorySiteLocation | null;

      /**
       * The item associated with this estimate line. This can refer to any good or
       * service that the business buys or sells, including item types such as a service
       * item, inventory item, or special calculation item like a discount item or
       * sales-tax item.
       */
      item: Line.Item | null;

      /**
       * The markup that will be passed on to the customer for this item on this estimate
       * line, represented as a decimal string.
       * `amount = (quantity * rate) * (1 + markupRate)`
       */
      markupRate: string | null;

      /**
       * The markup, expressed as a percentage, that will be passed on to the customer
       * for this item on this estimate line.
       * `amount = (quantity * rate) * (1 + markupRatePercent/100)`
       */
      markupRatePercent: string | null;

      /**
       * The type of object. This value is always `"qbd_estimate_line"`.
       */
      objectType: 'qbd_estimate_line';

      /**
       * A built-in custom field for additional information specific to this estimate
       * line. Unlike the user-defined fields in the `customFields` array, this is a
       * standard QuickBooks field that exists for all estimate lines for convenience.
       * Developers often use this field for tracking information that doesn't fit into
       * other standard QuickBooks fields. Hidden by default in the QuickBooks UI.
       */
      otherCustomField1: string | null;

      /**
       * A second built-in custom field for additional information specific to this
       * estimate line. Unlike the user-defined fields in the `customFields` array, this
       * is a standard QuickBooks field that exists for all estimate lines for
       * convenience. Like `otherCustomField1`, developers often use this field for
       * tracking information that doesn't fit into other standard QuickBooks fields.
       * Hidden by default in the QuickBooks UI.
       */
      otherCustomField2: string | null;

      /**
       * Specifies an alternative unit-of-measure set when updating this estimate line's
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
       * The quantity of the item associated with this estimate line. This field cannot
       * be cleared.
       *
       * **NOTE**: Do not use this field if the associated item is a discount item.
       */
      quantity: number | null;

      /**
       * The price per unit for this estimate line. If both `rate` and `amount` are
       * specified, `rate` will be ignored. If both `quantity` and `amount` are specified
       * but not `rate`, QuickBooks will use them to calculate `rate`. Represented as a
       * decimal string. This field cannot be cleared.
       */
      rate: string | null;

      /**
       * The price of this estimate line expressed as a percentage. Typically used for
       * discount or markup items.
       */
      ratePercent: string | null;

      /**
       * The sales-tax code for this estimate line, determining whether it is taxable or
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
       * The unit-of-measure used for the `quantity` in this estimate line. Must be a
       * valid unit within the item's available units of measure.
       */
      unitOfMeasure: string | null;
    }

    export namespace Line {
      /**
       * The estimate line's class. Classes can be used to categorize objects into
       * meaningful segments, such as department, location, or type of work. In
       * QuickBooks, class tracking is off by default. If a class is specified for the
       * entire parent transaction, it is automatically applied to all estimate lines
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
       * The site location where inventory for the item associated with this estimate
       * line is stored.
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
       * item associated with this estimate line is stored.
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
       * The item associated with this estimate line. This can refer to any good or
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
       * Specifies an alternative unit-of-measure set when updating this estimate line's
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
       * The sales-tax code for this estimate line, determining whether it is taxable or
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
     * Specifies an alternative unit-of-measure set when updating this estimate line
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
     * The unique identifier assigned by QuickBooks to this estimate line. This ID is
     * unique across all transaction line types.
     */
    id: string;

    /**
     * The monetary amount of this estimate line, represented as a decimal string. If
     * both `quantity` and `rate` are specified but not `amount`, QuickBooks will
     * calculate `amount` using the rate and any markup you supply. The calculation is
     * `amount = (quantity * rate) * (1 + markupRate)` when `markupRate` is provided,
     * or `amount = (quantity * rate) * (1 + markupRatePercent/100)` when
     * `markupRatePercent` is provided. If `amount`, `rate`, and `quantity` are all
     * unspecified, QuickBooks will calculate `amount` based on a `quantity` of `1` and
     * the suggested `rate`. This field cannot be cleared.
     */
    amount: string | null;

    /**
     * The estimate line's class. Classes can be used to categorize objects into
     * meaningful segments, such as department, location, or type of work. In
     * QuickBooks, class tracking is off by default. If a class is specified for the
     * entire parent transaction, it is automatically applied to all estimate lines
     * unless overridden here, at the transaction line level.
     */
    class: Line.Class | null;

    /**
     * The custom fields that have a value on this estimate line, for the owners named
     * in the request's `customFieldOwnerIds` (by default, the public custom fields).
     *
     * **NOTE**: To set or clear custom field values, use the estimate's
     * set-custom-fields endpoint. An update cannot change them, and its response
     * returns this as an empty array even when values exist; retrieve the estimate to
     * see them.
     */
    customFields: Array<Line.CustomField>;

    /**
     * A description of this estimate line.
     */
    description: string | null;

    /**
     * The site location where inventory for the item associated with this estimate
     * line is stored.
     */
    inventorySite: Line.InventorySite | null;

    /**
     * The specific location (e.g., bin or shelf) within the inventory site where the
     * item associated with this estimate line is stored.
     */
    inventorySiteLocation: Line.InventorySiteLocation | null;

    /**
     * The item associated with this estimate line. This can refer to any good or
     * service that the business buys or sells, including item types such as a service
     * item, inventory item, or special calculation item like a discount item or
     * sales-tax item.
     */
    item: Line.Item | null;

    /**
     * The markup that will be passed on to the customer for this item on this estimate
     * line, represented as a decimal string.
     * `amount = (quantity * rate) * (1 + markupRate)`
     */
    markupRate: string | null;

    /**
     * The markup, expressed as a percentage, that will be passed on to the customer
     * for this item on this estimate line.
     * `amount = (quantity * rate) * (1 + markupRatePercent/100)`
     */
    markupRatePercent: string | null;

    /**
     * The type of object. This value is always `"qbd_estimate_line"`.
     */
    objectType: 'qbd_estimate_line';

    /**
     * A built-in custom field for additional information specific to this estimate
     * line. Unlike the user-defined fields in the `customFields` array, this is a
     * standard QuickBooks field that exists for all estimate lines for convenience.
     * Developers often use this field for tracking information that doesn't fit into
     * other standard QuickBooks fields. Hidden by default in the QuickBooks UI.
     */
    otherCustomField1: string | null;

    /**
     * A second built-in custom field for additional information specific to this
     * estimate line. Unlike the user-defined fields in the `customFields` array, this
     * is a standard QuickBooks field that exists for all estimate lines for
     * convenience. Like `otherCustomField1`, developers often use this field for
     * tracking information that doesn't fit into other standard QuickBooks fields.
     * Hidden by default in the QuickBooks UI.
     */
    otherCustomField2: string | null;

    /**
     * Specifies an alternative unit-of-measure set when updating this estimate line's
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
     * The quantity of the item associated with this estimate line. This field cannot
     * be cleared.
     *
     * **NOTE**: Do not use this field if the associated item is a discount item.
     */
    quantity: number | null;

    /**
     * The price per unit for this estimate line. If both `rate` and `amount` are
     * specified, `rate` will be ignored. If both `quantity` and `amount` are specified
     * but not `rate`, QuickBooks will use them to calculate `rate`. Represented as a
     * decimal string. This field cannot be cleared.
     */
    rate: string | null;

    /**
     * The price of this estimate line expressed as a percentage. Typically used for
     * discount or markup items.
     */
    ratePercent: string | null;

    /**
     * The sales-tax code for this estimate line, determining whether it is taxable or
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
     * The unit-of-measure used for the `quantity` in this estimate line. Must be a
     * valid unit within the item's available units of measure.
     */
    unitOfMeasure: string | null;
  }

  export namespace Line {
    /**
     * The estimate line's class. Classes can be used to categorize objects into
     * meaningful segments, such as department, location, or type of work. In
     * QuickBooks, class tracking is off by default. If a class is specified for the
     * entire parent transaction, it is automatically applied to all estimate lines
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
     * The site location where inventory for the item associated with this estimate
     * line is stored.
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
     * item associated with this estimate line is stored.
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
     * The item associated with this estimate line. This can refer to any good or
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
     * Specifies an alternative unit-of-measure set when updating this estimate line's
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
     * The sales-tax code for this estimate line, determining whether it is taxable or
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
   * The estimate's sales representative. Sales representatives can be employees,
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
   * The sales-tax code for this estimate, determining whether it is taxable or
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
   * The sales-tax item used to calculate the actual tax amount for this estimate's
   * transactions by applying a specific tax rate collected for a single tax agency.
   * Unlike `salesTaxCode`, which only indicates general taxability, this field
   * drives the actual tax calculation and reporting.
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
   * The estimate's shipping address.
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
   * The estimate's payment terms, defining when payment is due and any applicable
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

export interface EstimateDeleteResponse {
  /**
   * The QuickBooks-assigned unique identifier of the deleted estimate.
   */
  id: string;

  /**
   * Indicates whether the estimate was deleted.
   */
  deleted: boolean;

  /**
   * The type of object. This value is always `"qbd_estimate"`.
   */
  objectType: 'qbd_estimate';

  /**
   * The case-sensitive user-defined reference number of the deleted estimate.
   */
  refNumber: string | null;
}

export interface EstimateCreateParams {
  /**
   * Body param: The customer or customer-job associated with this estimate.
   */
  customerId: string;

  /**
   * Body param: The date of this estimate, in ISO 8601 format (YYYY-MM-DD).
   */
  transactionDate: string;

  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Body param: The estimate's billing address.
   */
  billingAddress?: EstimateCreateParams.BillingAddress;

  /**
   * Body param: The estimate's class. Classes can be used to categorize objects into
   * meaningful segments, such as department, location, or type of work. In
   * QuickBooks, class tracking is off by default. A class defined here is
   * automatically used in this estimate's line items unless overridden at the line
   * item level.
   */
  classId?: string;

  /**
   * Body param: The message to display to the customer on the estimate.
   */
  customerMessageId?: string;

  /**
   * Body param: The predefined template in QuickBooks that determines the layout and
   * formatting for this estimate when printed or displayed.
   */
  documentTemplateId?: string;

  /**
   * Body param: The date by which this estimate must be paid, in ISO 8601 format
   * (YYYY-MM-DD).
   */
  dueDate?: string;

  /**
   * Body param: The market exchange rate between this estimate's currency and the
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
   * Body param: Indicates whether this estimate is active. Inactive objects are
   * typically hidden from views and reports in QuickBooks. Defaults to `true`.
   */
  isActive?: boolean;

  /**
   * Body param: Indicates whether this estimate is included in the queue of
   * documents for QuickBooks to email to the customer.
   */
  isQueuedForEmail?: boolean;

  /**
   * Body param: The estimate's line item groups, each representing a predefined set
   * of related items.
   *
   * **IMPORTANT**: You must specify `lines`, `lineGroups`, or both when creating an
   * estimate.
   */
  lineGroups?: Array<EstimateCreateParams.LineGroup>;

  /**
   * Body param: Use this array to choose where line items and groups appear on the
   * estimate. `lineOrder` lists one value for each row, from top to bottom. `line`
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
   * Body param: The estimate's line items, each representing a single product or
   * service quoted.
   *
   * **IMPORTANT**: You must specify `lines`, `lineGroups`, or both when creating an
   * estimate.
   */
  lines?: Array<EstimateCreateParams.Line>;

  /**
   * Body param: A memo or note for this estimate that appears in reports, but not on
   * the estimate. Use `customerMessage` to add a note to this estimate.
   *
   * Maximum length: 4095 characters.
   */
  memo?: string;

  /**
   * Body param: A built-in custom field for additional information specific to this
   * estimate. Unlike the user-defined fields in the `customFields` array, this is a
   * standard QuickBooks field that exists for all estimates for convenience.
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
   * estimate. This field is often used to cross-reference the estimate with the
   * customer's purchasing system.
   *
   * Maximum length: 25 characters.
   */
  purchaseOrderNumber?: string;

  /**
   * Body param: The case-sensitive user-defined reference number for this estimate,
   * which can be used to identify the transaction in QuickBooks. This value is not
   * required to be unique and can be arbitrarily changed by the QuickBooks user.
   * When left blank in this create request, this field will be left blank in
   * QuickBooks (i.e., it does _not_ auto-increment).
   *
   * Maximum length: 11 characters.
   */
  refNumber?: string;

  /**
   * Body param: The estimate's sales representative. Sales representatives can be
   * employees, vendors, or other names in QuickBooks.
   */
  salesRepresentativeId?: string;

  /**
   * Body param: The sales-tax code for this estimate, determining whether it is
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
   * estimate's transactions by applying a specific tax rate collected for a single
   * tax agency. Unlike `salesTaxCode`, which only indicates general taxability, this
   * field drives the actual tax calculation and reporting.
   */
  salesTaxItemId?: string;

  /**
   * Body param: The origin location from where the product associated with this
   * estimate is shipped. This is the point at which ownership and liability for
   * goods transfer from seller to buyer. Internally, QuickBooks uses the term "FOB"
   * for this field, which stands for "freight on board". This field is informational
   * and has no accounting implications.
   *
   * Maximum length: 13 characters.
   */
  shipmentOrigin?: string;

  /**
   * Body param: The estimate's shipping address.
   */
  shippingAddress?: EstimateCreateParams.ShippingAddress;

  /**
   * Body param: The estimate's payment terms, defining when payment is due and any
   * applicable discounts.
   */
  termsId?: string;
}

export namespace EstimateCreateParams {
  /**
   * The estimate's billing address.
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
     * The estimate line group's item group, representing a predefined set of items
     * bundled because they are commonly purchased together or grouped for faster
     * entry.
     */
    itemGroupId: string;

    /**
     * The custom field values to set on this estimate line group when it is created.
     * To change them afterward, use the estimate's set-custom-fields endpoint.
     */
    customFields?: Array<LineGroup.CustomField>;

    /**
     * The site location where inventory for the item group associated with this
     * estimate line group is stored.
     */
    inventorySiteId?: string;

    /**
     * The specific location (e.g., bin or shelf) within the inventory site where the
     * item group associated with this estimate line group is stored.
     */
    inventorySiteLocationId?: string;

    /**
     * The quantity of the item group associated with this estimate line group. This
     * field cannot be cleared.
     *
     * **NOTE**: Do not use this field if the associated item group is a discount item
     * group.
     */
    quantity?: number;

    /**
     * The unit-of-measure used for the `quantity` in this estimate line group. Must be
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
     * The monetary amount of this estimate line, represented as a decimal string. If
     * both `quantity` and `rate` are specified but not `amount`, QuickBooks will
     * calculate `amount` using the rate and any markup you supply. The calculation is
     * `amount = (quantity * rate) * (1 + markupRate)` when `markupRate` is provided,
     * or `amount = (quantity * rate) * (1 + markupRatePercent/100)` when
     * `markupRatePercent` is provided. If `amount`, `rate`, and `quantity` are all
     * unspecified, QuickBooks will calculate `amount` based on a `quantity` of `1` and
     * the suggested `rate`. This field cannot be cleared.
     *
     * Decimal string format: exactly 2 decimal places when cents are included and up
     * to 13 digits before the decimal point (for example, "123.45").
     */
    amount?: string;

    /**
     * The estimate line's class. Classes can be used to categorize objects into
     * meaningful segments, such as department, location, or type of work. In
     * QuickBooks, class tracking is off by default. If a class is specified for the
     * entire parent transaction, it is automatically applied to all estimate lines
     * unless overridden here, at the transaction line level.
     */
    classId?: string;

    /**
     * The custom field values to set on this estimate line when it is created. To
     * change them afterward, use the estimate's set-custom-fields endpoint.
     */
    customFields?: Array<Line.CustomField>;

    /**
     * A description of this estimate line.
     *
     * Maximum length: 4095 characters.
     */
    description?: string;

    /**
     * The site location where inventory for the item associated with this estimate
     * line is stored.
     */
    inventorySiteId?: string;

    /**
     * The specific location (e.g., bin or shelf) within the inventory site where the
     * item associated with this estimate line is stored.
     */
    inventorySiteLocationId?: string;

    /**
     * The item associated with this estimate line. This can refer to any good or
     * service that the business buys or sells, including item types such as a service
     * item, inventory item, or special calculation item like a discount item or
     * sales-tax item.
     */
    itemId?: string;

    /**
     * The markup that will be passed on to the customer for this item on this estimate
     * line, represented as a decimal string.
     * `amount = (quantity * rate) * (1 + markupRate)`
     *
     * Decimal string format: up to 5 decimal places and up to 10 digits before the
     * decimal point (for example, "123.45").
     */
    markupRate?: string;

    /**
     * The markup, expressed as a percentage, that will be passed on to the customer
     * for this item on this estimate line.
     * `amount = (quantity * rate) * (1 + markupRatePercent/100)`
     */
    markupRatePercent?: string;

    /**
     * A built-in custom field for additional information specific to this estimate
     * line. Unlike the user-defined fields in the `customFields` array, this is a
     * standard QuickBooks field that exists for all estimate lines for convenience.
     * Developers often use this field for tracking information that doesn't fit into
     * other standard QuickBooks fields. Hidden by default in the QuickBooks UI.
     *
     * Maximum length: 29 characters.
     */
    otherCustomField1?: string;

    /**
     * A second built-in custom field for additional information specific to this
     * estimate line. Unlike the user-defined fields in the `customFields` array, this
     * is a standard QuickBooks field that exists for all estimate lines for
     * convenience. Like `otherCustomField1`, developers often use this field for
     * tracking information that doesn't fit into other standard QuickBooks fields.
     * Hidden by default in the QuickBooks UI.
     *
     * Maximum length: 29 characters.
     */
    otherCustomField2?: string;

    /**
     * The account to use for this estimate line, overriding the default account
     * associated with the item.
     */
    overrideItemAccountId?: string;

    /**
     * The price level applied to this estimate line. This overrides any price level
     * set on the corresponding customer. The resulting estimate line will not show
     * this price level, only the final `rate` calculated from it.
     */
    priceLevelId?: string;

    /**
     * Specifies how to resolve price rule conflicts when adding or modifying this
     * estimate line.
     */
    priceRuleConflictStrategy?: 'base_price' | 'zero';

    /**
     * The quantity of the item associated with this estimate line. This field cannot
     * be cleared.
     *
     * **NOTE**: Do not use this field if the associated item is a discount item.
     */
    quantity?: number;

    /**
     * The price per unit for this estimate line. If both `rate` and `amount` are
     * specified, `rate` will be ignored. If both `quantity` and `amount` are specified
     * but not `rate`, QuickBooks will use them to calculate `rate`. Represented as a
     * decimal string. This field cannot be cleared.
     *
     * Decimal string format: up to 5 decimal places and up to 10 digits before the
     * decimal point (for example, "123.45").
     */
    rate?: string;

    /**
     * The price of this estimate line expressed as a percentage. Typically used for
     * discount or markup items.
     */
    ratePercent?: string;

    /**
     * The sales-tax code for this estimate line, determining whether it is taxable or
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
     * The unit-of-measure used for the `quantity` in this estimate line. Must be a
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
  }

  /**
   * The estimate's shipping address.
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

export interface EstimateRetrieveParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: The owners whose custom fields to return on estimates. Defaults to
   * `["0"]`, the public custom fields people create and see in QuickBooks. For an
   * application's private custom fields, list its owner ID, a GUID in braces. Only
   * listed owners are returned, so keep `"0"` for the public ones. QuickBooks
   * rejects the whole request if a listed private owner has no custom fields for
   * estimates.
   */
  customFieldOwnerIds?: Array<string>;
}

export interface EstimateUpdateParams {
  /**
   * Body param: The current QuickBooks-assigned revision number of the estimate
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
   * Body param: The estimate's billing address.
   *
   * **NOTE**: Address fields you omit keep their stored values; send a field as an
   * empty string to clear it.
   */
  billingAddress?: EstimateUpdateParams.BillingAddress;

  /**
   * Body param: The estimate's class. Classes can be used to categorize objects into
   * meaningful segments, such as department, location, or type of work. In
   * QuickBooks, class tracking is off by default. A class defined here is
   * automatically used in this estimate's line items unless overridden at the line
   * item level.
   */
  classId?: string;

  /**
   * Body param: When `true`, creates a "change order" that appears in this
   * estimate's description field in QuickBooks's estimate form, specifying exactly
   * what changed in this update request, the dollar amount of each change, and the
   * net dollar change to this estimate.
   */
  createChangeOrder?: boolean;

  /**
   * Body param: The customer or customer-job associated with this estimate.
   */
  customerId?: string;

  /**
   * Body param: The message to display to the customer on the estimate.
   */
  customerMessageId?: string;

  /**
   * Body param: The predefined template in QuickBooks that determines the layout and
   * formatting for this estimate when printed or displayed.
   */
  documentTemplateId?: string;

  /**
   * Body param: The date by which this estimate must be paid, in ISO 8601 format
   * (YYYY-MM-DD).
   */
  dueDate?: string;

  /**
   * Body param: The market exchange rate between this estimate's currency and the
   * home currency in QuickBooks at the time of this transaction. Represented as a
   * decimal value (e.g., 1.2345 for 1 EUR = 1.2345 USD if USD is the home currency).
   */
  exchangeRate?: number;

  /**
   * Body param: Indicates whether this estimate is active. Inactive objects are
   * typically hidden from views and reports in QuickBooks. Defaults to `true`.
   */
  isActive?: boolean;

  /**
   * Body param: Indicates whether this estimate is included in the queue of
   * documents for QuickBooks to email to the customer.
   */
  isQueuedForEmail?: boolean;

  /**
   * Body param: The estimate's line item groups, each representing a predefined set
   * of related items.
   *
   * **IMPORTANT**:
   *
   * 1. The estimate's line item groups (`lineGroups`) and line items (`lines`) share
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
  lineGroups?: Array<EstimateUpdateParams.LineGroup>;

  /**
   * Body param: Use this array to choose where new line items and groups appear on
   * the estimate. `lineOrder` lists one value per row you keep or add, from top to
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
   * Body param: The estimate's line items, each representing a single product or
   * service quoted.
   *
   * **IMPORTANT**:
   *
   * 1. The estimate's line items (`lines`) and line item groups (`lineGroups`) share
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
  lines?: Array<EstimateUpdateParams.Line>;

  /**
   * Body param: A memo or note for this estimate that appears in reports, but not on
   * the estimate. Use `customerMessage` to add a note to this estimate.
   *
   * Maximum length: 4095 characters.
   */
  memo?: string;

  /**
   * Body param: A built-in custom field for additional information specific to this
   * estimate. Unlike the user-defined fields in the `customFields` array, this is a
   * standard QuickBooks field that exists for all estimates for convenience.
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
   * estimate. This field is often used to cross-reference the estimate with the
   * customer's purchasing system.
   *
   * Maximum length: 25 characters.
   */
  purchaseOrderNumber?: string;

  /**
   * Body param: The case-sensitive user-defined reference number for this estimate,
   * which can be used to identify the transaction in QuickBooks. This value is not
   * required to be unique and can be arbitrarily changed by the QuickBooks user.
   *
   * Maximum length: 11 characters.
   */
  refNumber?: string;

  /**
   * Body param: The estimate's sales representative. Sales representatives can be
   * employees, vendors, or other names in QuickBooks.
   */
  salesRepresentativeId?: string;

  /**
   * Body param: The sales-tax code for this estimate, determining whether it is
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
   * estimate's transactions by applying a specific tax rate collected for a single
   * tax agency. Unlike `salesTaxCode`, which only indicates general taxability, this
   * field drives the actual tax calculation and reporting.
   */
  salesTaxItemId?: string;

  /**
   * Body param: The origin location from where the product associated with this
   * estimate is shipped. This is the point at which ownership and liability for
   * goods transfer from seller to buyer. Internally, QuickBooks uses the term "FOB"
   * for this field, which stands for "freight on board". This field is informational
   * and has no accounting implications.
   *
   * Maximum length: 13 characters.
   */
  shipmentOrigin?: string;

  /**
   * Body param: The estimate's shipping address.
   *
   * **NOTE**: Address fields you omit keep their stored values; send a field as an
   * empty string to clear it.
   */
  shippingAddress?: EstimateUpdateParams.ShippingAddress;

  /**
   * Body param: The estimate's payment terms, defining when payment is due and any
   * applicable discounts.
   */
  termsId?: string;

  /**
   * Body param: The date of this estimate, in ISO 8601 format (YYYY-MM-DD).
   */
  transactionDate?: string;
}

export namespace EstimateUpdateParams {
  /**
   * The estimate's billing address.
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
     * The QuickBooks-assigned unique identifier of an existing estimate line group you
     * wish to retain or update.
     *
     * **IMPORTANT**: Set this field to `-1` for new estimate line groups you wish to
     * add.
     */
    id: string;

    /**
     * The estimate line group's item group, representing a predefined set of items
     * bundled because they are commonly purchased together or grouped for faster
     * entry.
     */
    itemGroupId?: string;

    /**
     * The estimate line group's line items, each representing a single product or
     * service quoted.
     *
     * **IMPORTANT**:
     *
     * 1. Including this array in your update request will **REPLACE** all existing
     *    line items for the estimate line group with this array. To keep any existing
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
     * Specifies an alternative unit-of-measure set when updating this estimate line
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
     * The quantity of the item group associated with this estimate line group. This
     * field cannot be cleared.
     *
     * **NOTE**: Do not use this field if the associated item group is a discount item
     * group.
     */
    quantity?: number;

    /**
     * The unit-of-measure used for the `quantity` in this estimate line group. Must be
     * a valid unit within the item's available units of measure.
     *
     * Maximum length: 31 characters.
     */
    unitOfMeasure?: string;
  }

  export namespace LineGroup {
    export interface Line {
      /**
       * The QuickBooks-assigned unique identifier of an existing estimate line you wish
       * to retain or update.
       *
       * **IMPORTANT**: Set this field to `-1` for new estimate lines you wish to add.
       */
      id: string;

      /**
       * The monetary amount of this estimate line, represented as a decimal string. If
       * both `quantity` and `rate` are specified but not `amount`, QuickBooks will
       * calculate `amount` using the rate and any markup you supply. The calculation is
       * `amount = (quantity * rate) * (1 + markupRate)` when `markupRate` is provided,
       * or `amount = (quantity * rate) * (1 + markupRatePercent/100)` when
       * `markupRatePercent` is provided. If `amount`, `rate`, and `quantity` are all
       * unspecified, QuickBooks will calculate `amount` based on a `quantity` of `1` and
       * the suggested `rate`. This field cannot be cleared.
       *
       * Decimal string format: exactly 2 decimal places when cents are included and up
       * to 13 digits before the decimal point (for example, "123.45").
       */
      amount?: string;

      /**
       * The estimate line's class. Classes can be used to categorize objects into
       * meaningful segments, such as department, location, or type of work. In
       * QuickBooks, class tracking is off by default. If a class is specified for the
       * entire parent transaction, it is automatically applied to all estimate lines
       * unless overridden here, at the transaction line level.
       */
      classId?: string;

      /**
       * A description of this estimate line.
       *
       * Maximum length: 4095 characters.
       */
      description?: string;

      /**
       * The site location where inventory for the item associated with this estimate
       * line is stored.
       */
      inventorySiteId?: string;

      /**
       * The specific location (e.g., bin or shelf) within the inventory site where the
       * item associated with this estimate line is stored.
       */
      inventorySiteLocationId?: string;

      /**
       * The item associated with this estimate line. This can refer to any good or
       * service that the business buys or sells, including item types such as a service
       * item, inventory item, or special calculation item like a discount item or
       * sales-tax item.
       */
      itemId?: string;

      /**
       * The markup that will be passed on to the customer for this item on this estimate
       * line, represented as a decimal string.
       * `amount = (quantity * rate) * (1 + markupRate)`
       *
       * Decimal string format: up to 5 decimal places and up to 10 digits before the
       * decimal point (for example, "123.45").
       */
      markupRate?: string;

      /**
       * The markup, expressed as a percentage, that will be passed on to the customer
       * for this item on this estimate line.
       * `amount = (quantity * rate) * (1 + markupRatePercent/100)`
       */
      markupRatePercent?: string;

      /**
       * A built-in custom field for additional information specific to this estimate
       * line. Unlike the user-defined fields in the `customFields` array, this is a
       * standard QuickBooks field that exists for all estimate lines for convenience.
       * Developers often use this field for tracking information that doesn't fit into
       * other standard QuickBooks fields. Hidden by default in the QuickBooks UI.
       *
       * Maximum length: 29 characters.
       */
      otherCustomField1?: string;

      /**
       * A second built-in custom field for additional information specific to this
       * estimate line. Unlike the user-defined fields in the `customFields` array, this
       * is a standard QuickBooks field that exists for all estimate lines for
       * convenience. Like `otherCustomField1`, developers often use this field for
       * tracking information that doesn't fit into other standard QuickBooks fields.
       * Hidden by default in the QuickBooks UI.
       *
       * Maximum length: 29 characters.
       */
      otherCustomField2?: string;

      /**
       * Specifies an alternative unit-of-measure set when updating this estimate line's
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
       * The price level applied to this estimate line. This overrides any price level
       * set on the corresponding customer. The resulting estimate line will not show
       * this price level, only the final `rate` calculated from it.
       */
      priceLevelId?: string;

      /**
       * Specifies how to resolve price rule conflicts when adding or modifying this
       * estimate line.
       */
      priceRuleConflictStrategy?: 'base_price' | 'zero';

      /**
       * The quantity of the item associated with this estimate line. This field cannot
       * be cleared.
       *
       * **NOTE**: Do not use this field if the associated item is a discount item.
       */
      quantity?: number;

      /**
       * The price per unit for this estimate line. If both `rate` and `amount` are
       * specified, `rate` will be ignored. If both `quantity` and `amount` are specified
       * but not `rate`, QuickBooks will use them to calculate `rate`. Represented as a
       * decimal string. This field cannot be cleared.
       *
       * Decimal string format: up to 5 decimal places and up to 10 digits before the
       * decimal point (for example, "123.45").
       */
      rate?: string;

      /**
       * The price of this estimate line expressed as a percentage. Typically used for
       * discount or markup items.
       */
      ratePercent?: string;

      /**
       * The sales-tax code for this estimate line, determining whether it is taxable or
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
       * The unit-of-measure used for the `quantity` in this estimate line. Must be a
       * valid unit within the item's available units of measure.
       *
       * Maximum length: 31 characters.
       */
      unitOfMeasure?: string;
    }
  }

  export interface Line {
    /**
     * The QuickBooks-assigned unique identifier of an existing estimate line you wish
     * to retain or update.
     *
     * **IMPORTANT**: Set this field to `-1` for new estimate lines you wish to add.
     */
    id: string;

    /**
     * The monetary amount of this estimate line, represented as a decimal string. If
     * both `quantity` and `rate` are specified but not `amount`, QuickBooks will
     * calculate `amount` using the rate and any markup you supply. The calculation is
     * `amount = (quantity * rate) * (1 + markupRate)` when `markupRate` is provided,
     * or `amount = (quantity * rate) * (1 + markupRatePercent/100)` when
     * `markupRatePercent` is provided. If `amount`, `rate`, and `quantity` are all
     * unspecified, QuickBooks will calculate `amount` based on a `quantity` of `1` and
     * the suggested `rate`. This field cannot be cleared.
     *
     * Decimal string format: exactly 2 decimal places when cents are included and up
     * to 13 digits before the decimal point (for example, "123.45").
     */
    amount?: string;

    /**
     * The estimate line's class. Classes can be used to categorize objects into
     * meaningful segments, such as department, location, or type of work. In
     * QuickBooks, class tracking is off by default. If a class is specified for the
     * entire parent transaction, it is automatically applied to all estimate lines
     * unless overridden here, at the transaction line level.
     */
    classId?: string;

    /**
     * A description of this estimate line.
     *
     * Maximum length: 4095 characters.
     */
    description?: string;

    /**
     * The site location where inventory for the item associated with this estimate
     * line is stored.
     */
    inventorySiteId?: string;

    /**
     * The specific location (e.g., bin or shelf) within the inventory site where the
     * item associated with this estimate line is stored.
     */
    inventorySiteLocationId?: string;

    /**
     * The item associated with this estimate line. This can refer to any good or
     * service that the business buys or sells, including item types such as a service
     * item, inventory item, or special calculation item like a discount item or
     * sales-tax item.
     */
    itemId?: string;

    /**
     * The markup that will be passed on to the customer for this item on this estimate
     * line, represented as a decimal string.
     * `amount = (quantity * rate) * (1 + markupRate)`
     *
     * Decimal string format: up to 5 decimal places and up to 10 digits before the
     * decimal point (for example, "123.45").
     */
    markupRate?: string;

    /**
     * The markup, expressed as a percentage, that will be passed on to the customer
     * for this item on this estimate line.
     * `amount = (quantity * rate) * (1 + markupRatePercent/100)`
     */
    markupRatePercent?: string;

    /**
     * A built-in custom field for additional information specific to this estimate
     * line. Unlike the user-defined fields in the `customFields` array, this is a
     * standard QuickBooks field that exists for all estimate lines for convenience.
     * Developers often use this field for tracking information that doesn't fit into
     * other standard QuickBooks fields. Hidden by default in the QuickBooks UI.
     *
     * Maximum length: 29 characters.
     */
    otherCustomField1?: string;

    /**
     * A second built-in custom field for additional information specific to this
     * estimate line. Unlike the user-defined fields in the `customFields` array, this
     * is a standard QuickBooks field that exists for all estimate lines for
     * convenience. Like `otherCustomField1`, developers often use this field for
     * tracking information that doesn't fit into other standard QuickBooks fields.
     * Hidden by default in the QuickBooks UI.
     *
     * Maximum length: 29 characters.
     */
    otherCustomField2?: string;

    /**
     * Specifies an alternative unit-of-measure set when updating this estimate line's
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
     * The price level applied to this estimate line. This overrides any price level
     * set on the corresponding customer. The resulting estimate line will not show
     * this price level, only the final `rate` calculated from it.
     */
    priceLevelId?: string;

    /**
     * Specifies how to resolve price rule conflicts when adding or modifying this
     * estimate line.
     */
    priceRuleConflictStrategy?: 'base_price' | 'zero';

    /**
     * The quantity of the item associated with this estimate line. This field cannot
     * be cleared.
     *
     * **NOTE**: Do not use this field if the associated item is a discount item.
     */
    quantity?: number;

    /**
     * The price per unit for this estimate line. If both `rate` and `amount` are
     * specified, `rate` will be ignored. If both `quantity` and `amount` are specified
     * but not `rate`, QuickBooks will use them to calculate `rate`. Represented as a
     * decimal string. This field cannot be cleared.
     *
     * Decimal string format: up to 5 decimal places and up to 10 digits before the
     * decimal point (for example, "123.45").
     */
    rate?: string;

    /**
     * The price of this estimate line expressed as a percentage. Typically used for
     * discount or markup items.
     */
    ratePercent?: string;

    /**
     * The sales-tax code for this estimate line, determining whether it is taxable or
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
     * The unit-of-measure used for the `quantity` in this estimate line. Must be a
     * valid unit within the item's available units of measure.
     *
     * Maximum length: 31 characters.
     */
    unitOfMeasure?: string;
  }

  /**
   * The estimate's shipping address.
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

export interface EstimateListParams extends CursorPageParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: Filter for estimates associated with these accounts.
   */
  accountIds?: Array<string>;

  /**
   * Query param: Filter for estimates in these currencies.
   */
  currencyIds?: Array<string>;

  /**
   * Query param: Filter for estimates created for these customers.
   */
  customerIds?: Array<string>;

  /**
   * Query param: The owners whose custom fields to return on estimates. Defaults to
   * `["0"]`, the public custom fields people create and see in QuickBooks. For an
   * application's private custom fields, list its owner ID, a GUID in braces. Only
   * listed owners are returned, so keep `"0"` for the public ones. QuickBooks
   * rejects the whole request if a listed private owner has no custom fields for
   * estimates.
   */
  customFieldOwnerIds?: Array<string>;

  /**
   * Query param: Filter for specific estimates by their QuickBooks-assigned unique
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
   * `false`. For example, a payment linked to the corresponding estimate.
   */
  includeLinkedTransactions?: boolean;

  /**
   * Query param: Filter for estimates whose `refNumber` contains this substring.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberStartsWith`
   * or `refNumberEndsWith`.
   */
  refNumberContains?: string;

  /**
   * Query param: Filter for estimates whose `refNumber` ends with this substring.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberContains` or
   * `refNumberStartsWith`.
   */
  refNumberEndsWith?: string;

  /**
   * Query param: Filter for estimates whose `refNumber` is greater than or equal to
   * this value. If omitted, the range will begin with the first number of the list.
   * Uses a numerical comparison for values that contain only digits; otherwise, uses
   * a lexicographical comparison.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberContains`,
   * `refNumberStartsWith`, or `refNumberEndsWith`.
   */
  refNumberFrom?: string;

  /**
   * Query param: Filter for specific estimates by their ref-number(s),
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
   * Query param: Filter for estimates whose `refNumber` starts with this substring.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberContains` or
   * `refNumberEndsWith`.
   */
  refNumberStartsWith?: string;

  /**
   * Query param: Filter for estimates whose `refNumber` is less than or equal to
   * this value. If omitted, the range will end with the last number of the list.
   * Uses a numerical comparison for values that contain only digits; otherwise, uses
   * a lexicographical comparison.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberContains`,
   * `refNumberStartsWith`, or `refNumberEndsWith`.
   */
  refNumberTo?: string;

  /**
   * Query param: Filter for estimates whose `date` field is on or after this date,
   * in ISO 8601 format (YYYY-MM-DD).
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
   * Query param: Filter for estimates whose `date` field is on or before this date,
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
   * Query param: Filter for estimates updated on or after this date/time. Accepts
   * the following ISO 8601 formats:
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
   * Query param: Filter for estimates updated on or before this date/time. Accepts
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

export interface EstimateDeleteParams {
  /**
   * The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;
}

export interface EstimateCountParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: Filter for estimates associated with these accounts.
   */
  accountIds?: Array<string>;

  /**
   * Query param: Filter for estimates in these currencies.
   */
  currencyIds?: Array<string>;

  /**
   * Query param: Filter for estimates created for these customers.
   */
  customerIds?: Array<string>;

  /**
   * Query param: Filter for estimates whose `refNumber` contains this substring.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberStartsWith`
   * or `refNumberEndsWith`.
   */
  refNumberContains?: string;

  /**
   * Query param: Filter for estimates whose `refNumber` ends with this substring.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberContains` or
   * `refNumberStartsWith`.
   */
  refNumberEndsWith?: string;

  /**
   * Query param: Filter for estimates whose `refNumber` is greater than or equal to
   * this value. If omitted, the range will begin with the first number of the list.
   * Uses a numerical comparison for values that contain only digits; otherwise, uses
   * a lexicographical comparison.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberContains`,
   * `refNumberStartsWith`, or `refNumberEndsWith`.
   */
  refNumberFrom?: string;

  /**
   * Query param: Filter for estimates whose `refNumber` starts with this substring.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberContains` or
   * `refNumberEndsWith`.
   */
  refNumberStartsWith?: string;

  /**
   * Query param: Filter for estimates whose `refNumber` is less than or equal to
   * this value. If omitted, the range will end with the last number of the list.
   * Uses a numerical comparison for values that contain only digits; otherwise, uses
   * a lexicographical comparison.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberContains`,
   * `refNumberStartsWith`, or `refNumberEndsWith`.
   */
  refNumberTo?: string;

  /**
   * Query param: Filter for estimates whose `date` field is on or after this date,
   * in ISO 8601 format (YYYY-MM-DD).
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
   * Query param: Filter for estimates whose `date` field is on or before this date,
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
   * Query param: Filter for estimates updated on or after this date/time. Accepts
   * the following ISO 8601 formats:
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
   * Query param: Filter for estimates updated on or before this date/time. Accepts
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

export interface EstimateSetCustomFieldsParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Body param: The custom field values to set or clear on the estimate itself, not
   * on its lines. Custom fields you leave out keep their values.
   *
   * **IMPORTANT**: You must specify `customFields`, `lines`, or both when setting
   * custom fields on an estimate.
   */
  customFields?: Array<EstimateSetCustomFieldsParams.CustomField>;

  /**
   * Body param: The lines of the estimate whose custom field values to set or clear.
   * Lines you leave out are not changed.
   *
   * **IMPORTANT**: You must specify `customFields`, `lines`, or both when setting
   * custom fields on an estimate.
   */
  lines?: Array<EstimateSetCustomFieldsParams.Line>;
}

export namespace EstimateSetCustomFieldsParams {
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
     * The QuickBooks-assigned unique identifier of the estimate line, line group, or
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

export declare namespace Estimates {
  export {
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
}
