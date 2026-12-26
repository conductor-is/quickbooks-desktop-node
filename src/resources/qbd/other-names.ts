// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class OtherNames extends APIResource {
  /**
   * Creates a new other-name.
   *
   * @example
   * ```ts
   * const otherName = await conductor.qbd.otherNames.create({
   *   name: 'John Doe',
   *   conductorEndUserId: 'end_usr_1234567abcdefg',
   * });
   * ```
   */
  create(params: OtherNameCreateParams, options?: RequestOptions): APIPromise<OtherName> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post('/quickbooks-desktop/other-names', {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Retrieves an other-name by ID.
   *
   * **IMPORTANT:** If you need to fetch multiple specific other-names by ID, use the
   * list endpoint instead with the `ids` parameter. It accepts an array of IDs so
   * you can batch the request into a single call, which is significantly faster.
   *
   * @example
   * ```ts
   * const otherName = await conductor.qbd.otherNames.retrieve(
   *   '80000001-1234567890',
   *   { conductorEndUserId: 'end_usr_1234567abcdefg' },
   * );
   * ```
   */
  retrieve(id: string, params: OtherNameRetrieveParams, options?: RequestOptions): APIPromise<OtherName> {
    const { conductorEndUserId, ...query } = params;
    return this._client.get(path`/quickbooks-desktop/other-names/${id}`, {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Updates an existing other-name.
   *
   * @example
   * ```ts
   * const otherName = await conductor.qbd.otherNames.update(
   *   '80000001-1234567890',
   *   {
   *     revisionNumber: '1721172183',
   *     conductorEndUserId: 'end_usr_1234567abcdefg',
   *   },
   * );
   * ```
   */
  update(id: string, params: OtherNameUpdateParams, options?: RequestOptions): APIPromise<OtherName> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post(path`/quickbooks-desktop/other-names/${id}`, {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Returns a list of other-names.
   *
   * **NOTE:** QuickBooks Desktop does not support pagination for other-names; hence,
   * there is no `cursor` parameter. Users typically have few other-names.
   *
   * @example
   * ```ts
   * const otherNames = await conductor.qbd.otherNames.list({
   *   conductorEndUserId: 'end_usr_1234567abcdefg',
   * });
   * ```
   */
  list(params: OtherNameListParams, options?: RequestOptions): APIPromise<OtherNameListResponse> {
    const { conductorEndUserId, ...query } = params;
    return this._client.get('/quickbooks-desktop/other-names', {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Returns the total number of other-names that match your filters, without
   * fetching the records themselves. It accepts only the list operation's filter
   * parameters. Only paginated lists return `remainingCount`, the number of records
   * left after the current page.
   *
   * @example
   * ```ts
   * const count = await conductor.qbd.otherNames.count({
   *   conductorEndUserId: 'end_usr_1234567abcdefg',
   * });
   * ```
   */
  count(params: OtherNameCountParams, options?: RequestOptions): APIPromise<Shared.Count> {
    const { conductorEndUserId, ...query } = params;
    return this._client.get('/quickbooks-desktop/other-names/count', {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Sets or clears custom field values on an other-name. Each value you send
   * replaces the existing value of its custom field. To clear a custom field's
   * existing value, send an empty string. Custom fields you omit from your request
   * keep their existing values.
   *
   * If the request fails, QuickBooks may still have saved some of the values you
   * sent, because it saves each value separately. The error names the custom fields
   * QuickBooks did not save. You can safely send the same request again.
   *
   * **NOTE**: This request has no `revisionNumber` parameter, but it still updates
   * the other-name's `revisionNumber`. Use the `revisionNumber` returned in the
   * response for your next update.
   *
   * @example
   * ```ts
   * const otherName =
   *   await conductor.qbd.otherNames.setCustomFields(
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
    params: OtherNameSetCustomFieldsParams,
    options?: RequestOptions,
  ): APIPromise<OtherName> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post(path`/quickbooks-desktop/other-names/${id}/set-custom-fields`, {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }
}

export interface OtherName {
  /**
   * The unique identifier assigned by QuickBooks to this other-name. This ID is
   * unique across all other-names but not across different QuickBooks object types.
   */
  id: string;

  /**
   * The other-name's account number, which appears in the QuickBooks chart of
   * accounts, reports, and graphs.
   *
   * Note that if the "Use Account Numbers" preference is turned off in QuickBooks,
   * the account number may not be visible in the user interface, but it can still be
   * set and retrieved through the API.
   */
  accountNumber: string | null;

  /**
   * The other-name's address.
   */
  address: OtherName.Address | null;

  /**
   * The name of a alternate contact person for this other-name.
   */
  alternateContact: string | null;

  /**
   * The other-name's alternate telephone number.
   */
  alternatePhone: string | null;

  /**
   * The name of the company associated with this other-name. This name is used on
   * invoices, checks, and other forms.
   */
  companyName: string | null;

  /**
   * The name of the primary contact person for this other-name.
   */
  contact: string | null;

  /**
   * The date and time when this other-name was created, in ISO 8601 format
   * (YYYY-MM-DDThh:mm:ss±hh:mm), which QuickBooks Desktop interprets in the local
   * timezone of the end-user's computer.
   */
  createdAt: string;

  /**
   * The custom fields that have a value on this other-name, for the owners named in
   * the request's `customFieldOwnerIds` (by default, the public custom fields).
   *
   * **NOTE**: To set or clear custom field values, use the set-custom-fields
   * endpoint. An update cannot change them, and its response returns this as an
   * empty array even when values exist; retrieve the record to see them.
   */
  customFields: Array<OtherName.CustomField>;

  /**
   * The other-name's email address.
   */
  email: string | null;

  /**
   * A globally unique identifier (GUID) you, the developer, can provide for tracking
   * this object in your external system. This field is immutable and can only be set
   * during object creation.
   */
  externalId: string | null;

  /**
   * The other-name's fax number.
   */
  fax: string | null;

  /**
   * The first name of the contact person for this other-name.
   */
  firstName: string | null;

  /**
   * Indicates whether this other-name is active. Inactive objects are typically
   * hidden from views and reports in QuickBooks. Defaults to `true`.
   */
  isActive: boolean;

  /**
   * The last name of the contact person for this other-name.
   */
  lastName: string | null;

  /**
   * The middle name of the contact person for this other-name.
   */
  middleName: string | null;

  /**
   * The case-insensitive unique name of this other-name, unique across all
   * other-names.
   *
   * **NOTE**: Other-names do not have a `fullName` field because they are not
   * hierarchical objects, which is why `name` is unique for them but not for objects
   * that have parents.
   */
  name: string;

  /**
   * A note or comment about this other-name.
   */
  note: string | null;

  /**
   * The type of object. This value is always `"qbd_other_name"`.
   */
  objectType: 'qbd_other_name';

  /**
   * The other-name's primary telephone number.
   */
  phone: string | null;

  /**
   * The current QuickBooks-assigned revision number of this other-name object, which
   * changes each time the object is modified. When updating this object, you must
   * provide the most recent `revisionNumber` to ensure you're working with the
   * latest data; otherwise, the update will return an error.
   */
  revisionNumber: string;

  /**
   * The formal salutation title that precedes the name of the contact person for
   * this other-name, such as "Mr.", "Ms.", or "Dr.".
   */
  salutation: string | null;

  /**
   * The date and time when this other-name was last updated, in ISO 8601 format
   * (YYYY-MM-DDThh:mm:ss±hh:mm), which QuickBooks Desktop interprets in the local
   * timezone of the end-user's computer.
   */
  updatedAt: string;
}

export namespace OtherName {
  /**
   * The other-name's address.
   */
  export interface Address {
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
}

export interface OtherNameListResponse {
  /**
   * The array of other-names.
   */
  data: Array<OtherName>;

  /**
   * The type of object. This value is always `"list"`.
   */
  objectType: 'list';

  /**
   * The endpoint URL where this list can be accessed.
   */
  url: string;
}

export interface OtherNameCreateParams {
  /**
   * Body param: The case-insensitive unique name of this other-name, unique across
   * all other-names.
   *
   * **NOTE**: Other-names do not have a `fullName` field because they are not
   * hierarchical objects, which is why `name` is unique for them but not for objects
   * that have parents.
   *
   * Maximum length: 41 characters.
   */
  name: string;

  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Body param: The other-name's account number, which appears in the QuickBooks
   * chart of accounts, reports, and graphs.
   *
   * Note that if the "Use Account Numbers" preference is turned off in QuickBooks,
   * the account number may not be visible in the user interface, but it can still be
   * set and retrieved through the API.
   *
   * Maximum length: 99 characters.
   */
  accountNumber?: string;

  /**
   * Body param: The other-name's address.
   */
  address?: OtherNameCreateParams.Address;

  /**
   * Body param: The name of a alternate contact person for this other-name.
   *
   * Maximum length: 41 characters.
   */
  alternateContact?: string;

  /**
   * Body param: The other-name's alternate telephone number.
   *
   * Maximum length: 21 characters.
   */
  alternatePhone?: string;

  /**
   * Body param: The name of the company associated with this other-name. This name
   * is used on invoices, checks, and other forms.
   *
   * Maximum length: 41 characters.
   */
  companyName?: string;

  /**
   * Body param: The name of the primary contact person for this other-name.
   *
   * Maximum length: 41 characters.
   */
  contact?: string;

  /**
   * Body param: The other-name's email address.
   *
   * Maximum length: 1023 characters.
   */
  email?: string;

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
   * Body param: The other-name's fax number.
   *
   * Maximum length: 21 characters.
   */
  fax?: string;

  /**
   * Body param: The first name of the contact person for this other-name.
   *
   * Maximum length: 25 characters.
   */
  firstName?: string;

  /**
   * Body param: Indicates whether this other-name is active. Inactive objects are
   * typically hidden from views and reports in QuickBooks. Defaults to `true`.
   */
  isActive?: boolean;

  /**
   * Body param: The last name of the contact person for this other-name.
   *
   * Maximum length: 25 characters.
   */
  lastName?: string;

  /**
   * Body param: The middle name of the contact person for this other-name.
   *
   * Maximum length: 5 characters.
   */
  middleName?: string;

  /**
   * Body param: A note or comment about this other-name.
   *
   * Maximum length: 4095 characters.
   */
  note?: string;

  /**
   * Body param: The other-name's primary telephone number.
   *
   * Maximum length: 21 characters.
   */
  phone?: string;

  /**
   * Body param: The formal salutation title that precedes the name of the contact
   * person for this other-name, such as "Mr.", "Ms.", or "Dr.".
   *
   * Maximum length: 15 characters.
   */
  salutation?: string;
}

export namespace OtherNameCreateParams {
  /**
   * The other-name's address.
   */
  export interface Address {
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

export interface OtherNameRetrieveParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: The owners whose custom fields to return on other-names. Defaults
   * to `["0"]`, the public custom fields people create and see in QuickBooks. For an
   * application's private custom fields, list its owner ID, a GUID in braces. Only
   * listed owners are returned, so keep `"0"` for the public ones. QuickBooks
   * rejects the whole request if a listed private owner has no custom fields for
   * other-names.
   */
  customFieldOwnerIds?: Array<string>;
}

export interface OtherNameUpdateParams {
  /**
   * Body param: The current QuickBooks-assigned revision number of the other-name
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
   * Body param: The other-name's account number, which appears in the QuickBooks
   * chart of accounts, reports, and graphs.
   *
   * Note that if the "Use Account Numbers" preference is turned off in QuickBooks,
   * the account number may not be visible in the user interface, but it can still be
   * set and retrieved through the API.
   *
   * Maximum length: 99 characters.
   */
  accountNumber?: string;

  /**
   * Body param: The other-name's address.
   */
  address?: OtherNameUpdateParams.Address;

  /**
   * Body param: The name of a alternate contact person for this other-name.
   *
   * Maximum length: 41 characters.
   */
  alternateContact?: string;

  /**
   * Body param: The other-name's alternate telephone number.
   *
   * Maximum length: 21 characters.
   */
  alternatePhone?: string;

  /**
   * Body param: The name of the company associated with this other-name. This name
   * is used on invoices, checks, and other forms.
   *
   * Maximum length: 41 characters.
   */
  companyName?: string;

  /**
   * Body param: The name of the primary contact person for this other-name.
   *
   * Maximum length: 41 characters.
   */
  contact?: string;

  /**
   * Body param: The other-name's email address.
   *
   * Maximum length: 1023 characters.
   */
  email?: string;

  /**
   * Body param: The other-name's fax number.
   *
   * Maximum length: 21 characters.
   */
  fax?: string;

  /**
   * Body param: The first name of the contact person for this other-name.
   *
   * Maximum length: 25 characters.
   */
  firstName?: string;

  /**
   * Body param: Indicates whether this other-name is active. Inactive objects are
   * typically hidden from views and reports in QuickBooks. Defaults to `true`.
   */
  isActive?: boolean;

  /**
   * Body param: The last name of the contact person for this other-name.
   *
   * Maximum length: 25 characters.
   */
  lastName?: string;

  /**
   * Body param: The middle name of the contact person for this other-name.
   *
   * Maximum length: 5 characters.
   */
  middleName?: string;

  /**
   * Body param: The case-insensitive unique name of this other-name, unique across
   * all other-names.
   *
   * **NOTE**: Other-names do not have a `fullName` field because they are not
   * hierarchical objects, which is why `name` is unique for them but not for objects
   * that have parents.
   *
   * Maximum length: 41 characters.
   */
  name?: string;

  /**
   * Body param: A note or comment about this other-name.
   *
   * Maximum length: 4095 characters.
   */
  note?: string;

  /**
   * Body param: The other-name's primary telephone number.
   *
   * Maximum length: 21 characters.
   */
  phone?: string;

  /**
   * Body param: The formal salutation title that precedes the name of the contact
   * person for this other-name, such as "Mr.", "Ms.", or "Dr.".
   *
   * Maximum length: 15 characters.
   */
  salutation?: string;
}

export namespace OtherNameUpdateParams {
  /**
   * The other-name's address.
   */
  export interface Address {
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

export interface OtherNameListParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: The owners whose custom fields to return on other-names. Defaults
   * to `["0"]`, the public custom fields people create and see in QuickBooks. For an
   * application's private custom fields, list its owner ID, a GUID in braces. Only
   * listed owners are returned, so keep `"0"` for the public ones. QuickBooks
   * rejects the whole request if a listed private owner has no custom fields for
   * other-names.
   */
  customFieldOwnerIds?: Array<string>;

  /**
   * Query param: Filter for specific other-names by their QuickBooks-assigned unique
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
   * Query param: The maximum number of objects to return.
   *
   * **IMPORTANT**: QuickBooks Desktop does not support cursor-based pagination for
   * other-names, so this parameter only limits the response size. To page through
   * other-names by name, see
   * [Paging by name](https://docs.conductor.is/api-ref/pagination#paging-by-name).
   *
   * When this parameter is omitted, the endpoint returns all other-names without
   * limit, unlike paginated endpoints which default to 150 records.
   */
  limit?: number;

  /**
   * Query param: Filter for other-names whose `name` contains this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameStartsWith` or
   * `nameEndsWith`.
   */
  nameContains?: string;

  /**
   * Query param: Filter for other-names whose `name` ends with this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains` or
   * `nameStartsWith`.
   */
  nameEndsWith?: string;

  /**
   * Query param: Filter for other-names whose `name` sorts at or after this value
   * (inclusive), compared case-insensitively in QuickBooks' sort order: punctuation
   * first, then digits, then letters.
   *
   * When you set `nameFrom` or `nameTo`, QuickBooks returns other-names sorted by
   * `name` in that order; without either, the order is not guaranteed. To page
   * through other-names by name, see
   * [Paging by name](https://docs.conductor.is/api-ref/pagination#paging-by-name).
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains`,
   * `nameStartsWith`, or `nameEndsWith`.
   */
  nameFrom?: string;

  /**
   * Query param: Filter for specific other-names by their name(s), case-insensitive.
   * Like `id`, `name` is a unique identifier for an other-name.
   *
   * **IMPORTANT**: If you include this parameter, QuickBooks will ignore all other
   * query parameters for this request.
   *
   * **NOTE**: If any of the values you specify in this parameter are not found, the
   * request will return an error.
   */
  names?: Array<string>;

  /**
   * Query param: Filter for other-names whose `name` starts with this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains` or
   * `nameEndsWith`.
   */
  nameStartsWith?: string;

  /**
   * Query param: Filter for other-names whose `name` sorts at or before this value
   * (inclusive), compared case-insensitively in QuickBooks' sort order: punctuation
   * first, then digits, then letters. If you also set `nameFrom`, it must not sort
   * after this value, or QuickBooks returns an error.
   *
   * When you set `nameFrom` or `nameTo`, QuickBooks returns other-names sorted by
   * `name` in that order; without either, the order is not guaranteed.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains`,
   * `nameStartsWith`, or `nameEndsWith`.
   */
  nameTo?: string;

  /**
   * Query param: Filter for other-names that are active, inactive, or both.
   */
  status?: 'active' | 'all' | 'inactive';

  /**
   * Query param: Filter for other-names updated on or after this date/time. Accepts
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
   * Query param: Filter for other-names updated on or before this date/time. Accepts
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

export interface OtherNameCountParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: Filter for other-names whose `name` contains this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameStartsWith` or
   * `nameEndsWith`.
   */
  nameContains?: string;

  /**
   * Query param: Filter for other-names whose `name` ends with this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains` or
   * `nameStartsWith`.
   */
  nameEndsWith?: string;

  /**
   * Query param: Filter for other-names whose `name` sorts at or after this value
   * (inclusive), compared case-insensitively in QuickBooks' sort order: punctuation
   * first, then digits, then letters.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains`,
   * `nameStartsWith`, or `nameEndsWith`.
   */
  nameFrom?: string;

  /**
   * Query param: Filter for other-names whose `name` starts with this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains` or
   * `nameEndsWith`.
   */
  nameStartsWith?: string;

  /**
   * Query param: Filter for other-names whose `name` sorts at or before this value
   * (inclusive), compared case-insensitively in QuickBooks' sort order: punctuation
   * first, then digits, then letters. If you also set `nameFrom`, it must not sort
   * after this value, or QuickBooks returns an error.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains`,
   * `nameStartsWith`, or `nameEndsWith`.
   */
  nameTo?: string;

  /**
   * Query param: Filter for other-names that are active, inactive, or both.
   */
  status?: 'active' | 'all' | 'inactive';

  /**
   * Query param: Filter for other-names updated on or after this date/time. Accepts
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
   * Query param: Filter for other-names updated on or before this date/time. Accepts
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

export interface OtherNameSetCustomFieldsParams {
  /**
   * Body param: The custom field values to set or clear on the other-name. Custom
   * fields you leave out keep their values.
   */
  customFields: Array<OtherNameSetCustomFieldsParams.CustomField>;

  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;
}

export namespace OtherNameSetCustomFieldsParams {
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

export declare namespace OtherNames {
  export {
    type OtherName as OtherName,
    type OtherNameListResponse as OtherNameListResponse,
    type OtherNameCreateParams as OtherNameCreateParams,
    type OtherNameRetrieveParams as OtherNameRetrieveParams,
    type OtherNameUpdateParams as OtherNameUpdateParams,
    type OtherNameListParams as OtherNameListParams,
    type OtherNameCountParams as OtherNameCountParams,
    type OtherNameSetCustomFieldsParams as OtherNameSetCustomFieldsParams,
  };
}
