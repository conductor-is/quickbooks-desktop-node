// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as QbdAPI from './qbd';
import { APIPromise } from '../../core/api-promise';
import { CursorPage, type CursorPageParams, PagePromise } from '../../core/pagination';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class ItemGroups extends APIResource {
  /**
   * Creates a new item group.
   *
   * @example
   * ```ts
   * const itemGroup = await conductor.qbd.itemGroups.create({
   *   name: 'Office Supplies Bundle',
   *   shouldPrintItemsInGroup: true,
   *   conductorEndUserId: 'end_usr_1234567abcdefg',
   * });
   * ```
   */
  create(params: ItemGroupCreateParams, options?: RequestOptions): APIPromise<ItemGroup> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post('/quickbooks-desktop/item-groups', {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Retrieves an item group by ID.
   *
   * **IMPORTANT**: If you need to fetch multiple specific item groups by ID, use the
   * list endpoint instead with the `ids` parameter. It accepts an array of IDs so
   * you can batch the request into a single call, which is significantly faster.
   *
   * @example
   * ```ts
   * const itemGroup = await conductor.qbd.itemGroups.retrieve(
   *   '80000001-1234567890',
   *   { conductorEndUserId: 'end_usr_1234567abcdefg' },
   * );
   * ```
   */
  retrieve(id: string, params: ItemGroupRetrieveParams, options?: RequestOptions): APIPromise<ItemGroup> {
    const { conductorEndUserId, ...query } = params;
    return this._client.get(path`/quickbooks-desktop/item-groups/${id}`, {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Updates an existing item group.
   *
   * @example
   * ```ts
   * const itemGroup = await conductor.qbd.itemGroups.update(
   *   '80000001-1234567890',
   *   {
   *     revisionNumber: '1721172183',
   *     conductorEndUserId: 'end_usr_1234567abcdefg',
   *   },
   * );
   * ```
   */
  update(id: string, params: ItemGroupUpdateParams, options?: RequestOptions): APIPromise<ItemGroup> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post(path`/quickbooks-desktop/item-groups/${id}`, {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Returns a list of item groups. Use the `cursor` parameter to paginate through
   * the results.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const itemGroup of conductor.qbd.itemGroups.list(
   *   { conductorEndUserId: 'end_usr_1234567abcdefg' },
   * )) {
   *   // ...
   * }
   * ```
   */
  list(params: ItemGroupListParams, options?: RequestOptions): PagePromise<ItemGroupsCursorPage, ItemGroup> {
    const { conductorEndUserId, ...query } = params;
    return this._client.getAPIList('/quickbooks-desktop/item-groups', CursorPage<ItemGroup>, {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Returns the total number of item groups that match your filters, without
   * fetching the records themselves. It accepts only the list operation's filter
   * parameters. Only paginated lists return `remainingCount`, the number of records
   * left after the current page.
   *
   * @example
   * ```ts
   * const count = await conductor.qbd.itemGroups.count({
   *   conductorEndUserId: 'end_usr_1234567abcdefg',
   * });
   * ```
   */
  count(params: ItemGroupCountParams, options?: RequestOptions): APIPromise<QbdAPI.Count> {
    const { conductorEndUserId, ...query } = params;
    return this._client.get('/quickbooks-desktop/item-groups/count', {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Sets or clears custom field values on an item group. Each value you send
   * replaces the existing value of its custom field. To clear a custom field's
   * existing value, send an empty string. Custom fields you omit from your request
   * keep their existing values.
   *
   * If the request fails, QuickBooks may still have saved some of the values you
   * sent, because it saves each value separately. The error names the custom fields
   * QuickBooks did not save. You can safely send the same request again.
   *
   * **NOTE**: This request has no `revisionNumber` parameter, but it still updates
   * the item group's `revisionNumber`. Use the `revisionNumber` returned in the
   * response for your next update.
   *
   * @example
   * ```ts
   * const itemGroup =
   *   await conductor.qbd.itemGroups.setCustomFields(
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
    params: ItemGroupSetCustomFieldsParams,
    options?: RequestOptions,
  ): APIPromise<ItemGroup> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post(path`/quickbooks-desktop/item-groups/${id}/set-custom-fields`, {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }
}

export type ItemGroupsCursorPage = CursorPage<ItemGroup>;

export interface ItemGroup {
  /**
   * The unique identifier assigned by QuickBooks to this item group. This ID is
   * unique across all item groups but not across different QuickBooks object types.
   */
  id: string;

  /**
   * The item group's barcode.
   */
  barcode: string | null;

  /**
   * The date and time when this item group was created, in ISO 8601 format
   * (YYYY-MM-DDThh:mm:ss±hh:mm), which QuickBooks Desktop interprets in the local
   * timezone of the end-user's computer.
   */
  createdAt: string;

  /**
   * The custom fields that have a value on this item group, for the owners named in
   * the request's `customFieldOwnerIds` (by default, the public custom fields).
   *
   * **NOTE**: To set or clear custom field values, use the set-custom-fields
   * endpoint. An update cannot change them, and its response returns this as an
   * empty array even when values exist; retrieve the record to see them.
   */
  customFields: Array<ItemGroup.CustomField>;

  /**
   * The item group's description that will appear on sales forms that include this
   * item.
   */
  description: string | null;

  /**
   * A globally unique identifier (GUID) you, the developer, can provide for tracking
   * this object in your external system. This field is immutable and can only be set
   * during object creation.
   */
  externalId: string | null;

  /**
   * Indicates whether this item group is active. Inactive objects are typically
   * hidden from views and reports in QuickBooks. Defaults to `true`.
   */
  isActive: boolean;

  /**
   * The item lines in this item group.
   */
  lines: Array<ItemGroup.Line>;

  /**
   * The case-insensitive unique name of this item group, unique across all item
   * groups.
   *
   * **NOTE**: Item groups do not have a `fullName` field because they are not
   * hierarchical objects, which is why `name` is unique for them but not for objects
   * that have parents.
   */
  name: string;

  /**
   * The type of object. This value is always `"qbd_item_group"`.
   */
  objectType: 'qbd_item_group';

  /**
   * The current QuickBooks-assigned revision number of this item group object, which
   * changes each time the object is modified. When updating this object, you must
   * provide the most recent `revisionNumber` to ensure you're working with the
   * latest data; otherwise, the update will return an error.
   */
  revisionNumber: string;

  /**
   * Indicates whether the individual items in this item group and their separate
   * amounts appear on printed forms.
   */
  shouldPrintItemsInGroup: boolean;

  /**
   * The type of special item for this item group.
   */
  specialItemType: 'finance_charge' | 'reimbursable_expense_group' | 'reimbursable_expense_subtotal' | null;

  /**
   * The unit-of-measure set associated with this item group, which consists of a
   * base unit and related units.
   *
   * **IMPORTANT**: Right after QuickBooks Desktop launches, it can briefly report an
   * alternate `id` for a unit-of-measure set, so match on `fullName` when joining to
   * the unit-of-measure sets list.
   */
  unitOfMeasureSet: ItemGroup.UnitOfMeasureSet | null;

  /**
   * The date and time when this item group was last updated, in ISO 8601 format
   * (YYYY-MM-DDThh:mm:ss±hh:mm), which QuickBooks Desktop interprets in the local
   * timezone of the end-user's computer.
   */
  updatedAt: string;
}

export namespace ItemGroup {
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

  export interface Line {
    /**
     * The item associated with this item group line. This can refer to any good or
     * service that the business buys or sells, including item types such as a service
     * item, inventory item, or special calculation item like a discount item or
     * sales-tax item.
     */
    item: Line.Item | null;

    /**
     * The quantity of the item group associated with this item group line. This field
     * cannot be cleared.
     *
     * **NOTE**: Do not use this field if the associated item group is a discount item
     * group.
     */
    quantity: number | null;

    /**
     * The unit-of-measure used for the `quantity` in this item group line. Must be a
     * valid unit within the item's available units of measure.
     */
    unitOfMeasure: string | null;
  }

  export namespace Line {
    /**
     * The item associated with this item group line. This can refer to any good or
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
  }

  /**
   * The unit-of-measure set associated with this item group, which consists of a
   * base unit and related units.
   *
   * **IMPORTANT**: Right after QuickBooks Desktop launches, it can briefly report an
   * alternate `id` for a unit-of-measure set, so match on `fullName` when joining to
   * the unit-of-measure sets list.
   */
  export interface UnitOfMeasureSet {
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

export interface ItemGroupCreateParams {
  /**
   * Body param: The case-insensitive unique name of this item group, unique across
   * all item groups.
   *
   * **NOTE**: Item groups do not have a `fullName` field because they are not
   * hierarchical objects, which is why `name` is unique for them but not for objects
   * that have parents.
   *
   * Maximum length: 31 characters.
   */
  name: string;

  /**
   * Body param: Indicates whether the individual items in this item group and their
   * separate amounts appear on printed forms.
   */
  shouldPrintItemsInGroup: boolean;

  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Body param: The item group's barcode.
   */
  barcode?: ItemGroupCreateParams.Barcode;

  /**
   * Body param: The item group's description that will appear on sales forms that
   * include this item.
   *
   * Maximum length: 4095 characters.
   */
  description?: string;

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
   * Body param: Indicates whether this item group is active. Inactive objects are
   * typically hidden from views and reports in QuickBooks. Defaults to `true`.
   */
  isActive?: boolean;

  /**
   * Body param: The item lines in this item group.
   */
  lines?: Array<ItemGroupCreateParams.Line>;

  /**
   * Body param: The unit-of-measure set associated with this item group, which
   * consists of a base unit and related units.
   *
   * **IMPORTANT**: Right after QuickBooks Desktop launches, it can briefly report an
   * alternate `id` for a unit-of-measure set, so match on `fullName` when joining to
   * the unit-of-measure sets list.
   */
  unitOfMeasureSetId?: string;
}

export namespace ItemGroupCreateParams {
  /**
   * The item group's barcode.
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

  export interface Line {
    /**
     * The item associated with this item group line. This can refer to any good or
     * service that the business buys or sells, including item types such as a service
     * item, inventory item, or special calculation item like a discount item or
     * sales-tax item.
     */
    itemId?: string;

    /**
     * The quantity of the item group associated with this item group line. This field
     * cannot be cleared.
     *
     * **NOTE**: Do not use this field if the associated item group is a discount item
     * group.
     */
    quantity?: number;

    /**
     * The unit-of-measure used for the `quantity` in this item group line. Must be a
     * valid unit within the item's available units of measure.
     *
     * Maximum length: 31 characters.
     */
    unitOfMeasure?: string;
  }
}

export interface ItemGroupRetrieveParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: The owners whose custom fields to return on item groups. Defaults
   * to `["0"]`, the public custom fields people create and see in QuickBooks. For an
   * application's private custom fields, list its owner ID, a GUID in braces. Only
   * listed owners are returned, so keep `"0"` for the public ones. QuickBooks
   * rejects the whole request if a listed private owner has no custom fields for
   * item groups.
   */
  customFieldOwnerIds?: Array<string>;
}

export interface ItemGroupUpdateParams {
  /**
   * Body param: The current QuickBooks-assigned revision number of the item group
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
   * Body param: The item group's barcode.
   */
  barcode?: ItemGroupUpdateParams.Barcode;

  /**
   * Body param: When `true`, removes all existing item lines associated with this
   * item group. To modify or add individual item lines, use the field `lines`
   * instead.
   */
  clearItemLines?: boolean;

  /**
   * Body param: The item group's description that will appear on sales forms that
   * include this item.
   *
   * Maximum length: 4095 characters.
   */
  description?: string;

  /**
   * Body param: Indicates whether to allow changing the item group's unit-of-measure
   * set (using the `unitOfMeasureSetId` field) when the base unit of the new
   * unit-of-measure set does not match that of the currently assigned set. Without
   * setting this field to `true` in this scenario, the request will fail with an
   * error; hence, this field is equivalent to accepting the warning prompt in the
   * QuickBooks UI.
   *
   * **NOTE**: Changing the base unit requires you to update the item's
   * quantities-on-hand and cost to reflect the new unit; otherwise, these values
   * will be inaccurate. Alternatively, consider creating a new item with the desired
   * unit-of-measure set and deactivating the old item.
   */
  forceUnitOfMeasureChange?: boolean;

  /**
   * Body param: Indicates whether this item group is active. Inactive objects are
   * typically hidden from views and reports in QuickBooks. Defaults to `true`.
   */
  isActive?: boolean;

  /**
   * Body param: The item lines in this item group.
   */
  lines?: Array<ItemGroupUpdateParams.Line>;

  /**
   * Body param: The case-insensitive unique name of this item group, unique across
   * all item groups.
   *
   * **NOTE**: Item groups do not have a `fullName` field because they are not
   * hierarchical objects, which is why `name` is unique for them but not for objects
   * that have parents.
   *
   * Maximum length: 31 characters.
   */
  name?: string;

  /**
   * Body param: Indicates whether the individual items in this item group and their
   * separate amounts appear on printed forms.
   */
  shouldPrintItemsInGroup?: boolean;

  /**
   * Body param: The unit-of-measure set associated with this item group, which
   * consists of a base unit and related units.
   *
   * **IMPORTANT**: Right after QuickBooks Desktop launches, it can briefly report an
   * alternate `id` for a unit-of-measure set, so match on `fullName` when joining to
   * the unit-of-measure sets list.
   */
  unitOfMeasureSetId?: string;
}

export namespace ItemGroupUpdateParams {
  /**
   * The item group's barcode.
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

  export interface Line {
    /**
     * The item associated with this item group line. This can refer to any good or
     * service that the business buys or sells, including item types such as a service
     * item, inventory item, or special calculation item like a discount item or
     * sales-tax item.
     */
    itemId?: string;

    /**
     * The quantity of the item group associated with this item group line. This field
     * cannot be cleared.
     *
     * **NOTE**: Do not use this field if the associated item group is a discount item
     * group.
     */
    quantity?: number;

    /**
     * The unit-of-measure used for the `quantity` in this item group line. Must be a
     * valid unit within the item's available units of measure.
     *
     * Maximum length: 31 characters.
     */
    unitOfMeasure?: string;
  }
}

export interface ItemGroupListParams extends CursorPageParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: The owners whose custom fields to return on item groups. Defaults
   * to `["0"]`, the public custom fields people create and see in QuickBooks. For an
   * application's private custom fields, list its owner ID, a GUID in braces. Only
   * listed owners are returned, so keep `"0"` for the public ones. QuickBooks
   * rejects the whole request if a listed private owner has no custom fields for
   * item groups.
   */
  customFieldOwnerIds?: Array<string>;

  /**
   * Query param: Filter for specific item groups by their QuickBooks-assigned unique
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
   * Query param: Filter for item groups whose `name` contains this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameStartsWith` or
   * `nameEndsWith`.
   */
  nameContains?: string;

  /**
   * Query param: Filter for item groups whose `name` ends with this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains` or
   * `nameStartsWith`.
   */
  nameEndsWith?: string;

  /**
   * Query param: Filter for item groups whose `name` sorts at or after this value
   * (inclusive), compared case-insensitively in QuickBooks' sort order: punctuation
   * first, then digits, then letters.
   *
   * When you set `nameFrom` or `nameTo`, QuickBooks returns item groups sorted by
   * `name` in that order; without either, the order is not guaranteed. To page
   * through item groups by name, see
   * [Paging by name](https://docs.conductor.is/api-ref/pagination#paging-by-name).
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains`,
   * `nameStartsWith`, or `nameEndsWith`.
   */
  nameFrom?: string;

  /**
   * Query param: Filter for specific item groups by their name(s), case-insensitive.
   * Like `id`, `name` is a unique identifier for an item group.
   *
   * **IMPORTANT**: If you include this parameter, QuickBooks will ignore all other
   * query parameters for this request.
   *
   * **NOTE**: If any of the values you specify in this parameter are not found, the
   * request will return an error.
   */
  names?: Array<string>;

  /**
   * Query param: Filter for item groups whose `name` starts with this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains` or
   * `nameEndsWith`.
   */
  nameStartsWith?: string;

  /**
   * Query param: Filter for item groups whose `name` sorts at or before this value
   * (inclusive), compared case-insensitively in QuickBooks' sort order: punctuation
   * first, then digits, then letters. If you also set `nameFrom`, it must not sort
   * after this value, or QuickBooks returns an error.
   *
   * When you set `nameFrom` or `nameTo`, QuickBooks returns item groups sorted by
   * `name` in that order; without either, the order is not guaranteed.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains`,
   * `nameStartsWith`, or `nameEndsWith`.
   */
  nameTo?: string;

  /**
   * Query param: Filter for item groups that are active, inactive, or both.
   */
  status?: 'active' | 'all' | 'inactive';

  /**
   * Query param: Filter for item groups updated on or after this date/time. Accepts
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
   * Query param: Filter for item groups updated on or before this date/time. Accepts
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

export interface ItemGroupCountParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: Filter for item groups whose `name` contains this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameStartsWith` or
   * `nameEndsWith`.
   */
  nameContains?: string;

  /**
   * Query param: Filter for item groups whose `name` ends with this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains` or
   * `nameStartsWith`.
   */
  nameEndsWith?: string;

  /**
   * Query param: Filter for item groups whose `name` sorts at or after this value
   * (inclusive), compared case-insensitively in QuickBooks' sort order: punctuation
   * first, then digits, then letters.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains`,
   * `nameStartsWith`, or `nameEndsWith`.
   */
  nameFrom?: string;

  /**
   * Query param: Filter for item groups whose `name` starts with this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains` or
   * `nameEndsWith`.
   */
  nameStartsWith?: string;

  /**
   * Query param: Filter for item groups whose `name` sorts at or before this value
   * (inclusive), compared case-insensitively in QuickBooks' sort order: punctuation
   * first, then digits, then letters. If you also set `nameFrom`, it must not sort
   * after this value, or QuickBooks returns an error.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains`,
   * `nameStartsWith`, or `nameEndsWith`.
   */
  nameTo?: string;

  /**
   * Query param: Filter for item groups that are active, inactive, or both.
   */
  status?: 'active' | 'all' | 'inactive';

  /**
   * Query param: Filter for item groups updated on or after this date/time. Accepts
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
   * Query param: Filter for item groups updated on or before this date/time. Accepts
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

export interface ItemGroupSetCustomFieldsParams {
  /**
   * Body param: The custom field values to set or clear on the item group. Custom
   * fields you leave out keep their values.
   */
  customFields: Array<ItemGroupSetCustomFieldsParams.CustomField>;

  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;
}

export namespace ItemGroupSetCustomFieldsParams {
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

export declare namespace ItemGroups {
  export {
    type ItemGroup as ItemGroup,
    type ItemGroupsCursorPage as ItemGroupsCursorPage,
    type ItemGroupCreateParams as ItemGroupCreateParams,
    type ItemGroupRetrieveParams as ItemGroupRetrieveParams,
    type ItemGroupUpdateParams as ItemGroupUpdateParams,
    type ItemGroupListParams as ItemGroupListParams,
    type ItemGroupCountParams as ItemGroupCountParams,
    type ItemGroupSetCustomFieldsParams as ItemGroupSetCustomFieldsParams,
  };
}
