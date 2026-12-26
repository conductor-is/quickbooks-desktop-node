// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import { APIPromise } from '../../core/api-promise';
import { CursorPage, type CursorPageParams, PagePromise } from '../../core/pagination';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class DiscountItems extends APIResource {
  /**
   * Creates a discount item that subtracts either a percentage or fixed amount from
   * transaction totals. Percentage discounts only affect the preceding line, while
   * fixed-amount discounts reduce the accumulated amount above them unless you bound
   * the target lines with a subtotal item.
   *
   * @example
   * ```ts
   * const discountItem =
   *   await conductor.qbd.discountItems.create({
   *     accountId: '80000001-1234567890',
   *     name: '10% labor discount',
   *     conductorEndUserId: 'end_usr_1234567abcdefg',
   *   });
   * ```
   */
  create(params: DiscountItemCreateParams, options?: RequestOptions): APIPromise<DiscountItem> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post('/quickbooks-desktop/discount-items', {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Retrieves a discount item by ID.
   *
   * **IMPORTANT:** If you need to fetch multiple specific discount items by ID, use
   * the list endpoint instead with the `ids` parameter. It accepts an array of IDs
   * so you can batch the request into a single call, which is significantly faster.
   *
   * @example
   * ```ts
   * const discountItem =
   *   await conductor.qbd.discountItems.retrieve(
   *     '80000001-1234567890',
   *     { conductorEndUserId: 'end_usr_1234567abcdefg' },
   *   );
   * ```
   */
  retrieve(
    id: string,
    params: DiscountItemRetrieveParams,
    options?: RequestOptions,
  ): APIPromise<DiscountItem> {
    const { conductorEndUserId, ...query } = params;
    return this._client.get(path`/quickbooks-desktop/discount-items/${id}`, {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Updates a discount item, including its linked account or discount rate. When
   * changing the account, use `updateExistingTransactionsAccount` to control whether
   * existing transactions that reference the item should also be updated.
   *
   * @example
   * ```ts
   * const discountItem =
   *   await conductor.qbd.discountItems.update(
   *     '80000001-1234567890',
   *     {
   *       revisionNumber: '1721172183',
   *       conductorEndUserId: 'end_usr_1234567abcdefg',
   *     },
   *   );
   * ```
   */
  update(id: string, params: DiscountItemUpdateParams, options?: RequestOptions): APIPromise<DiscountItem> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post(path`/quickbooks-desktop/discount-items/${id}`, {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Returns a list of discount items. Use the `cursor` parameter to paginate through
   * the results.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const discountItem of conductor.qbd.discountItems.list(
   *   { conductorEndUserId: 'end_usr_1234567abcdefg' },
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    params: DiscountItemListParams,
    options?: RequestOptions,
  ): PagePromise<DiscountItemsCursorPage, DiscountItem> {
    const { conductorEndUserId, ...query } = params;
    return this._client.getAPIList('/quickbooks-desktop/discount-items', CursorPage<DiscountItem>, {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Returns the total number of discount items that match your filters, without
   * fetching the records themselves. It accepts only the list operation's filter
   * parameters. Only paginated lists return `remainingCount`, the number of records
   * left after the current page.
   *
   * @example
   * ```ts
   * const count = await conductor.qbd.discountItems.count({
   *   conductorEndUserId: 'end_usr_1234567abcdefg',
   * });
   * ```
   */
  count(params: DiscountItemCountParams, options?: RequestOptions): APIPromise<Shared.Count> {
    const { conductorEndUserId, ...query } = params;
    return this._client.get('/quickbooks-desktop/discount-items/count', {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Sets or clears custom field values on a discount item. Each value you send
   * replaces the existing value of its custom field. To clear a custom field's
   * existing value, send an empty string. Custom fields you omit from your request
   * keep their existing values.
   *
   * If the request fails, QuickBooks may still have saved some of the values you
   * sent, because it saves each value separately. The error names the custom fields
   * QuickBooks did not save. You can safely send the same request again.
   *
   * **NOTE**: This request has no `revisionNumber` parameter, but it still updates
   * the discount item's `revisionNumber`. Use the `revisionNumber` returned in the
   * response for your next update.
   *
   * @example
   * ```ts
   * const discountItem =
   *   await conductor.qbd.discountItems.setCustomFields(
   *     '80000001-1234567890',
   *     {
   *       customFields: [
   *         { name: 'Customer Rating', value: 'Gold' },
   *       ],
   *       conductorEndUserId: 'end_usr_1234567abcdefg',
   *     },
   *   );
   * ```
   */
  setCustomFields(
    id: string,
    params: DiscountItemSetCustomFieldsParams,
    options?: RequestOptions,
  ): APIPromise<DiscountItem> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post(path`/quickbooks-desktop/discount-items/${id}/set-custom-fields`, {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }
}

export type DiscountItemsCursorPage = CursorPage<DiscountItem>;

export interface DiscountItem {
  /**
   * The unique identifier assigned by QuickBooks to this discount item. This ID is
   * unique across all discount items but not across different QuickBooks object
   * types.
   */
  id: string;

  /**
   * The posting account to which transactions involving this discount item are
   * posted for tracking discounts.
   */
  account: DiscountItem.Account | null;

  /**
   * The discount item's barcode.
   */
  barcode: string | null;

  /**
   * The discount item's class. Classes can be used to categorize objects into
   * meaningful segments, such as department, location, or type of work. In
   * QuickBooks, class tracking is off by default.
   */
  class: DiscountItem.Class | null;

  /**
   * The date and time when this discount item was created, in ISO 8601 format
   * (YYYY-MM-DDThh:mm:ss±hh:mm), which QuickBooks Desktop interprets in the local
   * timezone of the end-user's computer.
   */
  createdAt: string;

  /**
   * The custom fields that have a value on this discount item, for the owners named
   * in the request's `customFieldOwnerIds` (by default, the public custom fields).
   *
   * **NOTE**: To set or clear custom field values, use the set-custom-fields
   * endpoint. An update cannot change them, and its response returns this as an
   * empty array even when values exist; retrieve the record to see them.
   */
  customFields: Array<DiscountItem.CustomField>;

  /**
   * The discount item's description that will appear on sales forms that include
   * this item.
   */
  description: string | null;

  /**
   * The monetary amount to subtract from the total or subtotal when applying this
   * discount item to a transaction, represented as a decimal string.
   *
   * **NOTE**: A flat rate discount applies to ALL lines recorded above it and
   * distributes the discount amount equally across those lines, which affects tax
   * calculations. For example, a $10 discount applied to a $100 taxable item and
   * $100 non-taxable item would result in a $5 taxable discount and $5 non-taxable
   * discount.
   */
  discountRate: string | null;

  /**
   * The percentage amount to subtract from the total or subtotal when applying this
   * discount item to a transaction.
   *
   * **NOTE**: A percentage discount only applies to the line immediately above it,
   * so tax implications only affect that specific line.
   */
  discountRatePercent: string | null;

  /**
   * A globally unique identifier (GUID) you, the developer, can provide for tracking
   * this object in your external system. This field is immutable and can only be set
   * during object creation.
   */
  externalId: string | null;

  /**
   * The case-insensitive fully-qualified unique name of this discount item, formed
   * by combining the names of its hierarchical parent objects with its own `name`,
   * separated by colons. For example, if a discount item is under "Discounts" and
   * has the `name` "10% labor discount", its `fullName` would be "Discounts:10%
   * labor discount".
   *
   * **NOTE**: Unlike `name`, `fullName` is guaranteed to be unique across all
   * discount item objects. However, `fullName` can still be arbitrarily changed by
   * the QuickBooks user when they modify the underlying `name` field.
   */
  fullName: string;

  /**
   * Indicates whether this discount item is active. Inactive objects are typically
   * hidden from views and reports in QuickBooks. Defaults to `true`.
   */
  isActive: boolean;

  /**
   * The case-insensitive name of this discount item. Not guaranteed to be unique
   * because it does not include the names of its hierarchical parent objects like
   * `fullName` does. For example, two discount items could both have the `name` "10%
   * labor discount", but they could have unique `fullName` values, such as
   * "Discounts:10% labor discount" and "Promotions:10% labor discount".
   */
  name: string;

  /**
   * The type of object. This value is always `"qbd_discount_item"`.
   */
  objectType: 'qbd_discount_item';

  /**
   * The parent discount item one level above this one in the hierarchy. For example,
   * if this discount item has a `fullName` of "Discounts:10% labor discount", its
   * parent has a `fullName` of "Discounts". If this discount item is at the top
   * level, this field will be `null`.
   */
  parent: DiscountItem.Parent | null;

  /**
   * The current QuickBooks-assigned revision number of this discount item object,
   * which changes each time the object is modified. When updating this object, you
   * must provide the most recent `revisionNumber` to ensure you're working with the
   * latest data; otherwise, the update will return an error.
   */
  revisionNumber: string;

  /**
   * The default sales-tax code for this discount item, determining whether it is
   * taxable or non-taxable. This can be overridden at the transaction-line level.
   *
   * Default codes include "Non" (non-taxable) and "Tax" (taxable), but custom codes
   * can also be created in QuickBooks Desktop. If QuickBooks Desktop is not set up
   * to charge sales tax (via the "Do You Charge Sales Tax?" preference), it assigns
   * the default non-taxable sales-tax code configured in the company file to all
   * sales.
   */
  salesTaxCode: DiscountItem.SalesTaxCode | null;

  /**
   * The depth level of this discount item in the hierarchy. A top-level discount
   * item has a `sublevel` of 0; each subsequent sublevel increases this number by 1.
   * For example, a discount item with a `fullName` of "Discounts:10% labor discount"
   * would have a `sublevel` of 1.
   */
  sublevel: number;

  /**
   * The date and time when this discount item was last updated, in ISO 8601 format
   * (YYYY-MM-DDThh:mm:ss±hh:mm), which QuickBooks Desktop interprets in the local
   * timezone of the end-user's computer.
   */
  updatedAt: string;
}

export namespace DiscountItem {
  /**
   * The posting account to which transactions involving this discount item are
   * posted for tracking discounts.
   */
  export interface Account {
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
   * The discount item's class. Classes can be used to categorize objects into
   * meaningful segments, such as department, location, or type of work. In
   * QuickBooks, class tracking is off by default.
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
   * The parent discount item one level above this one in the hierarchy. For example,
   * if this discount item has a `fullName` of "Discounts:10% labor discount", its
   * parent has a `fullName` of "Discounts". If this discount item is at the top
   * level, this field will be `null`.
   */
  export interface Parent {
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
   * The default sales-tax code for this discount item, determining whether it is
   * taxable or non-taxable. This can be overridden at the transaction-line level.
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

export interface DiscountItemCreateParams {
  /**
   * Body param: The posting account to which transactions involving this discount
   * item are posted for tracking discounts.
   */
  accountId: string;

  /**
   * Body param: The case-insensitive name of this discount item. Not guaranteed to
   * be unique because it does not include the names of its hierarchical parent
   * objects like `fullName` does. For example, two discount items could both have
   * the `name` "10% labor discount", but they could have unique `fullName` values,
   * such as "Discounts:10% labor discount" and "Promotions:10% labor discount".
   *
   * Maximum length: 31 characters.
   */
  name: string;

  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Body param: The discount item's barcode.
   */
  barcode?: DiscountItemCreateParams.Barcode;

  /**
   * Body param: The discount item's class. Classes can be used to categorize objects
   * into meaningful segments, such as department, location, or type of work. In
   * QuickBooks, class tracking is off by default.
   */
  classId?: string;

  /**
   * Body param: The discount item's description that will appear on sales forms that
   * include this item.
   *
   * Maximum length: 4095 characters.
   */
  description?: string;

  /**
   * Body param: The monetary amount to subtract from the total or subtotal when
   * applying this discount item to a transaction, represented as a decimal string.
   *
   * **NOTE**: A flat rate discount applies to ALL lines recorded above it and
   * distributes the discount amount equally across those lines, which affects tax
   * calculations. For example, a $10 discount applied to a $100 taxable item and
   * $100 non-taxable item would result in a $5 taxable discount and $5 non-taxable
   * discount.
   *
   * Decimal string format: up to 5 decimal places and up to 10 digits before the
   * decimal point (for example, "123.45").
   */
  discountRate?: string;

  /**
   * Body param: The percentage amount to subtract from the total or subtotal when
   * applying this discount item to a transaction.
   *
   * **NOTE**: A percentage discount only applies to the line immediately above it,
   * so tax implications only affect that specific line.
   */
  discountRatePercent?: string;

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
   * Body param: Indicates whether this discount item is active. Inactive objects are
   * typically hidden from views and reports in QuickBooks. Defaults to `true`.
   */
  isActive?: boolean;

  /**
   * Body param: The parent discount item one level above this one in the hierarchy.
   * For example, if this discount item has a `fullName` of "Discounts:10% labor
   * discount", its parent has a `fullName` of "Discounts". If this discount item is
   * at the top level, this field will be `null`.
   */
  parentId?: string;

  /**
   * Body param: The default sales-tax code for this discount item, determining
   * whether it is taxable or non-taxable. This can be overridden at the
   * transaction-line level.
   *
   * Default codes include "Non" (non-taxable) and "Tax" (taxable), but custom codes
   * can also be created in QuickBooks Desktop. If QuickBooks Desktop is not set up
   * to charge sales tax (via the "Do You Charge Sales Tax?" preference), it assigns
   * the default non-taxable sales-tax code configured in the company file to all
   * sales.
   */
  salesTaxCodeId?: string;
}

export namespace DiscountItemCreateParams {
  /**
   * The discount item's barcode.
   */
  export interface Barcode {
    /**
     * Indicates whether to allow the barcode to be overridden.
     */
    allowOverride?: boolean;

    /**
     * Indicates whether to assign the barcode even if it is already used.
     */
    assignEvenIfUsed?: boolean;

    /**
     * The item's barcode value.
     *
     * Maximum length: 50 characters.
     */
    value?: string;
  }
}

export interface DiscountItemRetrieveParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: The owners whose custom fields to return on discount items.
   * Defaults to `["0"]`, the public custom fields people create and see in
   * QuickBooks. For an application's private custom fields, list its owner ID, a
   * GUID in braces. Only listed owners are returned, so keep `"0"` for the public
   * ones. QuickBooks rejects the whole request if a listed private owner has no
   * custom fields for discount items.
   */
  customFieldOwnerIds?: Array<string>;
}

export interface DiscountItemUpdateParams {
  /**
   * Body param: The current QuickBooks-assigned revision number of the discount item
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
   * Body param: The posting account to which transactions involving this discount
   * item are posted for tracking discounts.
   */
  accountId?: string;

  /**
   * Body param: The discount item's barcode.
   */
  barcode?: DiscountItemUpdateParams.Barcode;

  /**
   * Body param: The discount item's class. Classes can be used to categorize objects
   * into meaningful segments, such as department, location, or type of work. In
   * QuickBooks, class tracking is off by default.
   */
  classId?: string;

  /**
   * Body param: The discount item's description that will appear on sales forms that
   * include this item.
   *
   * Maximum length: 4095 characters.
   */
  description?: string;

  /**
   * Body param: The monetary amount to subtract from the total or subtotal when
   * applying this discount item to a transaction, represented as a decimal string.
   *
   * **NOTE**: A flat rate discount applies to ALL lines recorded above it and
   * distributes the discount amount equally across those lines, which affects tax
   * calculations. For example, a $10 discount applied to a $100 taxable item and
   * $100 non-taxable item would result in a $5 taxable discount and $5 non-taxable
   * discount.
   *
   * Decimal string format: up to 5 decimal places and up to 10 digits before the
   * decimal point (for example, "123.45").
   */
  discountRate?: string;

  /**
   * Body param: The percentage amount to subtract from the total or subtotal when
   * applying this discount item to a transaction.
   *
   * **NOTE**: A percentage discount only applies to the line immediately above it,
   * so tax implications only affect that specific line.
   */
  discountRatePercent?: string;

  /**
   * Body param: Indicates whether this discount item is active. Inactive objects are
   * typically hidden from views and reports in QuickBooks. Defaults to `true`.
   */
  isActive?: boolean;

  /**
   * Body param: The case-insensitive name of this discount item. Not guaranteed to
   * be unique because it does not include the names of its hierarchical parent
   * objects like `fullName` does. For example, two discount items could both have
   * the `name` "10% labor discount", but they could have unique `fullName` values,
   * such as "Discounts:10% labor discount" and "Promotions:10% labor discount".
   *
   * Maximum length: 31 characters.
   */
  name?: string;

  /**
   * Body param: The parent discount item one level above this one in the hierarchy.
   * For example, if this discount item has a `fullName` of "Discounts:10% labor
   * discount", its parent has a `fullName` of "Discounts". If this discount item is
   * at the top level, this field will be `null`.
   */
  parentId?: string;

  /**
   * Body param: The default sales-tax code for this discount item, determining
   * whether it is taxable or non-taxable. This can be overridden at the
   * transaction-line level.
   *
   * Default codes include "Non" (non-taxable) and "Tax" (taxable), but custom codes
   * can also be created in QuickBooks Desktop. If QuickBooks Desktop is not set up
   * to charge sales tax (via the "Do You Charge Sales Tax?" preference), it assigns
   * the default non-taxable sales-tax code configured in the company file to all
   * sales.
   */
  salesTaxCodeId?: string;

  /**
   * Body param: When `true`, applies the new account (specified by the `accountId`
   * field) to all existing transactions associated with this discount item. This
   * updates historical data and should be used with caution. The update will fail if
   * any affected transaction falls within a closed accounting period. If this
   * parameter is not specified, QuickBooks will prompt the user before making any
   * changes.
   */
  updateExistingTransactionsAccount?: boolean;
}

export namespace DiscountItemUpdateParams {
  /**
   * The discount item's barcode.
   */
  export interface Barcode {
    /**
     * Indicates whether to allow the barcode to be overridden.
     */
    allowOverride?: boolean;

    /**
     * Indicates whether to assign the barcode even if it is already used.
     */
    assignEvenIfUsed?: boolean;

    /**
     * The item's barcode value.
     *
     * Maximum length: 50 characters.
     */
    value?: string;
  }
}

export interface DiscountItemListParams extends CursorPageParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: Filter for discount items of these classes. A class is a way
   * end-users can categorize discount items in QuickBooks.
   */
  classIds?: Array<string>;

  /**
   * Query param: The owners whose custom fields to return on discount items.
   * Defaults to `["0"]`, the public custom fields people create and see in
   * QuickBooks. For an application's private custom fields, list its owner ID, a
   * GUID in braces. Only listed owners are returned, so keep `"0"` for the public
   * ones. QuickBooks rejects the whole request if a listed private owner has no
   * custom fields for discount items.
   */
  customFieldOwnerIds?: Array<string>;

  /**
   * Query param: Filter for specific discount items by their full-name(s),
   * case-insensitive. Like `id`, `fullName` is a unique identifier for a discount
   * item, formed by by combining the names of its parent objects with its own
   * `name`, separated by colons. For example, if a discount item is under
   * "Discounts" and has the `name` "10% labor discount", its `fullName` would be
   * "Discounts:10% labor discount".
   *
   * **IMPORTANT**: If you include this parameter, QuickBooks will ignore all other
   * query parameters for this request.
   *
   * **NOTE**: If any of the values you specify in this parameter are not found, the
   * request will return an error.
   */
  fullNames?: Array<string>;

  /**
   * Query param: Filter for specific discount items by their QuickBooks-assigned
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
   * Query param: Filter for discount items whose `fullName` contains this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameStartsWith` or
   * `nameEndsWith`.
   */
  nameContains?: string;

  /**
   * Query param: Filter for discount items whose `fullName` ends with this
   * substring, case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains` or
   * `nameStartsWith`.
   */
  nameEndsWith?: string;

  /**
   * Query param: Filter for discount items whose `fullName` sorts at or after this
   * value (inclusive), compared case-insensitively in QuickBooks' sort order:
   * punctuation first, then digits, then letters.
   *
   * When you set `nameFrom` or `nameTo`, QuickBooks returns discount items sorted by
   * `fullName` in that order; without either, the order is not guaranteed. To page
   * through discount items by name, see
   * [Paging by name](https://docs.conductor.is/api-ref/pagination#paging-by-name).
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains`,
   * `nameStartsWith`, or `nameEndsWith`.
   */
  nameFrom?: string;

  /**
   * Query param: Filter for discount items whose `fullName` starts with this
   * substring, case-insensitive. To get everything under a parent, pass the parent's
   * `fullName` followed by a colon, such as "ABC:". Records under a parent are not
   * matched by the start of their own `name`; use `nameContains`.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains` or
   * `nameEndsWith`.
   */
  nameStartsWith?: string;

  /**
   * Query param: Filter for discount items whose `fullName` sorts at or before this
   * value (inclusive), compared case-insensitively in QuickBooks' sort order:
   * punctuation first, then digits, then letters. If you also set `nameFrom`, it
   * must not sort after this value, or QuickBooks returns an error.
   *
   * When you set `nameFrom` or `nameTo`, QuickBooks returns discount items sorted by
   * `fullName` in that order; without either, the order is not guaranteed.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains`,
   * `nameStartsWith`, or `nameEndsWith`.
   */
  nameTo?: string;

  /**
   * Query param: Filter for discount items that are active, inactive, or both.
   */
  status?: 'active' | 'all' | 'inactive';

  /**
   * Query param: Filter for discount items updated on or after this date/time.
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
   * Query param: Filter for discount items updated on or before this date/time.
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
}

export interface DiscountItemCountParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: Filter for discount items of these classes. A class is a way
   * end-users can categorize discount items in QuickBooks.
   */
  classIds?: Array<string>;

  /**
   * Query param: Filter for discount items whose `fullName` contains this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameStartsWith` or
   * `nameEndsWith`.
   */
  nameContains?: string;

  /**
   * Query param: Filter for discount items whose `fullName` ends with this
   * substring, case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains` or
   * `nameStartsWith`.
   */
  nameEndsWith?: string;

  /**
   * Query param: Filter for discount items whose `fullName` sorts at or after this
   * value (inclusive), compared case-insensitively in QuickBooks' sort order:
   * punctuation first, then digits, then letters.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains`,
   * `nameStartsWith`, or `nameEndsWith`.
   */
  nameFrom?: string;

  /**
   * Query param: Filter for discount items whose `fullName` starts with this
   * substring, case-insensitive. To get everything under a parent, pass the parent's
   * `fullName` followed by a colon, such as "ABC:". Records under a parent are not
   * matched by the start of their own `name`; use `nameContains`.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains` or
   * `nameEndsWith`.
   */
  nameStartsWith?: string;

  /**
   * Query param: Filter for discount items whose `fullName` sorts at or before this
   * value (inclusive), compared case-insensitively in QuickBooks' sort order:
   * punctuation first, then digits, then letters. If you also set `nameFrom`, it
   * must not sort after this value, or QuickBooks returns an error.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains`,
   * `nameStartsWith`, or `nameEndsWith`.
   */
  nameTo?: string;

  /**
   * Query param: Filter for discount items that are active, inactive, or both.
   */
  status?: 'active' | 'all' | 'inactive';

  /**
   * Query param: Filter for discount items updated on or after this date/time.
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
   * Query param: Filter for discount items updated on or before this date/time.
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
}

export interface DiscountItemSetCustomFieldsParams {
  /**
   * Body param: The custom field values to set or clear on the discount item. Custom
   * fields you leave out keep their values.
   */
  customFields: Array<DiscountItemSetCustomFieldsParams.CustomField>;

  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;
}

export namespace DiscountItemSetCustomFieldsParams {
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

export declare namespace DiscountItems {
  export {
    type DiscountItem as DiscountItem,
    type DiscountItemsCursorPage as DiscountItemsCursorPage,
    type DiscountItemCreateParams as DiscountItemCreateParams,
    type DiscountItemRetrieveParams as DiscountItemRetrieveParams,
    type DiscountItemUpdateParams as DiscountItemUpdateParams,
    type DiscountItemListParams as DiscountItemListParams,
    type DiscountItemCountParams as DiscountItemCountParams,
    type DiscountItemSetCustomFieldsParams as DiscountItemSetCustomFieldsParams,
  };
}
