// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class PayrollWageItems extends APIResource {
  /**
   * Creates a new payroll wage item.
   *
   * @example
   * ```ts
   * const payrollWageItem =
   *   await conductor.qbd.payrollWageItems.create({
   *     expenseAccountId: '80000001-1234567890',
   *     name: 'Regular Pay',
   *     wageType: 'hourly_regular',
   *     conductorEndUserId: 'end_usr_1234567abcdefg',
   *   });
   * ```
   */
  create(params: PayrollWageItemCreateParams, options?: RequestOptions): APIPromise<PayrollWageItem> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post('/quickbooks-desktop/payroll-wage-items', {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Retrieves a payroll wage item by ID.
   *
   * **IMPORTANT:** If you need to fetch multiple specific payroll wage items by ID,
   * use the list endpoint instead with the `ids` parameter. It accepts an array of
   * IDs so you can batch the request into a single call, which is significantly
   * faster.
   *
   * @example
   * ```ts
   * const payrollWageItem =
   *   await conductor.qbd.payrollWageItems.retrieve(
   *     '80000001-1234567890',
   *     { conductorEndUserId: 'end_usr_1234567abcdefg' },
   *   );
   * ```
   */
  retrieve(
    id: string,
    params: PayrollWageItemRetrieveParams,
    options?: RequestOptions,
  ): APIPromise<PayrollWageItem> {
    const { conductorEndUserId } = params;
    return this._client.get(path`/quickbooks-desktop/payroll-wage-items/${id}`, {
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Returns a list of payroll wage items.
   *
   * **NOTE:** QuickBooks Desktop does not support pagination for payroll wage items;
   * hence, there is no `cursor` parameter. Users typically have few payroll wage
   * items.
   *
   * @example
   * ```ts
   * const payrollWageItems =
   *   await conductor.qbd.payrollWageItems.list({
   *     conductorEndUserId: 'end_usr_1234567abcdefg',
   *   });
   * ```
   */
  list(params: PayrollWageItemListParams, options?: RequestOptions): APIPromise<PayrollWageItemListResponse> {
    const { conductorEndUserId, ...query } = params;
    return this._client.get('/quickbooks-desktop/payroll-wage-items', {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Returns the total number of payroll wage items that match your filters, without
   * fetching the records themselves. It accepts only the list operation's filter
   * parameters. Only paginated lists return `remainingCount`, the number of records
   * left after the current page.
   *
   * @example
   * ```ts
   * const count = await conductor.qbd.payrollWageItems.count({
   *   conductorEndUserId: 'end_usr_1234567abcdefg',
   * });
   * ```
   */
  count(params: PayrollWageItemCountParams, options?: RequestOptions): APIPromise<Shared.Count> {
    const { conductorEndUserId, ...query } = params;
    return this._client.get('/quickbooks-desktop/payroll-wage-items/count', {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }
}

export interface PayrollWageItem {
  /**
   * The unique identifier assigned by QuickBooks to this payroll wage item. This ID
   * is unique across all payroll wage items but not across different QuickBooks
   * object types.
   */
  id: string;

  /**
   * The date and time when this payroll wage item was created, in ISO 8601 format
   * (YYYY-MM-DDThh:mm:ss±hh:mm), which QuickBooks Desktop interprets in the local
   * timezone of the end-user's computer.
   */
  createdAt: string;

  /**
   * The expense account used to track wage expenses paid through this payroll wage
   * item.
   */
  expenseAccount: PayrollWageItem.ExpenseAccount | null;

  /**
   * Indicates whether this payroll wage item is active. Inactive objects are
   * typically hidden from views and reports in QuickBooks. Defaults to `true`.
   */
  isActive: boolean;

  /**
   * The case-insensitive unique name of this payroll wage item, unique across all
   * payroll wage items.
   *
   * **NOTE**: Payroll wage items do not have a `fullName` field because they are not
   * hierarchical objects, which is why `name` is unique for them but not for objects
   * that have parents.
   */
  name: string;

  /**
   * The type of object. This value is always `"qbd_payroll_wage_item"`.
   */
  objectType: 'qbd_payroll_wage_item';

  /**
   * The overtime pay multiplier for this payroll wage item, represented as a decimal
   * string. For example, `"1.5"` represents time-and-a-half pay.
   */
  overtimeMultiplier: string | null;

  /**
   * The default rate for this payroll wage item, represented as a decimal string.
   * Only one of `rate` and `ratePercent` can be set.
   */
  rate: string | null;

  /**
   * The default rate for this payroll wage item expressed as a percentage. Only one
   * of `rate` and `ratePercent` can be set.
   */
  ratePercent: string | null;

  /**
   * The current QuickBooks-assigned revision number of this payroll wage item
   * object, which changes each time the object is modified. When updating this
   * object, you must provide the most recent `revisionNumber` to ensure you're
   * working with the latest data; otherwise, the update will return an error.
   */
  revisionNumber: string;

  /**
   * The date and time when this payroll wage item was last updated, in ISO 8601
   * format (YYYY-MM-DDThh:mm:ss±hh:mm), which QuickBooks Desktop interprets in the
   * local timezone of the end-user's computer.
   */
  updatedAt: string;

  /**
   * Categorizes how this payroll wage item calculates pay - can be hourly (regular,
   * overtime, sick, or vacation), salary (regular, sick, or vacation), bonus, or
   * commission based.
   */
  wageType:
    | 'bonus'
    | 'commission'
    | 'hourly_overtime'
    | 'hourly_regular'
    | 'hourly_sick'
    | 'hourly_vacation'
    | 'salary_regular'
    | 'salary_sick'
    | 'salary_vacation';
}

export namespace PayrollWageItem {
  /**
   * The expense account used to track wage expenses paid through this payroll wage
   * item.
   */
  export interface ExpenseAccount {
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

export interface PayrollWageItemListResponse {
  /**
   * The array of payroll wage items.
   */
  data: Array<PayrollWageItem>;

  /**
   * The type of object. This value is always `"list"`.
   */
  objectType: 'list';

  /**
   * The endpoint URL where this list can be accessed.
   */
  url: string;
}

export interface PayrollWageItemCreateParams {
  /**
   * Body param: The expense account used to track wage expenses paid through this
   * payroll wage item.
   */
  expenseAccountId: string;

  /**
   * Body param: The case-insensitive unique name of this payroll wage item, unique
   * across all payroll wage items.
   *
   * **NOTE**: Payroll wage items do not have a `fullName` field because they are not
   * hierarchical objects, which is why `name` is unique for them but not for objects
   * that have parents.
   *
   * Maximum length: 31 characters.
   */
  name: string;

  /**
   * Body param: Categorizes how this payroll wage item calculates pay - can be
   * hourly (regular, overtime, sick, or vacation), salary (regular, sick, or
   * vacation), bonus, or commission based.
   */
  wageType:
    | 'bonus'
    | 'commission'
    | 'hourly_overtime'
    | 'hourly_regular'
    | 'hourly_sick'
    | 'hourly_vacation'
    | 'salary_regular'
    | 'salary_sick'
    | 'salary_vacation';

  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Body param: Indicates whether this payroll wage item is active. Inactive objects
   * are typically hidden from views and reports in QuickBooks. Defaults to `true`.
   */
  isActive?: boolean;

  /**
   * Body param: The overtime pay multiplier for this payroll wage item, represented
   * as a decimal string. For example, `"1.5"` represents time-and-a-half pay.
   *
   * Decimal string format: up to 5 decimal places and up to 10 digits before the
   * decimal point (for example, "123.45").
   */
  overtimeMultiplier?: string;

  /**
   * Body param: The default rate for this payroll wage item, represented as a
   * decimal string. Only one of `rate` and `ratePercent` can be set.
   *
   * Decimal string format: up to 5 decimal places and up to 10 digits before the
   * decimal point (for example, "123.45").
   */
  rate?: string;

  /**
   * Body param: The default rate for this payroll wage item expressed as a
   * percentage. Only one of `rate` and `ratePercent` can be set.
   */
  ratePercent?: string;
}

export interface PayrollWageItemRetrieveParams {
  /**
   * The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;
}

export interface PayrollWageItemListParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: Filter for specific payroll wage items by their QuickBooks-assigned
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
   * Query param: The maximum number of objects to return.
   *
   * **IMPORTANT**: QuickBooks Desktop does not support cursor-based pagination for
   * payroll wage items, so this parameter only limits the response size. To page
   * through payroll wage items by name, see
   * [Paging by name](https://docs.conductor.is/api-ref/pagination#paging-by-name).
   *
   * When this parameter is omitted, the endpoint returns all payroll wage items
   * without limit, unlike paginated endpoints which default to 150 records.
   */
  limit?: number;

  /**
   * Query param: Filter for payroll wage items whose `name` contains this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameStartsWith` or
   * `nameEndsWith`.
   */
  nameContains?: string;

  /**
   * Query param: Filter for payroll wage items whose `name` ends with this
   * substring, case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains` or
   * `nameStartsWith`.
   */
  nameEndsWith?: string;

  /**
   * Query param: Filter for payroll wage items whose `name` sorts at or after this
   * value (inclusive), compared case-insensitively in QuickBooks' sort order:
   * punctuation first, then digits, then letters.
   *
   * When you set `nameFrom` or `nameTo`, QuickBooks returns payroll wage items
   * sorted by `name` in that order; without either, the order is not guaranteed. To
   * page through payroll wage items by name, see
   * [Paging by name](https://docs.conductor.is/api-ref/pagination#paging-by-name).
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains`,
   * `nameStartsWith`, or `nameEndsWith`.
   */
  nameFrom?: string;

  /**
   * Query param: Filter for specific payroll wage items by their name(s),
   * case-insensitive. Like `id`, `name` is a unique identifier for a payroll wage
   * item.
   *
   * **IMPORTANT**: If you include this parameter, QuickBooks will ignore all other
   * query parameters for this request.
   *
   * **NOTE**: If any of the values you specify in this parameter are not found, the
   * request will return an error.
   */
  names?: Array<string>;

  /**
   * Query param: Filter for payroll wage items whose `name` starts with this
   * substring, case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains` or
   * `nameEndsWith`.
   */
  nameStartsWith?: string;

  /**
   * Query param: Filter for payroll wage items whose `name` sorts at or before this
   * value (inclusive), compared case-insensitively in QuickBooks' sort order:
   * punctuation first, then digits, then letters. If you also set `nameFrom`, it
   * must not sort after this value, or QuickBooks returns an error.
   *
   * When you set `nameFrom` or `nameTo`, QuickBooks returns payroll wage items
   * sorted by `name` in that order; without either, the order is not guaranteed.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains`,
   * `nameStartsWith`, or `nameEndsWith`.
   */
  nameTo?: string;

  /**
   * Query param: Filter for payroll wage items that are active, inactive, or both.
   */
  status?: 'active' | 'all' | 'inactive';

  /**
   * Query param: Filter for payroll wage items updated on or after this date/time.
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
   * Query param: Filter for payroll wage items updated on or before this date/time.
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

export interface PayrollWageItemCountParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: Filter for payroll wage items whose `name` contains this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameStartsWith` or
   * `nameEndsWith`.
   */
  nameContains?: string;

  /**
   * Query param: Filter for payroll wage items whose `name` ends with this
   * substring, case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains` or
   * `nameStartsWith`.
   */
  nameEndsWith?: string;

  /**
   * Query param: Filter for payroll wage items whose `name` sorts at or after this
   * value (inclusive), compared case-insensitively in QuickBooks' sort order:
   * punctuation first, then digits, then letters.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains`,
   * `nameStartsWith`, or `nameEndsWith`.
   */
  nameFrom?: string;

  /**
   * Query param: Filter for payroll wage items whose `name` starts with this
   * substring, case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains` or
   * `nameEndsWith`.
   */
  nameStartsWith?: string;

  /**
   * Query param: Filter for payroll wage items whose `name` sorts at or before this
   * value (inclusive), compared case-insensitively in QuickBooks' sort order:
   * punctuation first, then digits, then letters. If you also set `nameFrom`, it
   * must not sort after this value, or QuickBooks returns an error.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains`,
   * `nameStartsWith`, or `nameEndsWith`.
   */
  nameTo?: string;

  /**
   * Query param: Filter for payroll wage items that are active, inactive, or both.
   */
  status?: 'active' | 'all' | 'inactive';

  /**
   * Query param: Filter for payroll wage items updated on or after this date/time.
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
   * Query param: Filter for payroll wage items updated on or before this date/time.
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

export declare namespace PayrollWageItems {
  export {
    type PayrollWageItem as PayrollWageItem,
    type PayrollWageItemListResponse as PayrollWageItemListResponse,
    type PayrollWageItemCreateParams as PayrollWageItemCreateParams,
    type PayrollWageItemRetrieveParams as PayrollWageItemRetrieveParams,
    type PayrollWageItemListParams as PayrollWageItemListParams,
    type PayrollWageItemCountParams as PayrollWageItemCountParams,
  };
}
