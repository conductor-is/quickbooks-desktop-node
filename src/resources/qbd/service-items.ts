// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as QbdAPI from './qbd';
import { APIPromise } from '../../core/api-promise';
import { CursorPage, type CursorPageParams, PagePromise } from '../../core/pagination';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class ServiceItems extends APIResource {
  /**
   * Creates a new service item.
   *
   * @example
   * ```ts
   * const serviceItem = await conductor.qbd.serviceItems.create(
   *   {
   *     name: 'Web-Design',
   *     conductorEndUserId: 'end_usr_1234567abcdefg',
   *   },
   * );
   * ```
   */
  create(params: ServiceItemCreateParams, options?: RequestOptions): APIPromise<ServiceItem> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post('/quickbooks-desktop/service-items', {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Retrieves a service item by ID.
   *
   * **IMPORTANT**: If you need to fetch multiple specific service items by ID, use
   * the list endpoint instead with the `ids` parameter. It accepts an array of IDs
   * so you can batch the request into a single call, which is significantly faster.
   *
   * @example
   * ```ts
   * const serviceItem =
   *   await conductor.qbd.serviceItems.retrieve(
   *     '80000001-1234567890',
   *     { conductorEndUserId: 'end_usr_1234567abcdefg' },
   *   );
   * ```
   */
  retrieve(id: string, params: ServiceItemRetrieveParams, options?: RequestOptions): APIPromise<ServiceItem> {
    const { conductorEndUserId, ...query } = params;
    return this._client.get(path`/quickbooks-desktop/service-items/${id}`, {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Updates a service item’s details, including its accounts and unit-of-measure
   * set. QuickBooks won’t let you convert a sell-only service into a buy-and-sell
   * service (or the reverse); create a separate item instead. If you’re switching
   * the unit of measure, set `forceUnitOfMeasureChange` so QuickBooks replaces it on
   * existing forms.
   *
   * @example
   * ```ts
   * const serviceItem = await conductor.qbd.serviceItems.update(
   *   '80000001-1234567890',
   *   {
   *     revisionNumber: '1721172183',
   *     conductorEndUserId: 'end_usr_1234567abcdefg',
   *   },
   * );
   * ```
   */
  update(id: string, params: ServiceItemUpdateParams, options?: RequestOptions): APIPromise<ServiceItem> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post(path`/quickbooks-desktop/service-items/${id}`, {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Returns a list of service items. Use the `cursor` parameter to paginate through
   * the results.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const serviceItem of conductor.qbd.serviceItems.list(
   *   { conductorEndUserId: 'end_usr_1234567abcdefg' },
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    params: ServiceItemListParams,
    options?: RequestOptions,
  ): PagePromise<ServiceItemsCursorPage, ServiceItem> {
    const { conductorEndUserId, ...query } = params;
    return this._client.getAPIList('/quickbooks-desktop/service-items', CursorPage<ServiceItem>, {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Returns the total number of service items that match your filters, without
   * fetching the records themselves. It accepts only the list operation's filter
   * parameters. Only paginated lists return `remainingCount`, the number of records
   * left after the current page.
   *
   * @example
   * ```ts
   * const count = await conductor.qbd.serviceItems.count({
   *   conductorEndUserId: 'end_usr_1234567abcdefg',
   * });
   * ```
   */
  count(params: ServiceItemCountParams, options?: RequestOptions): APIPromise<QbdAPI.Count> {
    const { conductorEndUserId, ...query } = params;
    return this._client.get('/quickbooks-desktop/service-items/count', {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Sets or clears custom field values on a service item. Each value you send
   * replaces the existing value of its custom field. To clear a custom field's
   * existing value, send an empty string. Custom fields you omit from your request
   * keep their existing values.
   *
   * If the request fails, QuickBooks may still have saved some of the values you
   * sent, because it saves each value separately. The error names the custom fields
   * QuickBooks did not save. You can safely send the same request again.
   *
   * **NOTE**: This request has no `revisionNumber` parameter, but it still updates
   * the service item's `revisionNumber`. Use the `revisionNumber` returned in the
   * response for your next update.
   *
   * @example
   * ```ts
   * const serviceItem =
   *   await conductor.qbd.serviceItems.setCustomFields(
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
    params: ServiceItemSetCustomFieldsParams,
    options?: RequestOptions,
  ): APIPromise<ServiceItem> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post(path`/quickbooks-desktop/service-items/${id}/set-custom-fields`, {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }
}

export type ServiceItemsCursorPage = CursorPage<ServiceItem>;

export interface ServiceItem {
  /**
   * The unique identifier assigned by QuickBooks to this service item. This ID is
   * unique across all service items but not across different QuickBooks object
   * types.
   */
  id: string;

  /**
   * The service item's barcode.
   */
  barcode: string | null;

  /**
   * The service item's class. Classes can be used to categorize objects into
   * meaningful segments, such as department, location, or type of work. In
   * QuickBooks, class tracking is off by default.
   */
  class: ServiceItem.Class | null;

  /**
   * The date and time when this service item was created, in ISO 8601 format
   * (YYYY-MM-DDThh:mm:ss±hh:mm), which QuickBooks Desktop interprets in the local
   * timezone of the end-user's computer.
   */
  createdAt: string;

  /**
   * The custom fields that have a value on this service item, for the owners named
   * in the request's `customFieldOwnerIds` (by default, the public custom fields).
   *
   * **NOTE**: To set or clear custom field values, use the set-custom-fields
   * endpoint. An update cannot change them, and its response returns this as an
   * empty array even when values exist; retrieve the record to see them.
   */
  customFields: Array<ServiceItem.CustomField>;

  /**
   * A globally unique identifier (GUID) you, the developer, can provide for tracking
   * this object in your external system. This field is immutable and can only be set
   * during object creation.
   */
  externalId: string | null;

  /**
   * The case-insensitive fully-qualified unique name of this service item, formed by
   * combining the names of its hierarchical parent objects with its own `name`,
   * separated by colons. For example, if a service item is under "Consulting" and
   * has the `name` "Web-Design", its `fullName` would be "Consulting:Web-Design".
   *
   * **NOTE**: Unlike `name`, `fullName` is guaranteed to be unique across all
   * service item objects. However, `fullName` can still be arbitrarily changed by
   * the QuickBooks user when they modify the underlying `name` field.
   */
  fullName: string;

  /**
   * Indicates whether this service item is active. Inactive objects are typically
   * hidden from views and reports in QuickBooks. Defaults to `true`.
   */
  isActive: boolean;

  /**
   * The case-insensitive name of this service item. Not guaranteed to be unique
   * because it does not include the names of its hierarchical parent objects like
   * `fullName` does. For example, two service items could both have the `name`
   * "Web-Design", but they could have unique `fullName` values, such as
   * "Consulting:Web-Design" and "Contracting:Web-Design".
   */
  name: string;

  /**
   * The type of object. This value is always `"qbd_service_item"`.
   */
  objectType: 'qbd_service_item';

  /**
   * The parent service item one level above this one in the hierarchy. For example,
   * if this service item has a `fullName` of "Consulting:Web-Design", its parent has
   * a `fullName` of "Consulting". If this service item is at the top level, this
   * field will be `null`.
   */
  parent: ServiceItem.Parent | null;

  /**
   * The current QuickBooks-assigned revision number of this service item object,
   * which changes each time the object is modified. When updating this object, you
   * must provide the most recent `revisionNumber` to ensure you're working with the
   * latest data; otherwise, the update will return an error.
   */
  revisionNumber: string;

  /**
   * Details for service items that are both purchased and sold, such as reimbursable
   * expenses or inventory items that are bought from vendors and sold to customers.
   *
   * **IMPORTANT**: A service item will have either `salesAndPurchaseDetails` or
   * `salesOrPurchaseDetails`, but never both because an item cannot have both
   * configurations.
   */
  salesAndPurchaseDetails: ServiceItem.SalesAndPurchaseDetails | null;

  /**
   * Details for service items that are exclusively sold or exclusively purchased,
   * but not both. This typically applies to non-inventory items (like a purchased
   * office supply that isn't resold) or service items (like consulting services that
   * are sold but not purchased).
   *
   * **IMPORTANT**: A service item will have either `salesAndPurchaseDetails` or
   * `salesOrPurchaseDetails`, but never both because an item cannot have both
   * configurations.
   */
  salesOrPurchaseDetails: ServiceItem.SalesOrPurchaseDetails | null;

  /**
   * The default sales-tax code for this service item, determining whether it is
   * taxable or non-taxable. This can be overridden at the transaction-line level.
   *
   * Default codes include "Non" (non-taxable) and "Tax" (taxable), but custom codes
   * can also be created in QuickBooks Desktop. If QuickBooks Desktop is not set up
   * to charge sales tax (via the "Do You Charge Sales Tax?" preference), it assigns
   * the default non-taxable sales-tax code configured in the company file to all
   * sales.
   */
  salesTaxCode: ServiceItem.SalesTaxCode | null;

  /**
   * The depth level of this service item in the hierarchy. A top-level service item
   * has a `sublevel` of 0; each subsequent sublevel increases this number by 1. For
   * example, a service item with a `fullName` of "Consulting:Web-Design" would have
   * a `sublevel` of 1.
   */
  sublevel: number;

  /**
   * The unit-of-measure set associated with this service item, which consists of a
   * base unit and related units.
   *
   * **IMPORTANT**: Right after QuickBooks Desktop launches, it can briefly report an
   * alternate `id` for a unit-of-measure set, so match on `fullName` when joining to
   * the unit-of-measure sets list.
   */
  unitOfMeasureSet: ServiceItem.UnitOfMeasureSet | null;

  /**
   * The date and time when this service item was last updated, in ISO 8601 format
   * (YYYY-MM-DDThh:mm:ss±hh:mm), which QuickBooks Desktop interprets in the local
   * timezone of the end-user's computer.
   */
  updatedAt: string;
}

export namespace ServiceItem {
  /**
   * The service item's class. Classes can be used to categorize objects into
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
   * The parent service item one level above this one in the hierarchy. For example,
   * if this service item has a `fullName` of "Consulting:Web-Design", its parent has
   * a `fullName` of "Consulting". If this service item is at the top level, this
   * field will be `null`.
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
   * Details for service items that are both purchased and sold, such as reimbursable
   * expenses or inventory items that are bought from vendors and sold to customers.
   *
   * **IMPORTANT**: A service item will have either `salesAndPurchaseDetails` or
   * `salesOrPurchaseDetails`, but never both because an item cannot have both
   * configurations.
   */
  export interface SalesAndPurchaseDetails {
    /**
     * The expense account used to track costs from purchases of this item.
     */
    expenseAccount: SalesAndPurchaseDetails.ExpenseAccount | null;

    /**
     * The income account used to track revenue from sales of this item.
     */
    incomeAccount: SalesAndPurchaseDetails.IncomeAccount | null;

    /**
     * The preferred vendor from whom this item is typically purchased.
     */
    preferredVendor: SalesAndPurchaseDetails.PreferredVendor | null;

    /**
     * The cost at which this item is purchased from vendors, represented as a decimal
     * string.
     */
    purchaseCost: string | null;

    /**
     * The description of this item that appears on purchase forms (e.g., checks,
     * bills, item receipts) when it is ordered or bought from vendors.
     */
    purchaseDescription: string | null;

    /**
     * The tax code applied to purchases of this item. Applicable in regions where
     * purchase taxes are used, such as Canada or the UK.
     */
    purchaseTaxCode: SalesAndPurchaseDetails.PurchaseTaxCode | null;

    /**
     * The description of this item that appears on sales forms (e.g., invoices, sales
     * receipts) when sold to customers.
     */
    salesDescription: string | null;

    /**
     * The price at which this item is sold to customers, represented as a decimal
     * string.
     */
    salesPrice: string | null;
  }

  export namespace SalesAndPurchaseDetails {
    /**
     * The expense account used to track costs from purchases of this item.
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

    /**
     * The income account used to track revenue from sales of this item.
     */
    export interface IncomeAccount {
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
     * The preferred vendor from whom this item is typically purchased.
     */
    export interface PreferredVendor {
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
     * The tax code applied to purchases of this item. Applicable in regions where
     * purchase taxes are used, such as Canada or the UK.
     */
    export interface PurchaseTaxCode {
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
   * Details for service items that are exclusively sold or exclusively purchased,
   * but not both. This typically applies to non-inventory items (like a purchased
   * office supply that isn't resold) or service items (like consulting services that
   * are sold but not purchased).
   *
   * **IMPORTANT**: A service item will have either `salesAndPurchaseDetails` or
   * `salesOrPurchaseDetails`, but never both because an item cannot have both
   * configurations.
   */
  export interface SalesOrPurchaseDetails {
    /**
     * A description of this item.
     */
    description: string | null;

    /**
     * The posting account to which transactions involving this item are posted. This
     * could be an income account when selling or an expense account when purchasing.
     */
    postingAccount: SalesOrPurchaseDetails.PostingAccount | null;

    /**
     * The price at which this item is purchased or sold, represented as a decimal
     * string.
     */
    price: string | null;

    /**
     * The price of this item expressed as a percentage, used instead of `price` when
     * the item's cost is calculated as a percentage of another amount. For example, a
     * service item that costs a percentage of another item's price.
     */
    pricePercentage: string | null;
  }

  export namespace SalesOrPurchaseDetails {
    /**
     * The posting account to which transactions involving this item are posted. This
     * could be an income account when selling or an expense account when purchasing.
     */
    export interface PostingAccount {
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
   * The default sales-tax code for this service item, determining whether it is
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

  /**
   * The unit-of-measure set associated with this service item, which consists of a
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

export interface ServiceItemCreateParams {
  /**
   * Body param: The case-insensitive name of this service item. Not guaranteed to be
   * unique because it does not include the names of its hierarchical parent objects
   * like `fullName` does. For example, two service items could both have the `name`
   * "Web-Design", but they could have unique `fullName` values, such as
   * "Consulting:Web-Design" and "Contracting:Web-Design".
   *
   * Maximum length: 31 characters.
   */
  name: string;

  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Body param: The service item's barcode.
   */
  barcode?: ServiceItemCreateParams.Barcode;

  /**
   * Body param: The service item's class. Classes can be used to categorize objects
   * into meaningful segments, such as department, location, or type of work. In
   * QuickBooks, class tracking is off by default.
   */
  classId?: string;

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
   * Body param: Indicates whether this service item is active. Inactive objects are
   * typically hidden from views and reports in QuickBooks. Defaults to `true`.
   */
  isActive?: boolean;

  /**
   * Body param: The parent service item one level above this one in the hierarchy.
   * For example, if this service item has a `fullName` of "Consulting:Web-Design",
   * its parent has a `fullName` of "Consulting". If this service item is at the top
   * level, this field will be `null`.
   */
  parentId?: string;

  /**
   * Body param: Details for service items that are both purchased and sold, such as
   * reimbursable expenses or inventory items that are bought from vendors and sold
   * to customers.
   *
   * **IMPORTANT**: You must specify either `salesAndPurchaseDetails` or
   * `salesOrPurchaseDetails` when creating a service item, but never both because an
   * item cannot have both configurations.
   */
  salesAndPurchaseDetails?: ServiceItemCreateParams.SalesAndPurchaseDetails;

  /**
   * Body param: Details for service items that are exclusively sold or exclusively
   * purchased, but not both. This typically applies to non-inventory items (like a
   * purchased office supply that isn't resold) or service items (like consulting
   * services that are sold but not purchased).
   *
   * **IMPORTANT**: You must specify either `salesOrPurchaseDetails` or
   * `salesAndPurchaseDetails` when creating a service item, but never both because
   * an item cannot have both configurations.
   */
  salesOrPurchaseDetails?: ServiceItemCreateParams.SalesOrPurchaseDetails;

  /**
   * Body param: The default sales-tax code for this service item, determining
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
   * Body param: The unit-of-measure set associated with this service item, which
   * consists of a base unit and related units.
   *
   * **IMPORTANT**: Right after QuickBooks Desktop launches, it can briefly report an
   * alternate `id` for a unit-of-measure set, so match on `fullName` when joining to
   * the unit-of-measure sets list.
   */
  unitOfMeasureSetId?: string;
}

export namespace ServiceItemCreateParams {
  /**
   * The service item's barcode.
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

  /**
   * Details for service items that are both purchased and sold, such as reimbursable
   * expenses or inventory items that are bought from vendors and sold to customers.
   *
   * **IMPORTANT**: You must specify either `salesAndPurchaseDetails` or
   * `salesOrPurchaseDetails` when creating a service item, but never both because an
   * item cannot have both configurations.
   */
  export interface SalesAndPurchaseDetails {
    /**
     * The expense account used to track costs from purchases of this item.
     */
    expenseAccountId: string;

    /**
     * The income account used to track revenue from sales of this item.
     */
    incomeAccountId: string;

    /**
     * The preferred vendor from whom this item is typically purchased.
     */
    preferredVendorId?: string;

    /**
     * The cost at which this item is purchased from vendors, represented as a decimal
     * string.
     *
     * Decimal string format: up to 5 decimal places and up to 10 digits before the
     * decimal point (for example, "123.45").
     */
    purchaseCost?: string;

    /**
     * The description of this item that appears on purchase forms (e.g., checks,
     * bills, item receipts) when it is ordered or bought from vendors.
     *
     * Maximum length: 4095 characters.
     */
    purchaseDescription?: string;

    /**
     * The tax code applied to purchases of this item. Applicable in regions where
     * purchase taxes are used, such as Canada or the UK.
     */
    purchaseTaxCodeId?: string;

    /**
     * The description of this item that appears on sales forms (e.g., invoices, sales
     * receipts) when sold to customers.
     *
     * Maximum length: 4095 characters.
     */
    salesDescription?: string;

    /**
     * The price at which this item is sold to customers, represented as a decimal
     * string.
     *
     * Decimal string format: up to 5 decimal places and up to 10 digits before the
     * decimal point (for example, "123.45").
     */
    salesPrice?: string;
  }

  /**
   * Details for service items that are exclusively sold or exclusively purchased,
   * but not both. This typically applies to non-inventory items (like a purchased
   * office supply that isn't resold) or service items (like consulting services that
   * are sold but not purchased).
   *
   * **IMPORTANT**: You must specify either `salesOrPurchaseDetails` or
   * `salesAndPurchaseDetails` when creating a service item, but never both because
   * an item cannot have both configurations.
   */
  export interface SalesOrPurchaseDetails {
    /**
     * The posting account to which transactions involving this item are posted. This
     * could be an income account when selling or an expense account when purchasing.
     */
    postingAccountId: string;

    /**
     * A description of this item.
     *
     * Maximum length: 4095 characters.
     */
    description?: string;

    /**
     * The price at which this item is purchased or sold, represented as a decimal
     * string.
     *
     * Decimal string format: up to 5 decimal places and up to 10 digits before the
     * decimal point (for example, "123.45").
     */
    price?: string;

    /**
     * The price of this item expressed as a percentage, used instead of `price` when
     * the item's cost is calculated as a percentage of another amount. For example, a
     * service item that costs a percentage of another item's price.
     */
    pricePercentage?: string;
  }
}

export interface ServiceItemRetrieveParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: The owners whose custom fields to return on service items. Defaults
   * to `["0"]`, the public custom fields people create and see in QuickBooks. For an
   * application's private custom fields, list its owner ID, a GUID in braces. Only
   * listed owners are returned, so keep `"0"` for the public ones. QuickBooks
   * rejects the whole request if a listed private owner has no custom fields for
   * service items.
   */
  customFieldOwnerIds?: Array<string>;
}

export interface ServiceItemUpdateParams {
  /**
   * Body param: The current QuickBooks-assigned revision number of the service item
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
   * Body param: The service item's barcode.
   */
  barcode?: ServiceItemUpdateParams.Barcode;

  /**
   * Body param: The service item's class. Classes can be used to categorize objects
   * into meaningful segments, such as department, location, or type of work. In
   * QuickBooks, class tracking is off by default.
   */
  classId?: string;

  /**
   * Body param: Indicates whether to allow changing the service item's
   * unit-of-measure set (using the `unitOfMeasureSetId` field) when the base unit of
   * the new unit-of-measure set does not match that of the currently assigned set.
   * Without setting this field to `true` in this scenario, the request will fail
   * with an error; hence, this field is equivalent to accepting the warning prompt
   * in the QuickBooks UI.
   *
   * **NOTE**: Changing the base unit requires you to update the item's
   * quantities-on-hand and cost to reflect the new unit; otherwise, these values
   * will be inaccurate. Alternatively, consider creating a new item with the desired
   * unit-of-measure set and deactivating the old item.
   */
  forceUnitOfMeasureChange?: boolean;

  /**
   * Body param: Indicates whether this service item is active. Inactive objects are
   * typically hidden from views and reports in QuickBooks. Defaults to `true`.
   */
  isActive?: boolean;

  /**
   * Body param: The case-insensitive name of this service item. Not guaranteed to be
   * unique because it does not include the names of its hierarchical parent objects
   * like `fullName` does. For example, two service items could both have the `name`
   * "Web-Design", but they could have unique `fullName` values, such as
   * "Consulting:Web-Design" and "Contracting:Web-Design".
   *
   * Maximum length: 31 characters.
   */
  name?: string;

  /**
   * Body param: The parent service item one level above this one in the hierarchy.
   * For example, if this service item has a `fullName` of "Consulting:Web-Design",
   * its parent has a `fullName` of "Consulting". If this service item is at the top
   * level, this field will be `null`.
   */
  parentId?: string;

  /**
   * Body param: Details for service items that are both purchased and sold, such as
   * reimbursable expenses or inventory items that are bought from vendors and sold
   * to customers.
   *
   * **IMPORTANT**: You cannot specify both `salesAndPurchaseDetails` and
   * `salesOrPurchaseDetails` when modifying a service item because an item cannot
   * have both configurations.
   */
  salesAndPurchaseDetails?: ServiceItemUpdateParams.SalesAndPurchaseDetails;

  /**
   * Body param: Details for service items that are exclusively sold or exclusively
   * purchased, but not both. This typically applies to non-inventory items (like a
   * purchased office supply that isn't resold) or service items (like consulting
   * services that are sold but not purchased).
   *
   * **IMPORTANT**: You cannot specify both `salesOrPurchaseDetails` and
   * `salesAndPurchaseDetails` when modifying a service item because an item cannot
   * have both configurations.
   */
  salesOrPurchaseDetails?: ServiceItemUpdateParams.SalesOrPurchaseDetails;

  /**
   * Body param: The default sales-tax code for this service item, determining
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
   * Body param: The unit-of-measure set associated with this service item, which
   * consists of a base unit and related units.
   *
   * **IMPORTANT**: Right after QuickBooks Desktop launches, it can briefly report an
   * alternate `id` for a unit-of-measure set, so match on `fullName` when joining to
   * the unit-of-measure sets list.
   */
  unitOfMeasureSetId?: string;
}

export namespace ServiceItemUpdateParams {
  /**
   * The service item's barcode.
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

  /**
   * Details for service items that are both purchased and sold, such as reimbursable
   * expenses or inventory items that are bought from vendors and sold to customers.
   *
   * **IMPORTANT**: You cannot specify both `salesAndPurchaseDetails` and
   * `salesOrPurchaseDetails` when modifying a service item because an item cannot
   * have both configurations.
   */
  export interface SalesAndPurchaseDetails {
    /**
     * The expense account used to track costs from purchases of this item.
     */
    expenseAccountId?: string;

    /**
     * The income account used to track revenue from sales of this item.
     */
    incomeAccountId?: string;

    /**
     * The preferred vendor from whom this item is typically purchased.
     */
    preferredVendorId?: string;

    /**
     * The cost at which this item is purchased from vendors, represented as a decimal
     * string.
     *
     * Decimal string format: up to 5 decimal places and up to 10 digits before the
     * decimal point (for example, "123.45").
     */
    purchaseCost?: string;

    /**
     * The description of this item that appears on purchase forms (e.g., checks,
     * bills, item receipts) when it is ordered or bought from vendors.
     *
     * Maximum length: 4095 characters.
     */
    purchaseDescription?: string;

    /**
     * The tax code applied to purchases of this item. Applicable in regions where
     * purchase taxes are used, such as Canada or the UK.
     */
    purchaseTaxCodeId?: string;

    /**
     * The description of this item that appears on sales forms (e.g., invoices, sales
     * receipts) when sold to customers.
     *
     * Maximum length: 4095 characters.
     */
    salesDescription?: string;

    /**
     * The price at which this item is sold to customers, represented as a decimal
     * string.
     *
     * Decimal string format: up to 5 decimal places and up to 10 digits before the
     * decimal point (for example, "123.45").
     */
    salesPrice?: string;

    /**
     * When `true`, applies the new expense account (specified by the
     * `expenseAccountId` field) to all existing transactions that use this item. This
     * updates historical data and should be used with caution. The update will fail if
     * any affected transaction falls within a closed accounting period. If this
     * parameter is not specified, QuickBooks will prompt the user before making any
     * changes.
     */
    updateExistingTransactionsExpenseAccount?: boolean;

    /**
     * When `true`, applies the new income account (specified by the `incomeAccountId`
     * field) to all existing transactions that use this item. This updates historical
     * data and should be used with caution. The update will fail if any affected
     * transaction falls within a closed accounting period. If this parameter is not
     * specified, QuickBooks will prompt the user before making any changes.
     */
    updateExistingTransactionsIncomeAccount?: boolean;
  }

  /**
   * Details for service items that are exclusively sold or exclusively purchased,
   * but not both. This typically applies to non-inventory items (like a purchased
   * office supply that isn't resold) or service items (like consulting services that
   * are sold but not purchased).
   *
   * **IMPORTANT**: You cannot specify both `salesOrPurchaseDetails` and
   * `salesAndPurchaseDetails` when modifying a service item because an item cannot
   * have both configurations.
   */
  export interface SalesOrPurchaseDetails {
    /**
     * A description of this item.
     *
     * Maximum length: 4095 characters.
     */
    description?: string;

    /**
     * The posting account to which transactions involving this item are posted. This
     * could be an income account when selling or an expense account when purchasing.
     */
    postingAccountId?: string;

    /**
     * The price at which this item is purchased or sold, represented as a decimal
     * string.
     *
     * Decimal string format: up to 5 decimal places and up to 10 digits before the
     * decimal point (for example, "123.45").
     */
    price?: string;

    /**
     * The price of this item expressed as a percentage, used instead of `price` when
     * the item's cost is calculated as a percentage of another amount. For example, a
     * service item that costs a percentage of another item's price.
     */
    pricePercentage?: string;

    /**
     * When `true`, applies the new account (specified by the `accountId` field) to all
     * existing transactions associated with this item. This updates historical data
     * and should be used with caution. The update will fail if any affected
     * transaction falls within a closed accounting period. If this parameter is not
     * specified, QuickBooks will prompt the user before making any changes.
     */
    updateExistingTransactionsAccount?: boolean;
  }
}

export interface ServiceItemListParams extends CursorPageParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: Filter for service items of these classes. A class is a way
   * end-users can categorize service items in QuickBooks.
   */
  classIds?: Array<string>;

  /**
   * Query param: The owners whose custom fields to return on service items. Defaults
   * to `["0"]`, the public custom fields people create and see in QuickBooks. For an
   * application's private custom fields, list its owner ID, a GUID in braces. Only
   * listed owners are returned, so keep `"0"` for the public ones. QuickBooks
   * rejects the whole request if a listed private owner has no custom fields for
   * service items.
   */
  customFieldOwnerIds?: Array<string>;

  /**
   * Query param: Filter for specific service items by their full-name(s),
   * case-insensitive. Like `id`, `fullName` is a unique identifier for a service
   * item, formed by by combining the names of its parent objects with its own
   * `name`, separated by colons. For example, if a service item is under
   * "Consulting" and has the `name` "Web-Design", its `fullName` would be
   * "Consulting:Web-Design".
   *
   * **IMPORTANT**: If you include this parameter, QuickBooks will ignore all other
   * query parameters for this request.
   *
   * **NOTE**: If any of the values you specify in this parameter are not found, the
   * request will return an error.
   */
  fullNames?: Array<string>;

  /**
   * Query param: Filter for specific service items by their QuickBooks-assigned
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
   * Query param: Filter for service items whose `fullName` contains this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameStartsWith` or
   * `nameEndsWith`.
   */
  nameContains?: string;

  /**
   * Query param: Filter for service items whose `fullName` ends with this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains` or
   * `nameStartsWith`.
   */
  nameEndsWith?: string;

  /**
   * Query param: Filter for service items whose `fullName` sorts at or after this
   * value (inclusive), compared case-insensitively in QuickBooks' sort order:
   * punctuation first, then digits, then letters.
   *
   * When you set `nameFrom` or `nameTo`, QuickBooks returns service items sorted by
   * `fullName` in that order; without either, the order is not guaranteed. To page
   * through service items by name, see
   * [Paging by name](https://docs.conductor.is/api-ref/pagination#paging-by-name).
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains`,
   * `nameStartsWith`, or `nameEndsWith`.
   */
  nameFrom?: string;

  /**
   * Query param: Filter for service items whose `fullName` starts with this
   * substring, case-insensitive. To get everything under a parent, pass the parent's
   * `fullName` followed by a colon, such as "ABC:". Records under a parent are not
   * matched by the start of their own `name`; use `nameContains`.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains` or
   * `nameEndsWith`.
   */
  nameStartsWith?: string;

  /**
   * Query param: Filter for service items whose `fullName` sorts at or before this
   * value (inclusive), compared case-insensitively in QuickBooks' sort order:
   * punctuation first, then digits, then letters. If you also set `nameFrom`, it
   * must not sort after this value, or QuickBooks returns an error.
   *
   * When you set `nameFrom` or `nameTo`, QuickBooks returns service items sorted by
   * `fullName` in that order; without either, the order is not guaranteed.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains`,
   * `nameStartsWith`, or `nameEndsWith`.
   */
  nameTo?: string;

  /**
   * Query param: Filter for service items that are active, inactive, or both.
   */
  status?: 'active' | 'all' | 'inactive';

  /**
   * Query param: Filter for service items updated on or after this date/time.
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
   * Query param: Filter for service items updated on or before this date/time.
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

export interface ServiceItemCountParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: Filter for service items of these classes. A class is a way
   * end-users can categorize service items in QuickBooks.
   */
  classIds?: Array<string>;

  /**
   * Query param: Filter for service items whose `fullName` contains this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameStartsWith` or
   * `nameEndsWith`.
   */
  nameContains?: string;

  /**
   * Query param: Filter for service items whose `fullName` ends with this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains` or
   * `nameStartsWith`.
   */
  nameEndsWith?: string;

  /**
   * Query param: Filter for service items whose `fullName` sorts at or after this
   * value (inclusive), compared case-insensitively in QuickBooks' sort order:
   * punctuation first, then digits, then letters.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains`,
   * `nameStartsWith`, or `nameEndsWith`.
   */
  nameFrom?: string;

  /**
   * Query param: Filter for service items whose `fullName` starts with this
   * substring, case-insensitive. To get everything under a parent, pass the parent's
   * `fullName` followed by a colon, such as "ABC:". Records under a parent are not
   * matched by the start of their own `name`; use `nameContains`.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains` or
   * `nameEndsWith`.
   */
  nameStartsWith?: string;

  /**
   * Query param: Filter for service items whose `fullName` sorts at or before this
   * value (inclusive), compared case-insensitively in QuickBooks' sort order:
   * punctuation first, then digits, then letters. If you also set `nameFrom`, it
   * must not sort after this value, or QuickBooks returns an error.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains`,
   * `nameStartsWith`, or `nameEndsWith`.
   */
  nameTo?: string;

  /**
   * Query param: Filter for service items that are active, inactive, or both.
   */
  status?: 'active' | 'all' | 'inactive';

  /**
   * Query param: Filter for service items updated on or after this date/time.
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
   * Query param: Filter for service items updated on or before this date/time.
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

export interface ServiceItemSetCustomFieldsParams {
  /**
   * Body param: The custom field values to set or clear on the service item. Custom
   * fields you leave out keep their values.
   */
  customFields: Array<ServiceItemSetCustomFieldsParams.CustomField>;

  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;
}

export namespace ServiceItemSetCustomFieldsParams {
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

export declare namespace ServiceItems {
  export {
    type ServiceItem as ServiceItem,
    type ServiceItemsCursorPage as ServiceItemsCursorPage,
    type ServiceItemCreateParams as ServiceItemCreateParams,
    type ServiceItemRetrieveParams as ServiceItemRetrieveParams,
    type ServiceItemUpdateParams as ServiceItemUpdateParams,
    type ServiceItemListParams as ServiceItemListParams,
    type ServiceItemCountParams as ServiceItemCountParams,
    type ServiceItemSetCustomFieldsParams as ServiceItemSetCustomFieldsParams,
  };
}
