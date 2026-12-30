// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as QbdAPI from './qbd';
import { APIPromise } from '../../core/api-promise';
import { CursorPage, type CursorPageParams, PagePromise } from '../../core/pagination';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class PurchaseOrders extends APIResource {
  /**
   * Creates a new purchase order.
   *
   * @example
   * ```ts
   * const purchaseOrder =
   *   await conductor.qbd.purchaseOrders.create({
   *     transactionDate: '2024-10-01',
   *     conductorEndUserId: 'end_usr_1234567abcdefg',
   *   });
   * ```
   */
  create(params: PurchaseOrderCreateParams, options?: RequestOptions): APIPromise<PurchaseOrder> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post('/quickbooks-desktop/purchase-orders', {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Retrieves a purchase order by ID.
   *
   * **IMPORTANT**: If you need to fetch multiple specific purchase orders by ID, use
   * the list endpoint instead with the `ids` parameter. It accepts an array of IDs
   * so you can batch the request into a single call, which is significantly faster.
   *
   * **NOTE**: The response automatically includes any linked transactions.
   *
   * @example
   * ```ts
   * const purchaseOrder =
   *   await conductor.qbd.purchaseOrders.retrieve(
   *     '123ABC-1234567890',
   *     { conductorEndUserId: 'end_usr_1234567abcdefg' },
   *   );
   * ```
   */
  retrieve(
    id: string,
    params: PurchaseOrderRetrieveParams,
    options?: RequestOptions,
  ): APIPromise<PurchaseOrder> {
    const { conductorEndUserId, ...query } = params;
    return this._client.get(path`/quickbooks-desktop/purchase-orders/${id}`, {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Updates an existing purchase order.
   *
   * **IMPORTANT**:
   *
   * 1. The purchase order's line items (`lines`) and line item groups (`lineGroups`)
   *    share one list. If you include either array in your update, QuickBooks
   *    Desktop removes every entry in that list whose `id` you omit. **Sending
   *    `lines` without `lineGroups` removes all existing line item groups.**
   *    **Sending `lineGroups` without `lines` removes all existing line items.** To
   *    keep a line or group unchanged, include an object with just its `id` in the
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
   * const purchaseOrder =
   *   await conductor.qbd.purchaseOrders.update(
   *     '123ABC-1234567890',
   *     {
   *       revisionNumber: '1721172183',
   *       conductorEndUserId: 'end_usr_1234567abcdefg',
   *     },
   *   );
   * ```
   */
  update(id: string, params: PurchaseOrderUpdateParams, options?: RequestOptions): APIPromise<PurchaseOrder> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post(path`/quickbooks-desktop/purchase-orders/${id}`, {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Returns a list of purchase orders. Use the `cursor` parameter to paginate
   * through the results.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const purchaseOrder of conductor.qbd.purchaseOrders.list(
   *   { conductorEndUserId: 'end_usr_1234567abcdefg' },
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    params: PurchaseOrderListParams,
    options?: RequestOptions,
  ): PagePromise<PurchaseOrdersCursorPage, PurchaseOrder> {
    const { conductorEndUserId, ...query } = params;
    return this._client.getAPIList('/quickbooks-desktop/purchase-orders', CursorPage<PurchaseOrder>, {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Permanently deletes a purchase order. The deletion will fail if the purchase
   * order is currently in use or has any linked transactions that are in use.
   *
   * @example
   * ```ts
   * const purchaseOrder =
   *   await conductor.qbd.purchaseOrders.delete(
   *     '123ABC-1234567890',
   *     { conductorEndUserId: 'end_usr_1234567abcdefg' },
   *   );
   * ```
   */
  delete(
    id: string,
    params: PurchaseOrderDeleteParams,
    options?: RequestOptions,
  ): APIPromise<PurchaseOrderDeleteResponse> {
    const { conductorEndUserId } = params;
    return this._client.delete(path`/quickbooks-desktop/purchase-orders/${id}`, {
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Returns the total number of purchase orders that match your filters, without
   * fetching the records themselves. It accepts only the list operation's filter
   * parameters. Only paginated lists return `remainingCount`, the number of records
   * left after the current page.
   *
   * @example
   * ```ts
   * const count = await conductor.qbd.purchaseOrders.count({
   *   conductorEndUserId: 'end_usr_1234567abcdefg',
   * });
   * ```
   */
  count(params: PurchaseOrderCountParams, options?: RequestOptions): APIPromise<QbdAPI.Count> {
    const { conductorEndUserId, ...query } = params;
    return this._client.get('/quickbooks-desktop/purchase-orders/count', {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Sets or clears custom field values on a purchase order and its lines. Custom
   * fields defined for items go on the lines, and those defined for customers,
   * vendors, and employees go on the purchase order itself. Each value you send
   * replaces the existing value of its custom field. To clear a custom field's
   * existing value, send an empty string. Custom fields you omit from your request
   * keep their existing values.
   *
   * If the request fails, QuickBooks may still have saved some of the values you
   * sent, because it saves each value separately. The error names the custom fields
   * QuickBooks did not save. You can safely send the same request again.
   *
   * **NOTE**: This request has no `revisionNumber` parameter, but it still updates
   * the purchase order's `revisionNumber`. Use the `revisionNumber` returned in the
   * response for your next update.
   *
   * @example
   * ```ts
   * const purchaseOrder =
   *   await conductor.qbd.purchaseOrders.setCustomFields(
   *     '123ABC-1234567890',
   *     { conductorEndUserId: 'end_usr_1234567abcdefg' },
   *   );
   * ```
   */
  setCustomFields(
    id: string,
    params: PurchaseOrderSetCustomFieldsParams,
    options?: RequestOptions,
  ): APIPromise<PurchaseOrder> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post(path`/quickbooks-desktop/purchase-orders/${id}/set-custom-fields`, {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }
}

export type PurchaseOrdersCursorPage = CursorPage<PurchaseOrder>;

export interface PurchaseOrder {
  /**
   * The unique identifier assigned by QuickBooks to this purchase order. This ID is
   * unique across all transaction types.
   */
  id: string;

  /**
   * The purchase order's class. Classes can be used to categorize objects into
   * meaningful segments, such as department, location, or type of work. In
   * QuickBooks, class tracking is off by default. A class defined here is
   * automatically used in this purchase order's line items unless overridden at the
   * line item level.
   */
  class: PurchaseOrder.Class | null;

  /**
   * The date and time when this purchase order was created, in ISO 8601 format
   * (YYYY-MM-DDThh:mm:ss±hh:mm), which QuickBooks Desktop interprets in the local
   * timezone of the end-user's computer.
   */
  createdAt: string;

  /**
   * The purchase order's currency. For built-in currencies, the name and code are
   * standard ISO 4217 international values. For user-defined currencies, all values
   * are editable.
   */
  currency: PurchaseOrder.Currency | null;

  /**
   * The custom fields that have a value on this purchase order, for the owners named
   * in the request's `customFieldOwnerIds` (by default, the public custom fields).
   *
   * **NOTE**: To set or clear custom field values, use the set-custom-fields
   * endpoint. An update cannot change them, and its response returns this as an
   * empty array even when values exist; retrieve the record to see them.
   */
  customFields: Array<PurchaseOrder.CustomField>;

  /**
   * The predefined template in QuickBooks that determines the layout and formatting
   * for this purchase order when printed or displayed.
   */
  documentTemplate: PurchaseOrder.DocumentTemplate | null;

  /**
   * The date by which this purchase order must be paid, in ISO 8601 format
   * (YYYY-MM-DD).
   */
  dueDate: string | null;

  /**
   * The market exchange rate between this purchase order's currency and the home
   * currency in QuickBooks at the time of this transaction. Represented as a decimal
   * value (e.g., 1.2345 for 1 EUR = 1.2345 USD if USD is the home currency).
   */
  exchangeRate: number | null;

  /**
   * The date on which shipment of this purchase order is expected to be completed,
   * in ISO 8601 format (YYYY-MM-DD).
   */
  expectedDate: string | null;

  /**
   * A globally unique identifier (GUID) you, the developer, can provide for tracking
   * this object in your external system. This field is immutable and can only be set
   * during object creation.
   */
  externalId: string | null;

  /**
   * The site location where inventory for the item associated with this purchase
   * order is stored.
   */
  inventorySite: PurchaseOrder.InventorySite | null;

  /**
   * Indicates whether all items in this purchase order have been received and none
   * of them were closed manually.
   */
  isFullyReceived: boolean | null;

  /**
   * Indicates whether this purchase order has been manually marked as closed, even
   * if all items have not been received or the sale has not been cancelled. Once the
   * purchase order is marked as closed, all of its line items become closed as well.
   * You cannot change `isManuallyClosed` to `false` after the purchase order has
   * been fully received.
   */
  isManuallyClosed: boolean;

  /**
   * Indicates whether this purchase order is included in the queue of documents for
   * QuickBooks to email to the customer.
   */
  isQueuedForEmail: boolean | null;

  /**
   * Indicates whether this purchase order is included in the queue of documents for
   * QuickBooks to print.
   */
  isQueuedForPrint: boolean | null;

  /**
   * The purchase order's line item groups, each representing a predefined set of
   * related items.
   */
  lineGroups: Array<PurchaseOrder.LineGroup>;

  /**
   * This array shows the order in which QuickBooks Desktop stores the purchase
   * order's line items and groups. `lineOrder` lists one value for each row, from
   * top to bottom. `line` means the next row in `lines`. `line_group` means the next
   * row in `lineGroups`.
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
   * The purchase order's line items, each representing a single product or service
   * ordered.
   */
  lines: Array<PurchaseOrder.Line>;

  /**
   * The purchase order's linked transactions, such as payments applied, credits
   * used, or associated purchase orders.
   *
   * **IMPORTANT**: You must specify the parameter `includeLinkedTransactions` when
   * fetching a list of purchase orders to receive this field because it is not
   * returned by default.
   */
  linkedTransactions: Array<PurchaseOrder.LinkedTransaction>;

  /**
   * A memo or note for this purchase order that appears in reports, but not on the
   * purchase order.
   */
  memo: string | null;

  /**
   * The type of object. This value is always `"qbd_purchase_order"`.
   */
  objectType: 'qbd_purchase_order';

  /**
   * A built-in custom field for additional information specific to this purchase
   * order. Unlike the user-defined fields in the `customFields` array, this is a
   * standard QuickBooks field that exists for all purchase orders for convenience.
   * Developers often use this field for tracking information that doesn't fit into
   * other standard QuickBooks fields. Hidden by default in the QuickBooks UI.
   */
  otherCustomField1: string | null;

  /**
   * A second built-in custom field for additional information specific to this
   * purchase order. Unlike the user-defined fields in the `customFields` array, this
   * is a standard QuickBooks field that exists for all purchase orders for
   * convenience. Like `otherCustomField1`, developers often use this field for
   * tracking information that doesn't fit into other standard QuickBooks fields.
   * Hidden by default in the QuickBooks UI.
   */
  otherCustomField2: string | null;

  /**
   * The case-sensitive user-defined reference number for this purchase order, which
   * can be used to identify the transaction in QuickBooks. This value is not
   * required to be unique and can be arbitrarily changed by the QuickBooks user.
   */
  refNumber: string | null;

  /**
   * The current QuickBooks-assigned revision number of this purchase order object,
   * which changes each time the object is modified. When updating this object, you
   * must provide the most recent `revisionNumber` to ensure you're working with the
   * latest data; otherwise, the update will return an error.
   */
  revisionNumber: string;

  /**
   * The sales-tax code for this purchase order, determining whether it is taxable or
   * non-taxable. If set, this overrides any sales-tax codes defined on the vendor.
   * This can be overridden on the purchase order's individual lines.
   *
   * Default codes include "Non" (non-taxable) and "Tax" (taxable), but custom codes
   * can also be created in QuickBooks Desktop. If QuickBooks Desktop is not set up
   * to charge sales tax (via the "Do You Charge Sales Tax?" preference), it assigns
   * the default non-taxable sales-tax code configured in the company file to all
   * sales.
   */
  salesTaxCode: PurchaseOrder.SalesTaxCode | null;

  /**
   * The origin location from where the product associated with this purchase order
   * is shipped. This is the point at which ownership and liability for goods
   * transfer from seller to buyer. Internally, QuickBooks uses the term "FOB" for
   * this field, which stands for "freight on board". This field is informational and
   * has no accounting implications.
   */
  shipmentOrigin: string | null;

  /**
   * The purchase order's shipping address.
   */
  shippingAddress: PurchaseOrder.ShippingAddress | null;

  /**
   * The shipping method used for this purchase order, such as standard mail or
   * overnight delivery.
   */
  shippingMethod: PurchaseOrder.ShippingMethod | null;

  /**
   * The customer, vendor, employee, or other entity to whom this purchase order is
   * to be shipped.
   */
  shipToEntity: PurchaseOrder.ShipToEntity | null;

  /**
   * The purchase order's payment terms, defining when payment is due and any
   * applicable discounts.
   */
  terms: PurchaseOrder.Terms | null;

  /**
   * The total monetary amount of this purchase order, equivalent to the sum of the
   * amounts in `lines` and `lineGroups`, represented as a decimal string.
   */
  totalAmount: string;

  /**
   * The total monetary amount of this purchase order converted to the home currency
   * of the QuickBooks company file. Represented as a decimal string.
   */
  totalAmountInHomeCurrency: string | null;

  /**
   * The date of this purchase order, in ISO 8601 format (YYYY-MM-DD).
   */
  transactionDate: string;

  /**
   * The date and time when this purchase order was last updated, in ISO 8601 format
   * (YYYY-MM-DDThh:mm:ss±hh:mm), which QuickBooks Desktop interprets in the local
   * timezone of the end-user's computer.
   */
  updatedAt: string;

  /**
   * The vendor who sent this purchase order for goods or services purchased.
   */
  vendor: PurchaseOrder.Vendor | null;

  /**
   * The address of the vendor who sent this purchase order.
   */
  vendorAddress: PurchaseOrder.VendorAddress | null;

  /**
   * A message to be printed on this purchase order for the vendor to read.
   */
  vendorMessage: string | null;
}

export namespace PurchaseOrder {
  /**
   * The purchase order's class. Classes can be used to categorize objects into
   * meaningful segments, such as department, location, or type of work. In
   * QuickBooks, class tracking is off by default. A class defined here is
   * automatically used in this purchase order's line items unless overridden at the
   * line item level.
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
   * The purchase order's currency. For built-in currencies, the name and code are
   * standard ISO 4217 international values. For user-defined currencies, all values
   * are editable.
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
   * for this purchase order when printed or displayed.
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

  /**
   * The site location where inventory for the item associated with this purchase
   * order is stored.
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

  export interface LineGroup {
    /**
     * The unique identifier assigned by QuickBooks to this purchase order line group.
     * This ID is unique across all transaction line types.
     */
    id: string;

    /**
     * The custom fields that have a value on this purchase order line group, for the
     * owners named in the request's `customFieldOwnerIds` (by default, the public
     * custom fields).
     *
     * **NOTE**: To set or clear custom field values, use the purchase order's
     * set-custom-fields endpoint. An update cannot change them, and its response
     * returns this as an empty array even when values exist; retrieve the purchase
     * order to see them.
     */
    customFields: Array<LineGroup.CustomField>;

    /**
     * A description of this purchase order line group.
     */
    description: string | null;

    /**
     * The purchase order line group's item group, representing a predefined set of
     * items bundled because they are commonly purchased together or grouped for faster
     * entry.
     */
    itemGroup: LineGroup.ItemGroup;

    /**
     * The purchase order line group's line items, each representing a single product
     * or service ordered.
     */
    lines: Array<LineGroup.Line>;

    /**
     * The type of object. This value is always `"qbd_purchase_order_line_group"`.
     */
    objectType: 'qbd_purchase_order_line_group';

    /**
     * Specifies an alternative unit-of-measure set when updating this purchase order
     * line group's `unitOfMeasure` field (e.g., "pound" or "kilogram"). This allows
     * you to select units from a different set than the item's default unit-of-measure
     * set, which remains unchanged on the item itself. The override applies only to
     * this specific line. For example, you can sell an item typically measured in
     * volume units using weight units in a specific transaction by specifying a
     * different unit-of-measure set with this field.
     *
     * **IMPORTANT**: Right after QuickBooks Desktop launches, it can briefly report an
     * alternate `id` for a unit-of-measure set, so match on `fullName` when joining to
     * the unit-of-measure sets list.
     */
    overrideUnitOfMeasureSet: LineGroup.OverrideUnitOfMeasureSet | null;

    /**
     * The quantity of the item group associated with this purchase order line group.
     * This field cannot be cleared.
     *
     * **NOTE**: Do not use this field if the associated item group is a discount item
     * group.
     */
    quantity: number | null;

    /**
     * The date on which the service for this purchase order line group was or will be
     * performed, in ISO 8601 format (YYYY-MM-DD). This is particularly relevant for
     * service items.
     */
    serviceDate: string | null;

    /**
     * Indicates whether the individual items in this purchase order line group and
     * their separate amounts appear on printed forms.
     */
    shouldPrintItemsInGroup: boolean;

    /**
     * The total monetary amount of this purchase order line group, equivalent to the
     * sum of the amounts in `lines`, represented as a decimal string.
     */
    totalAmount: string;

    /**
     * The unit-of-measure used for the `quantity` in this purchase order line group.
     * Must be a valid unit within the item's available units of measure.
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
     * The purchase order line group's item group, representing a predefined set of
     * items bundled because they are commonly purchased together or grouped for faster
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
       * The unique identifier assigned by QuickBooks to this purchase order line. This
       * ID is unique across all transaction line types.
       */
      id: string;

      /**
       * The monetary amount of this purchase order line, represented as a decimal
       * string. If both `quantity` and `rate` are specified but not `amount`, QuickBooks
       * will use them to calculate `amount`. If `amount`, `rate`, and `quantity` are all
       * unspecified, then QuickBooks will calculate `amount` based on a `quantity` of
       * `1` and the suggested `rate`. This field cannot be cleared.
       */
      amount: string | null;

      /**
       * The purchase order line's class. Classes can be used to categorize objects into
       * meaningful segments, such as department, location, or type of work. In
       * QuickBooks, class tracking is off by default. If a class is specified for the
       * entire parent transaction, it is automatically applied to all purchase order
       * lines unless overridden here, at the transaction line level.
       */
      class: Line.Class | null;

      /**
       * The custom fields that have a value on this purchase order line, for the owners
       * named in the request's `customFieldOwnerIds` (by default, the public custom
       * fields).
       *
       * **NOTE**: To set or clear custom field values, use the purchase order's
       * set-custom-fields endpoint. An update cannot change them, and its response
       * returns this as an empty array even when values exist; retrieve the purchase
       * order to see them.
       */
      customFields: Array<Line.CustomField>;

      /**
       * A description of this purchase order line.
       */
      description: string | null;

      /**
       * The specific location (e.g., bin or shelf) within the inventory site where the
       * item associated with this purchase order line is stored.
       */
      inventorySiteLocation: Line.InventorySiteLocation | null;

      /**
       * Indicates whether this purchase order line has been billed.
       */
      isBilled: boolean | null;

      /**
       * Indicates whether this purchase order line has been manually marked as closed,
       * even if this item has not been received or its sale has not been cancelled. If
       * all the purchase order lines are marked as closed, the purchase order itself is
       * marked as closed as well. You cannot change `isManuallyClosed` to `false` after
       * the purchase order line has been fully received.
       */
      isManuallyClosed: boolean;

      /**
       * The item associated with this purchase order line. This can refer to any good or
       * service that the business buys or sells, including item types such as a service
       * item, inventory item, or special calculation item like a discount item or
       * sales-tax item.
       */
      item: Line.Item | null;

      /**
       * The type of object. This value is always `"qbd_purchase_order_line"`.
       */
      objectType: 'qbd_purchase_order_line';

      /**
       * A built-in custom field for additional information specific to this purchase
       * order line. Unlike the user-defined fields in the `customFields` array, this is
       * a standard QuickBooks field that exists for all purchase order lines for
       * convenience. Developers often use this field for tracking information that
       * doesn't fit into other standard QuickBooks fields. Hidden by default in the
       * QuickBooks UI.
       */
      otherCustomField1: string | null;

      /**
       * A second built-in custom field for additional information specific to this
       * purchase order line. Unlike the user-defined fields in the `customFields` array,
       * this is a standard QuickBooks field that exists for all purchase order lines for
       * convenience. Like `otherCustomField1`, developers often use this field for
       * tracking information that doesn't fit into other standard QuickBooks fields.
       * Hidden by default in the QuickBooks UI.
       */
      otherCustomField2: string | null;

      /**
       * Specifies an alternative unit-of-measure set when updating this purchase order
       * line's `unitOfMeasure` field (e.g., "pound" or "kilogram"). This allows you to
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
      overrideUnitOfMeasureSet: Line.OverrideUnitOfMeasureSet | null;

      /**
       * If `account` refers to an Accounts-Payable (A/P) account, `payee` refers to the
       * expense's vendor (not the customer). If `account` refers to any other type of
       * account, `payee` refers to the expense's customer (not the vendor).
       */
      payee: Line.Payee | null;

      /**
       * The quantity of the item associated with this purchase order line. This field
       * cannot be cleared.
       *
       * **NOTE**: Do not use this field if the associated item is a discount item.
       */
      quantity: number | null;

      /**
       * The price per unit for this purchase order line. If both `rate` and `amount` are
       * specified, `rate` will be ignored. If both `quantity` and `amount` are specified
       * but not `rate`, QuickBooks will use them to calculate `rate`. Represented as a
       * decimal string. This field cannot be cleared.
       */
      rate: string | null;

      /**
       * The quantity that has been received against this purchase order line.
       */
      receivedQuantity: number | null;

      /**
       * The sales-tax code for this purchase order line, determining whether it is
       * taxable or non-taxable. If set, this overrides any sales-tax codes defined on
       * the parent transaction or the associated item.
       *
       * Default codes include "Non" (non-taxable) and "Tax" (taxable), but custom codes
       * can also be created in QuickBooks Desktop. If QuickBooks Desktop is not set up
       * to charge sales tax (via the "Do You Charge Sales Tax?" preference), it assigns
       * the default non-taxable sales-tax code configured in the company file to all
       * sales.
       */
      salesTaxCode: Line.SalesTaxCode | null;

      /**
       * The date on which the service for this purchase order line was or will be
       * performed, in ISO 8601 format (YYYY-MM-DD). This is particularly relevant for
       * service items.
       */
      serviceDate: string | null;

      /**
       * The purchase order line's stock keeping unit (SKU), which is sometimes the
       * manufacturer's part number.
       */
      sku: string | null;

      /**
       * The quantity that has not been billed for this purchase order line.
       */
      unbilledQuantity: number | null;

      /**
       * The unit-of-measure used for the `quantity` in this purchase order line. Must be
       * a valid unit within the item's available units of measure.
       */
      unitOfMeasure: string | null;
    }

    export namespace Line {
      /**
       * The purchase order line's class. Classes can be used to categorize objects into
       * meaningful segments, such as department, location, or type of work. In
       * QuickBooks, class tracking is off by default. If a class is specified for the
       * entire parent transaction, it is automatically applied to all purchase order
       * lines unless overridden here, at the transaction line level.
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
       * The specific location (e.g., bin or shelf) within the inventory site where the
       * item associated with this purchase order line is stored.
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
       * The item associated with this purchase order line. This can refer to any good or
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
       * Specifies an alternative unit-of-measure set when updating this purchase order
       * line's `unitOfMeasure` field (e.g., "pound" or "kilogram"). This allows you to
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

      /**
       * If `account` refers to an Accounts-Payable (A/P) account, `payee` refers to the
       * expense's vendor (not the customer). If `account` refers to any other type of
       * account, `payee` refers to the expense's customer (not the vendor).
       */
      export interface Payee {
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
       * The sales-tax code for this purchase order line, determining whether it is
       * taxable or non-taxable. If set, this overrides any sales-tax codes defined on
       * the parent transaction or the associated item.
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
     * Specifies an alternative unit-of-measure set when updating this purchase order
     * line group's `unitOfMeasure` field (e.g., "pound" or "kilogram"). This allows
     * you to select units from a different set than the item's default unit-of-measure
     * set, which remains unchanged on the item itself. The override applies only to
     * this specific line. For example, you can sell an item typically measured in
     * volume units using weight units in a specific transaction by specifying a
     * different unit-of-measure set with this field.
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
     * The unique identifier assigned by QuickBooks to this purchase order line. This
     * ID is unique across all transaction line types.
     */
    id: string;

    /**
     * The monetary amount of this purchase order line, represented as a decimal
     * string. If both `quantity` and `rate` are specified but not `amount`, QuickBooks
     * will use them to calculate `amount`. If `amount`, `rate`, and `quantity` are all
     * unspecified, then QuickBooks will calculate `amount` based on a `quantity` of
     * `1` and the suggested `rate`. This field cannot be cleared.
     */
    amount: string | null;

    /**
     * The purchase order line's class. Classes can be used to categorize objects into
     * meaningful segments, such as department, location, or type of work. In
     * QuickBooks, class tracking is off by default. If a class is specified for the
     * entire parent transaction, it is automatically applied to all purchase order
     * lines unless overridden here, at the transaction line level.
     */
    class: Line.Class | null;

    /**
     * The custom fields that have a value on this purchase order line, for the owners
     * named in the request's `customFieldOwnerIds` (by default, the public custom
     * fields).
     *
     * **NOTE**: To set or clear custom field values, use the purchase order's
     * set-custom-fields endpoint. An update cannot change them, and its response
     * returns this as an empty array even when values exist; retrieve the purchase
     * order to see them.
     */
    customFields: Array<Line.CustomField>;

    /**
     * A description of this purchase order line.
     */
    description: string | null;

    /**
     * The specific location (e.g., bin or shelf) within the inventory site where the
     * item associated with this purchase order line is stored.
     */
    inventorySiteLocation: Line.InventorySiteLocation | null;

    /**
     * Indicates whether this purchase order line has been billed.
     */
    isBilled: boolean | null;

    /**
     * Indicates whether this purchase order line has been manually marked as closed,
     * even if this item has not been received or its sale has not been cancelled. If
     * all the purchase order lines are marked as closed, the purchase order itself is
     * marked as closed as well. You cannot change `isManuallyClosed` to `false` after
     * the purchase order line has been fully received.
     */
    isManuallyClosed: boolean;

    /**
     * The item associated with this purchase order line. This can refer to any good or
     * service that the business buys or sells, including item types such as a service
     * item, inventory item, or special calculation item like a discount item or
     * sales-tax item.
     */
    item: Line.Item | null;

    /**
     * The type of object. This value is always `"qbd_purchase_order_line"`.
     */
    objectType: 'qbd_purchase_order_line';

    /**
     * A built-in custom field for additional information specific to this purchase
     * order line. Unlike the user-defined fields in the `customFields` array, this is
     * a standard QuickBooks field that exists for all purchase order lines for
     * convenience. Developers often use this field for tracking information that
     * doesn't fit into other standard QuickBooks fields. Hidden by default in the
     * QuickBooks UI.
     */
    otherCustomField1: string | null;

    /**
     * A second built-in custom field for additional information specific to this
     * purchase order line. Unlike the user-defined fields in the `customFields` array,
     * this is a standard QuickBooks field that exists for all purchase order lines for
     * convenience. Like `otherCustomField1`, developers often use this field for
     * tracking information that doesn't fit into other standard QuickBooks fields.
     * Hidden by default in the QuickBooks UI.
     */
    otherCustomField2: string | null;

    /**
     * Specifies an alternative unit-of-measure set when updating this purchase order
     * line's `unitOfMeasure` field (e.g., "pound" or "kilogram"). This allows you to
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
    overrideUnitOfMeasureSet: Line.OverrideUnitOfMeasureSet | null;

    /**
     * If `account` refers to an Accounts-Payable (A/P) account, `payee` refers to the
     * expense's vendor (not the customer). If `account` refers to any other type of
     * account, `payee` refers to the expense's customer (not the vendor).
     */
    payee: Line.Payee | null;

    /**
     * The quantity of the item associated with this purchase order line. This field
     * cannot be cleared.
     *
     * **NOTE**: Do not use this field if the associated item is a discount item.
     */
    quantity: number | null;

    /**
     * The price per unit for this purchase order line. If both `rate` and `amount` are
     * specified, `rate` will be ignored. If both `quantity` and `amount` are specified
     * but not `rate`, QuickBooks will use them to calculate `rate`. Represented as a
     * decimal string. This field cannot be cleared.
     */
    rate: string | null;

    /**
     * The quantity that has been received against this purchase order line.
     */
    receivedQuantity: number | null;

    /**
     * The sales-tax code for this purchase order line, determining whether it is
     * taxable or non-taxable. If set, this overrides any sales-tax codes defined on
     * the parent transaction or the associated item.
     *
     * Default codes include "Non" (non-taxable) and "Tax" (taxable), but custom codes
     * can also be created in QuickBooks Desktop. If QuickBooks Desktop is not set up
     * to charge sales tax (via the "Do You Charge Sales Tax?" preference), it assigns
     * the default non-taxable sales-tax code configured in the company file to all
     * sales.
     */
    salesTaxCode: Line.SalesTaxCode | null;

    /**
     * The date on which the service for this purchase order line was or will be
     * performed, in ISO 8601 format (YYYY-MM-DD). This is particularly relevant for
     * service items.
     */
    serviceDate: string | null;

    /**
     * The purchase order line's stock keeping unit (SKU), which is sometimes the
     * manufacturer's part number.
     */
    sku: string | null;

    /**
     * The quantity that has not been billed for this purchase order line.
     */
    unbilledQuantity: number | null;

    /**
     * The unit-of-measure used for the `quantity` in this purchase order line. Must be
     * a valid unit within the item's available units of measure.
     */
    unitOfMeasure: string | null;
  }

  export namespace Line {
    /**
     * The purchase order line's class. Classes can be used to categorize objects into
     * meaningful segments, such as department, location, or type of work. In
     * QuickBooks, class tracking is off by default. If a class is specified for the
     * entire parent transaction, it is automatically applied to all purchase order
     * lines unless overridden here, at the transaction line level.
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
     * The specific location (e.g., bin or shelf) within the inventory site where the
     * item associated with this purchase order line is stored.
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
     * The item associated with this purchase order line. This can refer to any good or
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
     * Specifies an alternative unit-of-measure set when updating this purchase order
     * line's `unitOfMeasure` field (e.g., "pound" or "kilogram"). This allows you to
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

    /**
     * If `account` refers to an Accounts-Payable (A/P) account, `payee` refers to the
     * expense's vendor (not the customer). If `account` refers to any other type of
     * account, `payee` refers to the expense's customer (not the vendor).
     */
    export interface Payee {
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
     * The sales-tax code for this purchase order line, determining whether it is
     * taxable or non-taxable. If set, this overrides any sales-tax codes defined on
     * the parent transaction or the associated item.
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
   * The sales-tax code for this purchase order, determining whether it is taxable or
   * non-taxable. If set, this overrides any sales-tax codes defined on the vendor.
   * This can be overridden on the purchase order's individual lines.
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
   * The purchase order's shipping address.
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
   * The shipping method used for this purchase order, such as standard mail or
   * overnight delivery.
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
   * The customer, vendor, employee, or other entity to whom this purchase order is
   * to be shipped.
   */
  export interface ShipToEntity {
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
   * The purchase order's payment terms, defining when payment is due and any
   * applicable discounts.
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

  /**
   * The vendor who sent this purchase order for goods or services purchased.
   */
  export interface Vendor {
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
   * The address of the vendor who sent this purchase order.
   */
  export interface VendorAddress {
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
}

export interface PurchaseOrderDeleteResponse {
  /**
   * The QuickBooks-assigned unique identifier of the deleted purchase order.
   */
  id: string;

  /**
   * Indicates whether the purchase order was deleted.
   */
  deleted: boolean;

  /**
   * The type of object. This value is always `"qbd_purchase_order"`.
   */
  objectType: 'qbd_purchase_order';

  /**
   * The case-sensitive user-defined reference number of the deleted purchase order.
   */
  refNumber: string | null;
}

export interface PurchaseOrderCreateParams {
  /**
   * Body param: The date of this purchase order, in ISO 8601 format (YYYY-MM-DD).
   */
  transactionDate: string;

  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Body param: The purchase order's class. Classes can be used to categorize
   * objects into meaningful segments, such as department, location, or type of work.
   * In QuickBooks, class tracking is off by default. A class defined here is
   * automatically used in this purchase order's line items unless overridden at the
   * line item level.
   */
  classId?: string;

  /**
   * Body param: The predefined template in QuickBooks that determines the layout and
   * formatting for this purchase order when printed or displayed.
   */
  documentTemplateId?: string;

  /**
   * Body param: The date by which this purchase order must be paid, in ISO 8601
   * format (YYYY-MM-DD).
   */
  dueDate?: string;

  /**
   * Body param: The market exchange rate between this purchase order's currency and
   * the home currency in QuickBooks at the time of this transaction. Represented as
   * a decimal value (e.g., 1.2345 for 1 EUR = 1.2345 USD if USD is the home
   * currency).
   */
  exchangeRate?: number;

  /**
   * Body param: The date on which shipment of this purchase order is expected to be
   * completed, in ISO 8601 format (YYYY-MM-DD).
   */
  expectedDate?: string;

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
   * Body param: The site location where inventory for the item associated with this
   * purchase order is stored.
   */
  inventorySiteId?: string;

  /**
   * Body param: Indicates whether this purchase order is included in the queue of
   * documents for QuickBooks to email to the customer.
   */
  isQueuedForEmail?: boolean;

  /**
   * Body param: Indicates whether this purchase order is included in the queue of
   * documents for QuickBooks to print.
   */
  isQueuedForPrint?: boolean;

  /**
   * Body param: The purchase order's line item groups, each representing a
   * predefined set of related items.
   *
   * **IMPORTANT**: You must specify `lines`, `lineGroups`, or both when creating a
   * purchase order.
   */
  lineGroups?: Array<PurchaseOrderCreateParams.LineGroup>;

  /**
   * Body param: Use this array to choose where line items and groups appear on the
   * purchase order. `lineOrder` lists one value for each row, from top to bottom.
   * `line` means the next row in `lines`. `line_group` means the next row in
   * `lineGroups`.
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
   * Body param: The purchase order's line items, each representing a single product
   * or service ordered.
   *
   * **IMPORTANT**: You must specify `lines`, `lineGroups`, or both when creating a
   * purchase order.
   */
  lines?: Array<PurchaseOrderCreateParams.Line>;

  /**
   * Body param: A memo or note for this purchase order that appears in reports, but
   * not on the purchase order.
   *
   * Maximum length: 4095 characters.
   */
  memo?: string;

  /**
   * Body param: A built-in custom field for additional information specific to this
   * purchase order. Unlike the user-defined fields in the `customFields` array, this
   * is a standard QuickBooks field that exists for all purchase orders for
   * convenience. Developers often use this field for tracking information that
   * doesn't fit into other standard QuickBooks fields. Hidden by default in the
   * QuickBooks UI.
   *
   * Maximum length: 25 characters.
   */
  otherCustomField1?: string;

  /**
   * Body param: A second built-in custom field for additional information specific
   * to this purchase order. Unlike the user-defined fields in the `customFields`
   * array, this is a standard QuickBooks field that exists for all purchase orders
   * for convenience. Like `otherCustomField1`, developers often use this field for
   * tracking information that doesn't fit into other standard QuickBooks fields.
   * Hidden by default in the QuickBooks UI.
   *
   * Maximum length: 29 characters.
   */
  otherCustomField2?: string;

  /**
   * Body param: The case-sensitive user-defined reference number for this purchase
   * order, which can be used to identify the transaction in QuickBooks. This value
   * is not required to be unique and can be arbitrarily changed by the QuickBooks
   * user. When left blank in this create request, this field will be left blank in
   * QuickBooks (i.e., it does _not_ auto-increment).
   *
   * Maximum length: 11 characters.
   */
  refNumber?: string;

  /**
   * Body param: The sales-tax code for this purchase order, determining whether it
   * is taxable or non-taxable. If set, this overrides any sales-tax codes defined on
   * the vendor. This can be overridden on the purchase order's individual lines.
   *
   * Default codes include "Non" (non-taxable) and "Tax" (taxable), but custom codes
   * can also be created in QuickBooks Desktop. If QuickBooks Desktop is not set up
   * to charge sales tax (via the "Do You Charge Sales Tax?" preference), it assigns
   * the default non-taxable sales-tax code configured in the company file to all
   * sales.
   */
  salesTaxCodeId?: string;

  /**
   * Body param: The origin location from where the product associated with this
   * purchase order is shipped. This is the point at which ownership and liability
   * for goods transfer from seller to buyer. Internally, QuickBooks uses the term
   * "FOB" for this field, which stands for "freight on board". This field is
   * informational and has no accounting implications.
   *
   * Maximum length: 13 characters.
   */
  shipmentOrigin?: string;

  /**
   * Body param: The purchase order's shipping address.
   */
  shippingAddress?: PurchaseOrderCreateParams.ShippingAddress;

  /**
   * Body param: The shipping method used for this purchase order, such as standard
   * mail or overnight delivery.
   */
  shippingMethodId?: string;

  /**
   * Body param: The customer, vendor, employee, or other entity to whom this
   * purchase order is to be shipped.
   */
  shipToEntityId?: string;

  /**
   * Body param: The purchase order's payment terms, defining when payment is due and
   * any applicable discounts.
   */
  termsId?: string;

  /**
   * Body param: The address of the vendor who sent this purchase order.
   */
  vendorAddress?: PurchaseOrderCreateParams.VendorAddress;

  /**
   * Body param: The vendor who sent this purchase order for goods or services
   * purchased.
   */
  vendorId?: string;

  /**
   * Body param: A message to be printed on this purchase order for the vendor to
   * read.
   *
   * Maximum length: 99 characters.
   */
  vendorMessage?: string;
}

export namespace PurchaseOrderCreateParams {
  export interface LineGroup {
    /**
     * The purchase order line group's item group, representing a predefined set of
     * items bundled because they are commonly purchased together or grouped for faster
     * entry.
     */
    itemGroupId: string;

    /**
     * The custom field values to set on this purchase order line group when it is
     * created. To change them afterward, use the purchase order's set-custom-fields
     * endpoint.
     */
    customFields?: Array<LineGroup.CustomField>;

    /**
     * The specific location (e.g., bin or shelf) within the inventory site where the
     * item group associated with this purchase order line group is stored.
     */
    inventorySiteLocationId?: string;

    /**
     * The quantity of the item group associated with this purchase order line group.
     * This field cannot be cleared.
     *
     * **NOTE**: Do not use this field if the associated item group is a discount item
     * group.
     */
    quantity?: number;

    /**
     * The date on which the service for this purchase order line group was or will be
     * performed, in ISO 8601 format (YYYY-MM-DD). This is particularly relevant for
     * service items.
     */
    serviceDate?: string;

    /**
     * The unit-of-measure used for the `quantity` in this purchase order line group.
     * Must be a valid unit within the item's available units of measure.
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
     * The monetary amount of this purchase order line, represented as a decimal
     * string. If both `quantity` and `rate` are specified but not `amount`, QuickBooks
     * will use them to calculate `amount`. If `amount`, `rate`, and `quantity` are all
     * unspecified, then QuickBooks will calculate `amount` based on a `quantity` of
     * `1` and the suggested `rate`. This field cannot be cleared.
     *
     * Decimal string format: exactly 2 decimal places when cents are included and up
     * to 13 digits before the decimal point (for example, "123.45").
     */
    amount?: string;

    /**
     * The purchase order line's class. Classes can be used to categorize objects into
     * meaningful segments, such as department, location, or type of work. In
     * QuickBooks, class tracking is off by default. If a class is specified for the
     * entire parent transaction, it is automatically applied to all purchase order
     * lines unless overridden here, at the transaction line level.
     */
    classId?: string;

    /**
     * The custom field values to set on this purchase order line when it is created.
     * To change them afterward, use the purchase order's set-custom-fields endpoint.
     */
    customFields?: Array<Line.CustomField>;

    /**
     * A description of this purchase order line.
     *
     * Maximum length: 4095 characters.
     */
    description?: string;

    /**
     * The specific location (e.g., bin or shelf) within the inventory site where the
     * item associated with this purchase order line is stored.
     */
    inventorySiteLocationId?: string;

    /**
     * The item associated with this purchase order line. This can refer to any good or
     * service that the business buys or sells, including item types such as a service
     * item, inventory item, or special calculation item like a discount item or
     * sales-tax item.
     */
    itemId?: string;

    /**
     * A built-in custom field for additional information specific to this purchase
     * order line. Unlike the user-defined fields in the `customFields` array, this is
     * a standard QuickBooks field that exists for all purchase order lines for
     * convenience. Developers often use this field for tracking information that
     * doesn't fit into other standard QuickBooks fields. Hidden by default in the
     * QuickBooks UI.
     *
     * Maximum length: 29 characters.
     */
    otherCustomField1?: string;

    /**
     * A second built-in custom field for additional information specific to this
     * purchase order line. Unlike the user-defined fields in the `customFields` array,
     * this is a standard QuickBooks field that exists for all purchase order lines for
     * convenience. Like `otherCustomField1`, developers often use this field for
     * tracking information that doesn't fit into other standard QuickBooks fields.
     * Hidden by default in the QuickBooks UI.
     *
     * Maximum length: 29 characters.
     */
    otherCustomField2?: string;

    /**
     * The account to use for this purchase order line, overriding the default account
     * associated with the item.
     */
    overrideItemAccountId?: string;

    /**
     * If `account` refers to an Accounts-Payable (A/P) account, `payee` refers to the
     * expense's vendor (not the customer). If `account` refers to any other type of
     * account, `payee` refers to the expense's customer (not the vendor).
     */
    payeeId?: string;

    /**
     * The quantity of the item associated with this purchase order line. This field
     * cannot be cleared.
     *
     * **NOTE**: Do not use this field if the associated item is a discount item.
     */
    quantity?: number;

    /**
     * The price per unit for this purchase order line. If both `rate` and `amount` are
     * specified, `rate` will be ignored. If both `quantity` and `amount` are specified
     * but not `rate`, QuickBooks will use them to calculate `rate`. Represented as a
     * decimal string. This field cannot be cleared.
     *
     * Decimal string format: up to 5 decimal places and up to 10 digits before the
     * decimal point (for example, "123.45").
     */
    rate?: string;

    /**
     * The sales-tax code for this purchase order line, determining whether it is
     * taxable or non-taxable. If set, this overrides any sales-tax codes defined on
     * the parent transaction or the associated item.
     *
     * Default codes include "Non" (non-taxable) and "Tax" (taxable), but custom codes
     * can also be created in QuickBooks Desktop. If QuickBooks Desktop is not set up
     * to charge sales tax (via the "Do You Charge Sales Tax?" preference), it assigns
     * the default non-taxable sales-tax code configured in the company file to all
     * sales.
     */
    salesTaxCodeId?: string;

    /**
     * The date on which the service for this purchase order line was or will be
     * performed, in ISO 8601 format (YYYY-MM-DD). This is particularly relevant for
     * service items.
     */
    serviceDate?: string;

    /**
     * The purchase order line's stock keeping unit (SKU), which is sometimes the
     * manufacturer's part number.
     *
     * Maximum length: 31 characters.
     */
    sku?: string;

    /**
     * The unit-of-measure used for the `quantity` in this purchase order line. Must be
     * a valid unit within the item's available units of measure.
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
   * The purchase order's shipping address.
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

  /**
   * The address of the vendor who sent this purchase order.
   */
  export interface VendorAddress {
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

export interface PurchaseOrderRetrieveParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: The owners whose custom fields to return on purchase orders.
   * Defaults to `["0"]`, the public custom fields people create and see in
   * QuickBooks. For an application's private custom fields, list its owner ID, a
   * GUID in braces. Only listed owners are returned, so keep `"0"` for the public
   * ones. QuickBooks rejects the whole request if a listed private owner has no
   * custom fields for purchase orders.
   */
  customFieldOwnerIds?: Array<string>;
}

export interface PurchaseOrderUpdateParams {
  /**
   * Body param: The current QuickBooks-assigned revision number of the purchase
   * order object you are updating, which you can get by fetching the object first.
   * Provide the most recent `revisionNumber` to ensure you're working with the
   * latest data; otherwise, the update will return an error.
   */
  revisionNumber: string;

  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Body param: The purchase order's class. Classes can be used to categorize
   * objects into meaningful segments, such as department, location, or type of work.
   * In QuickBooks, class tracking is off by default. A class defined here is
   * automatically used in this purchase order's line items unless overridden at the
   * line item level.
   */
  classId?: string;

  /**
   * Body param: The predefined template in QuickBooks that determines the layout and
   * formatting for this purchase order when printed or displayed.
   */
  documentTemplateId?: string;

  /**
   * Body param: The date by which this purchase order must be paid, in ISO 8601
   * format (YYYY-MM-DD).
   */
  dueDate?: string;

  /**
   * Body param: The market exchange rate between this purchase order's currency and
   * the home currency in QuickBooks at the time of this transaction. Represented as
   * a decimal value (e.g., 1.2345 for 1 EUR = 1.2345 USD if USD is the home
   * currency).
   */
  exchangeRate?: number;

  /**
   * Body param: The date on which shipment of this purchase order is expected to be
   * completed, in ISO 8601 format (YYYY-MM-DD).
   */
  expectedDate?: string;

  /**
   * Body param: The site location where inventory for the item associated with this
   * purchase order is stored.
   */
  inventorySiteId?: string;

  /**
   * Body param: Indicates whether this purchase order has been manually marked as
   * closed, even if all items have not been received or the sale has not been
   * cancelled. Once the purchase order is marked as closed, all of its line items
   * become closed as well. You cannot change `isManuallyClosed` to `false` after the
   * purchase order has been fully received.
   */
  isManuallyClosed?: boolean;

  /**
   * Body param: Indicates whether this purchase order is included in the queue of
   * documents for QuickBooks to email to the customer.
   */
  isQueuedForEmail?: boolean;

  /**
   * Body param: Indicates whether this purchase order is included in the queue of
   * documents for QuickBooks to print.
   */
  isQueuedForPrint?: boolean;

  /**
   * Body param: The purchase order's line item groups, each representing a
   * predefined set of related items.
   *
   * **IMPORTANT**:
   *
   * 1. The purchase order's line item groups (`lineGroups`) and line items (`lines`)
   *    share one list. If you include either array in your update, QuickBooks
   *    Desktop removes every entry in that list whose `id` you omit. **Sending
   *    `lineGroups` without `lines` removes all existing line items.** To keep a
   *    line or group unchanged, include an object with just its `id` in the
   *    corresponding array. You do not need to list the lines inside an unchanged
   *    group.
   *
   * 2. To add a new line item group, include it here with the `id` field set to
   *    `-1`.
   *
   * 3. To leave the entire list unchanged, omit both `lineGroups` and `lines`.
   */
  lineGroups?: Array<PurchaseOrderUpdateParams.LineGroup>;

  /**
   * Body param: Use this array to choose where new line items and groups appear on
   * the purchase order. `lineOrder` lists one value per row you keep or add, from
   * top to bottom. `line` means the next row in `lines`. `line_group` means the next
   * row in `lineGroups`.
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
   * Body param: The purchase order's line items, each representing a single product
   * or service ordered.
   *
   * **IMPORTANT**:
   *
   * 1. The purchase order's line items (`lines`) and line item groups (`lineGroups`)
   *    share one list. If you include either array in your update, QuickBooks
   *    Desktop removes every entry in that list whose `id` you omit. **Sending
   *    `lines` without `lineGroups` removes all existing line item groups.** To keep
   *    a line or group unchanged, include an object with just its `id` in the
   *    corresponding array. You do not need to list the lines inside an unchanged
   *    group.
   *
   * 2. To add a new line item, include it here with the `id` field set to `-1`.
   *
   * 3. To leave the entire list unchanged, omit both `lines` and `lineGroups`.
   */
  lines?: Array<PurchaseOrderUpdateParams.Line>;

  /**
   * Body param: A memo or note for this purchase order that appears in reports, but
   * not on the purchase order.
   *
   * Maximum length: 4095 characters.
   */
  memo?: string;

  /**
   * Body param: A built-in custom field for additional information specific to this
   * purchase order. Unlike the user-defined fields in the `customFields` array, this
   * is a standard QuickBooks field that exists for all purchase orders for
   * convenience. Developers often use this field for tracking information that
   * doesn't fit into other standard QuickBooks fields. Hidden by default in the
   * QuickBooks UI.
   *
   * Maximum length: 25 characters.
   */
  otherCustomField1?: string;

  /**
   * Body param: A second built-in custom field for additional information specific
   * to this purchase order. Unlike the user-defined fields in the `customFields`
   * array, this is a standard QuickBooks field that exists for all purchase orders
   * for convenience. Like `otherCustomField1`, developers often use this field for
   * tracking information that doesn't fit into other standard QuickBooks fields.
   * Hidden by default in the QuickBooks UI.
   *
   * Maximum length: 29 characters.
   */
  otherCustomField2?: string;

  /**
   * Body param: The case-sensitive user-defined reference number for this purchase
   * order, which can be used to identify the transaction in QuickBooks. This value
   * is not required to be unique and can be arbitrarily changed by the QuickBooks
   * user.
   *
   * Maximum length: 11 characters.
   */
  refNumber?: string;

  /**
   * Body param: The sales-tax code for this purchase order, determining whether it
   * is taxable or non-taxable. If set, this overrides any sales-tax codes defined on
   * the vendor. This can be overridden on the purchase order's individual lines.
   *
   * Default codes include "Non" (non-taxable) and "Tax" (taxable), but custom codes
   * can also be created in QuickBooks Desktop. If QuickBooks Desktop is not set up
   * to charge sales tax (via the "Do You Charge Sales Tax?" preference), it assigns
   * the default non-taxable sales-tax code configured in the company file to all
   * sales.
   */
  salesTaxCodeId?: string;

  /**
   * Body param: The origin location from where the product associated with this
   * purchase order is shipped. This is the point at which ownership and liability
   * for goods transfer from seller to buyer. Internally, QuickBooks uses the term
   * "FOB" for this field, which stands for "freight on board". This field is
   * informational and has no accounting implications.
   *
   * Maximum length: 13 characters.
   */
  shipmentOrigin?: string;

  /**
   * Body param: The purchase order's shipping address.
   *
   * **NOTE**: Address fields you omit keep their stored values; send a field as an
   * empty string to clear it.
   */
  shippingAddress?: PurchaseOrderUpdateParams.ShippingAddress;

  /**
   * Body param: The shipping method used for this purchase order, such as standard
   * mail or overnight delivery.
   */
  shippingMethodId?: string;

  /**
   * Body param: The customer, vendor, employee, or other entity to whom this
   * purchase order is to be shipped.
   */
  shipToEntityId?: string;

  /**
   * Body param: The purchase order's payment terms, defining when payment is due and
   * any applicable discounts.
   */
  termsId?: string;

  /**
   * Body param: The date of this purchase order, in ISO 8601 format (YYYY-MM-DD).
   */
  transactionDate?: string;

  /**
   * Body param: The address of the vendor who sent this purchase order.
   *
   * **NOTE**: Address fields you omit keep their stored values; send a field as an
   * empty string to clear it.
   */
  vendorAddress?: PurchaseOrderUpdateParams.VendorAddress;

  /**
   * Body param: The vendor who sent this purchase order for goods or services
   * purchased.
   */
  vendorId?: string;

  /**
   * Body param: A message to be printed on this purchase order for the vendor to
   * read.
   *
   * Maximum length: 99 characters.
   */
  vendorMessage?: string;
}

export namespace PurchaseOrderUpdateParams {
  export interface LineGroup {
    /**
     * The QuickBooks-assigned unique identifier of an existing purchase order line
     * group you wish to retain or update.
     *
     * **IMPORTANT**: Set this field to `-1` for new purchase order line groups you
     * wish to add.
     */
    id: string;

    /**
     * The purchase order line group's item group, representing a predefined set of
     * items bundled because they are commonly purchased together or grouped for faster
     * entry.
     */
    itemGroupId?: string;

    /**
     * The purchase order line group's line items, each representing a single product
     * or service ordered.
     *
     * **IMPORTANT**:
     *
     * 1. Including this array in your update request will **REPLACE** all existing
     *    line items for the purchase order line group with this array. To keep any
     *    existing line items, you must include them in this array even if they have
     *    not changed. **Any line items not included will be removed.**
     *
     * 2. To add a new line item, include it here with the `id` field set to `-1`.
     *
     * 3. If you do not wish to modify any line items, omit this field entirely to keep
     *    them unchanged.
     */
    lines?: Array<LineGroup.Line>;

    /**
     * Specifies an alternative unit-of-measure set when updating this purchase order
     * line group's `unitOfMeasure` field (e.g., "pound" or "kilogram"). This allows
     * you to select units from a different set than the item's default unit-of-measure
     * set, which remains unchanged on the item itself. The override applies only to
     * this specific line. For example, you can sell an item typically measured in
     * volume units using weight units in a specific transaction by specifying a
     * different unit-of-measure set with this field.
     *
     * **IMPORTANT**: Right after QuickBooks Desktop launches, it can briefly report an
     * alternate `id` for a unit-of-measure set, so match on `fullName` when joining to
     * the unit-of-measure sets list.
     */
    overrideUnitOfMeasureSetId?: string;

    /**
     * The quantity of the item group associated with this purchase order line group.
     * This field cannot be cleared.
     *
     * **NOTE**: Do not use this field if the associated item group is a discount item
     * group.
     */
    quantity?: number;

    /**
     * The unit-of-measure used for the `quantity` in this purchase order line group.
     * Must be a valid unit within the item's available units of measure.
     *
     * Maximum length: 31 characters.
     */
    unitOfMeasure?: string;
  }

  export namespace LineGroup {
    export interface Line {
      /**
       * The QuickBooks-assigned unique identifier of an existing purchase order line you
       * wish to retain or update.
       *
       * **IMPORTANT**: Set this field to `-1` for new purchase order lines you wish to
       * add.
       */
      id: string;

      /**
       * The monetary amount of this purchase order line, represented as a decimal
       * string. If both `quantity` and `rate` are specified but not `amount`, QuickBooks
       * will use them to calculate `amount`. If `amount`, `rate`, and `quantity` are all
       * unspecified, then QuickBooks will calculate `amount` based on a `quantity` of
       * `1` and the suggested `rate`. This field cannot be cleared.
       *
       * Decimal string format: exactly 2 decimal places when cents are included and up
       * to 13 digits before the decimal point (for example, "123.45").
       */
      amount?: string;

      /**
       * The purchase order line's class. Classes can be used to categorize objects into
       * meaningful segments, such as department, location, or type of work. In
       * QuickBooks, class tracking is off by default. If a class is specified for the
       * entire parent transaction, it is automatically applied to all purchase order
       * lines unless overridden here, at the transaction line level.
       */
      classId?: string;

      /**
       * A description of this purchase order line.
       *
       * Maximum length: 4095 characters.
       */
      description?: string;

      /**
       * The specific location (e.g., bin or shelf) within the inventory site where the
       * item associated with this purchase order line is stored.
       */
      inventorySiteLocationId?: string;

      /**
       * Indicates whether this purchase order line has been manually marked as closed,
       * even if this item has not been received or its sale has not been cancelled. If
       * all the purchase order lines are marked as closed, the purchase order itself is
       * marked as closed as well. You cannot change `isManuallyClosed` to `false` after
       * the purchase order line has been fully received.
       */
      isManuallyClosed?: boolean;

      /**
       * The item associated with this purchase order line. This can refer to any good or
       * service that the business buys or sells, including item types such as a service
       * item, inventory item, or special calculation item like a discount item or
       * sales-tax item.
       */
      itemId?: string;

      /**
       * A built-in custom field for additional information specific to this purchase
       * order line. Unlike the user-defined fields in the `customFields` array, this is
       * a standard QuickBooks field that exists for all purchase order lines for
       * convenience. Developers often use this field for tracking information that
       * doesn't fit into other standard QuickBooks fields. Hidden by default in the
       * QuickBooks UI.
       *
       * Maximum length: 29 characters.
       */
      otherCustomField1?: string;

      /**
       * A second built-in custom field for additional information specific to this
       * purchase order line. Unlike the user-defined fields in the `customFields` array,
       * this is a standard QuickBooks field that exists for all purchase order lines for
       * convenience. Like `otherCustomField1`, developers often use this field for
       * tracking information that doesn't fit into other standard QuickBooks fields.
       * Hidden by default in the QuickBooks UI.
       *
       * Maximum length: 29 characters.
       */
      otherCustomField2?: string;

      /**
       * The account to use for this purchase order line, overriding the default account
       * associated with the item.
       */
      overrideItemAccountId?: string;

      /**
       * Specifies an alternative unit-of-measure set when updating this purchase order
       * line's `unitOfMeasure` field (e.g., "pound" or "kilogram"). This allows you to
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
       * If `account` refers to an Accounts-Payable (A/P) account, `payee` refers to the
       * expense's vendor (not the customer). If `account` refers to any other type of
       * account, `payee` refers to the expense's customer (not the vendor).
       */
      payeeId?: string;

      /**
       * The quantity of the item associated with this purchase order line. This field
       * cannot be cleared.
       *
       * **NOTE**: Do not use this field if the associated item is a discount item.
       */
      quantity?: number;

      /**
       * The price per unit for this purchase order line. If both `rate` and `amount` are
       * specified, `rate` will be ignored. If both `quantity` and `amount` are specified
       * but not `rate`, QuickBooks will use them to calculate `rate`. Represented as a
       * decimal string. This field cannot be cleared.
       *
       * Decimal string format: up to 5 decimal places and up to 10 digits before the
       * decimal point (for example, "123.45").
       */
      rate?: string;

      /**
       * The sales-tax code for this purchase order line, determining whether it is
       * taxable or non-taxable. If set, this overrides any sales-tax codes defined on
       * the parent transaction or the associated item.
       *
       * Default codes include "Non" (non-taxable) and "Tax" (taxable), but custom codes
       * can also be created in QuickBooks Desktop. If QuickBooks Desktop is not set up
       * to charge sales tax (via the "Do You Charge Sales Tax?" preference), it assigns
       * the default non-taxable sales-tax code configured in the company file to all
       * sales.
       */
      salesTaxCodeId?: string;

      /**
       * The date on which the service for this purchase order line was or will be
       * performed, in ISO 8601 format (YYYY-MM-DD). This is particularly relevant for
       * service items.
       */
      serviceDate?: string;

      /**
       * The purchase order line's stock keeping unit (SKU), which is sometimes the
       * manufacturer's part number.
       *
       * Maximum length: 31 characters.
       */
      sku?: string;

      /**
       * The unit-of-measure used for the `quantity` in this purchase order line. Must be
       * a valid unit within the item's available units of measure.
       *
       * Maximum length: 31 characters.
       */
      unitOfMeasure?: string;
    }
  }

  export interface Line {
    /**
     * The QuickBooks-assigned unique identifier of an existing purchase order line you
     * wish to retain or update.
     *
     * **IMPORTANT**: Set this field to `-1` for new purchase order lines you wish to
     * add.
     */
    id: string;

    /**
     * The monetary amount of this purchase order line, represented as a decimal
     * string. If both `quantity` and `rate` are specified but not `amount`, QuickBooks
     * will use them to calculate `amount`. If `amount`, `rate`, and `quantity` are all
     * unspecified, then QuickBooks will calculate `amount` based on a `quantity` of
     * `1` and the suggested `rate`. This field cannot be cleared.
     *
     * Decimal string format: exactly 2 decimal places when cents are included and up
     * to 13 digits before the decimal point (for example, "123.45").
     */
    amount?: string;

    /**
     * The purchase order line's class. Classes can be used to categorize objects into
     * meaningful segments, such as department, location, or type of work. In
     * QuickBooks, class tracking is off by default. If a class is specified for the
     * entire parent transaction, it is automatically applied to all purchase order
     * lines unless overridden here, at the transaction line level.
     */
    classId?: string;

    /**
     * A description of this purchase order line.
     *
     * Maximum length: 4095 characters.
     */
    description?: string;

    /**
     * The specific location (e.g., bin or shelf) within the inventory site where the
     * item associated with this purchase order line is stored.
     */
    inventorySiteLocationId?: string;

    /**
     * Indicates whether this purchase order line has been manually marked as closed,
     * even if this item has not been received or its sale has not been cancelled. If
     * all the purchase order lines are marked as closed, the purchase order itself is
     * marked as closed as well. You cannot change `isManuallyClosed` to `false` after
     * the purchase order line has been fully received.
     */
    isManuallyClosed?: boolean;

    /**
     * The item associated with this purchase order line. This can refer to any good or
     * service that the business buys or sells, including item types such as a service
     * item, inventory item, or special calculation item like a discount item or
     * sales-tax item.
     */
    itemId?: string;

    /**
     * A built-in custom field for additional information specific to this purchase
     * order line. Unlike the user-defined fields in the `customFields` array, this is
     * a standard QuickBooks field that exists for all purchase order lines for
     * convenience. Developers often use this field for tracking information that
     * doesn't fit into other standard QuickBooks fields. Hidden by default in the
     * QuickBooks UI.
     *
     * Maximum length: 29 characters.
     */
    otherCustomField1?: string;

    /**
     * A second built-in custom field for additional information specific to this
     * purchase order line. Unlike the user-defined fields in the `customFields` array,
     * this is a standard QuickBooks field that exists for all purchase order lines for
     * convenience. Like `otherCustomField1`, developers often use this field for
     * tracking information that doesn't fit into other standard QuickBooks fields.
     * Hidden by default in the QuickBooks UI.
     *
     * Maximum length: 29 characters.
     */
    otherCustomField2?: string;

    /**
     * The account to use for this purchase order line, overriding the default account
     * associated with the item.
     */
    overrideItemAccountId?: string;

    /**
     * Specifies an alternative unit-of-measure set when updating this purchase order
     * line's `unitOfMeasure` field (e.g., "pound" or "kilogram"). This allows you to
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
     * If `account` refers to an Accounts-Payable (A/P) account, `payee` refers to the
     * expense's vendor (not the customer). If `account` refers to any other type of
     * account, `payee` refers to the expense's customer (not the vendor).
     */
    payeeId?: string;

    /**
     * The quantity of the item associated with this purchase order line. This field
     * cannot be cleared.
     *
     * **NOTE**: Do not use this field if the associated item is a discount item.
     */
    quantity?: number;

    /**
     * The price per unit for this purchase order line. If both `rate` and `amount` are
     * specified, `rate` will be ignored. If both `quantity` and `amount` are specified
     * but not `rate`, QuickBooks will use them to calculate `rate`. Represented as a
     * decimal string. This field cannot be cleared.
     *
     * Decimal string format: up to 5 decimal places and up to 10 digits before the
     * decimal point (for example, "123.45").
     */
    rate?: string;

    /**
     * The sales-tax code for this purchase order line, determining whether it is
     * taxable or non-taxable. If set, this overrides any sales-tax codes defined on
     * the parent transaction or the associated item.
     *
     * Default codes include "Non" (non-taxable) and "Tax" (taxable), but custom codes
     * can also be created in QuickBooks Desktop. If QuickBooks Desktop is not set up
     * to charge sales tax (via the "Do You Charge Sales Tax?" preference), it assigns
     * the default non-taxable sales-tax code configured in the company file to all
     * sales.
     */
    salesTaxCodeId?: string;

    /**
     * The date on which the service for this purchase order line was or will be
     * performed, in ISO 8601 format (YYYY-MM-DD). This is particularly relevant for
     * service items.
     */
    serviceDate?: string;

    /**
     * The purchase order line's stock keeping unit (SKU), which is sometimes the
     * manufacturer's part number.
     *
     * Maximum length: 31 characters.
     */
    sku?: string;

    /**
     * The unit-of-measure used for the `quantity` in this purchase order line. Must be
     * a valid unit within the item's available units of measure.
     *
     * Maximum length: 31 characters.
     */
    unitOfMeasure?: string;
  }

  /**
   * The purchase order's shipping address.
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

  /**
   * The address of the vendor who sent this purchase order.
   *
   * **NOTE**: Address fields you omit keep their stored values; send a field as an
   * empty string to clear it.
   */
  export interface VendorAddress {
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

export interface PurchaseOrderListParams extends CursorPageParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: Filter for purchase orders associated with these accounts.
   */
  accountIds?: Array<string>;

  /**
   * Query param: Filter for purchase orders in these currencies.
   */
  currencyIds?: Array<string>;

  /**
   * Query param: The owners whose custom fields to return on purchase orders.
   * Defaults to `["0"]`, the public custom fields people create and see in
   * QuickBooks. For an application's private custom fields, list its owner ID, a
   * GUID in braces. Only listed owners are returned, so keep `"0"` for the public
   * ones. QuickBooks rejects the whole request if a listed private owner has no
   * custom fields for purchase orders.
   */
  customFieldOwnerIds?: Array<string>;

  /**
   * Query param: Filter for specific purchase orders by their QuickBooks-assigned
   * unique identifier(s).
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
   * `false`. For example, a payment linked to the corresponding purchase order.
   */
  includeLinkedTransactions?: boolean;

  /**
   * Query param: Filter for purchase orders whose `refNumber` contains this
   * substring.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberStartsWith`
   * or `refNumberEndsWith`.
   */
  refNumberContains?: string;

  /**
   * Query param: Filter for purchase orders whose `refNumber` ends with this
   * substring.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberContains` or
   * `refNumberStartsWith`.
   */
  refNumberEndsWith?: string;

  /**
   * Query param: Filter for purchase orders whose `refNumber` is greater than or
   * equal to this value. If omitted, the range will begin with the first number of
   * the list. Uses a numerical comparison for values that contain only digits;
   * otherwise, uses a lexicographical comparison.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberContains`,
   * `refNumberStartsWith`, or `refNumberEndsWith`.
   */
  refNumberFrom?: string;

  /**
   * Query param: Filter for specific purchase orders by their ref-number(s),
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
   * Query param: Filter for purchase orders whose `refNumber` starts with this
   * substring.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberContains` or
   * `refNumberEndsWith`.
   */
  refNumberStartsWith?: string;

  /**
   * Query param: Filter for purchase orders whose `refNumber` is less than or equal
   * to this value. If omitted, the range will end with the last number of the list.
   * Uses a numerical comparison for values that contain only digits; otherwise, uses
   * a lexicographical comparison.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberContains`,
   * `refNumberStartsWith`, or `refNumberEndsWith`.
   */
  refNumberTo?: string;

  /**
   * Query param: Filter for purchase orders whose `date` field is on or after this
   * date, in ISO 8601 format (YYYY-MM-DD).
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
   * Query param: Filter for purchase orders whose `date` field is on or before this
   * date, in ISO 8601 format (YYYY-MM-DD).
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
   * Query param: Filter for purchase orders updated on or after this date/time.
   * Accepts the following ISO 8601 formats:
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
   * Query param: Filter for purchase orders updated on or before this date/time.
   * Accepts the following ISO 8601 formats:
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

  /**
   * Query param: Filter for purchase orders sent to these vendors.
   */
  vendorIds?: Array<string>;
}

export interface PurchaseOrderDeleteParams {
  /**
   * The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;
}

export interface PurchaseOrderCountParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: Filter for purchase orders associated with these accounts.
   */
  accountIds?: Array<string>;

  /**
   * Query param: Filter for purchase orders in these currencies.
   */
  currencyIds?: Array<string>;

  /**
   * Query param: Filter for purchase orders whose `refNumber` contains this
   * substring.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberStartsWith`
   * or `refNumberEndsWith`.
   */
  refNumberContains?: string;

  /**
   * Query param: Filter for purchase orders whose `refNumber` ends with this
   * substring.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberContains` or
   * `refNumberStartsWith`.
   */
  refNumberEndsWith?: string;

  /**
   * Query param: Filter for purchase orders whose `refNumber` is greater than or
   * equal to this value. If omitted, the range will begin with the first number of
   * the list. Uses a numerical comparison for values that contain only digits;
   * otherwise, uses a lexicographical comparison.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberContains`,
   * `refNumberStartsWith`, or `refNumberEndsWith`.
   */
  refNumberFrom?: string;

  /**
   * Query param: Filter for purchase orders whose `refNumber` starts with this
   * substring.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberContains` or
   * `refNumberEndsWith`.
   */
  refNumberStartsWith?: string;

  /**
   * Query param: Filter for purchase orders whose `refNumber` is less than or equal
   * to this value. If omitted, the range will end with the last number of the list.
   * Uses a numerical comparison for values that contain only digits; otherwise, uses
   * a lexicographical comparison.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberContains`,
   * `refNumberStartsWith`, or `refNumberEndsWith`.
   */
  refNumberTo?: string;

  /**
   * Query param: Filter for purchase orders whose `date` field is on or after this
   * date, in ISO 8601 format (YYYY-MM-DD).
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
   * Query param: Filter for purchase orders whose `date` field is on or before this
   * date, in ISO 8601 format (YYYY-MM-DD).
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
   * Query param: Filter for purchase orders updated on or after this date/time.
   * Accepts the following ISO 8601 formats:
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
   * Query param: Filter for purchase orders updated on or before this date/time.
   * Accepts the following ISO 8601 formats:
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

  /**
   * Query param: Filter for purchase orders sent to these vendors.
   */
  vendorIds?: Array<string>;
}

export interface PurchaseOrderSetCustomFieldsParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Body param: The custom field values to set or clear on the purchase order
   * itself, not on its lines. Custom fields you leave out keep their values.
   *
   * **IMPORTANT**: You must specify `customFields`, `lines`, or both when setting
   * custom fields on a purchase order.
   */
  customFields?: Array<PurchaseOrderSetCustomFieldsParams.CustomField>;

  /**
   * Body param: The lines of the purchase order whose custom field values to set or
   * clear. Lines you leave out are not changed.
   *
   * **IMPORTANT**: You must specify `customFields`, `lines`, or both when setting
   * custom fields on a purchase order.
   */
  lines?: Array<PurchaseOrderSetCustomFieldsParams.Line>;
}

export namespace PurchaseOrderSetCustomFieldsParams {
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
     * The QuickBooks-assigned unique identifier of the purchase order line, line
     * group, or line inside a line group.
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

export declare namespace PurchaseOrders {
  export {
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
}
