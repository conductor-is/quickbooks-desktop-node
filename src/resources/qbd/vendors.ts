// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import { APIPromise } from '../../core/api-promise';
import { CursorPage, type CursorPageParams, PagePromise } from '../../core/pagination';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Vendors extends APIResource {
  /**
   * Creates a new vendor.
   *
   * @example
   * ```ts
   * const vendor = await conductor.qbd.vendors.create({
   *   name: 'Acme Supplies Inc.',
   *   conductorEndUserId: 'end_usr_1234567abcdefg',
   * });
   * ```
   */
  create(params: VendorCreateParams, options?: RequestOptions): APIPromise<Vendor> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post('/quickbooks-desktop/vendors', {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Retrieves a vendor by ID.
   *
   * **IMPORTANT:** If you need to fetch multiple specific vendors by ID, use the
   * list endpoint instead with the `ids` parameter. It accepts an array of IDs so
   * you can batch the request into a single call, which is significantly faster.
   *
   * @example
   * ```ts
   * const vendor = await conductor.qbd.vendors.retrieve(
   *   '80000001-1234567890',
   *   { conductorEndUserId: 'end_usr_1234567abcdefg' },
   * );
   * ```
   */
  retrieve(id: string, params: VendorRetrieveParams, options?: RequestOptions): APIPromise<Vendor> {
    const { conductorEndUserId, ...query } = params;
    return this._client.get(path`/quickbooks-desktop/vendors/${id}`, {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Updates an existing vendor.
   *
   * @example
   * ```ts
   * const vendor = await conductor.qbd.vendors.update(
   *   '80000001-1234567890',
   *   {
   *     revisionNumber: '1721172183',
   *     conductorEndUserId: 'end_usr_1234567abcdefg',
   *   },
   * );
   * ```
   */
  update(id: string, params: VendorUpdateParams, options?: RequestOptions): APIPromise<Vendor> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post(path`/quickbooks-desktop/vendors/${id}`, {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Returns a list of vendors. Use the `cursor` parameter to paginate through the
   * results.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const vendor of conductor.qbd.vendors.list({
   *   conductorEndUserId: 'end_usr_1234567abcdefg',
   * })) {
   *   // ...
   * }
   * ```
   */
  list(params: VendorListParams, options?: RequestOptions): PagePromise<VendorsCursorPage, Vendor> {
    const { conductorEndUserId, ...query } = params;
    return this._client.getAPIList('/quickbooks-desktop/vendors', CursorPage<Vendor>, {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Returns the total number of vendors that match your filters, without fetching
   * the records themselves. It accepts only the list operation's filter parameters.
   * Only paginated lists return `remainingCount`, the number of records left after
   * the current page.
   *
   * @example
   * ```ts
   * const count = await conductor.qbd.vendors.count({
   *   conductorEndUserId: 'end_usr_1234567abcdefg',
   * });
   * ```
   */
  count(params: VendorCountParams, options?: RequestOptions): APIPromise<Shared.Count> {
    const { conductorEndUserId, ...query } = params;
    return this._client.get('/quickbooks-desktop/vendors/count', {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Sets or clears custom field values on a vendor. Each value you send replaces the
   * existing value of its custom field. To clear a custom field's existing value,
   * send an empty string. Custom fields you omit from your request keep their
   * existing values.
   *
   * If the request fails, QuickBooks may still have saved some of the values you
   * sent, because it saves each value separately. The error names the custom fields
   * QuickBooks did not save. You can safely send the same request again.
   *
   * **NOTE**: This request has no `revisionNumber` parameter, but it still updates
   * the vendor's `revisionNumber`. Use the `revisionNumber` returned in the response
   * for your next update.
   *
   * @example
   * ```ts
   * const vendor = await conductor.qbd.vendors.setCustomFields(
   *   '80000001-1234567890',
   *   {
   *     customFields: [
   *       { name: 'Customer Rating', value: 'Gold' },
   *     ],
   *     conductorEndUserId: 'end_usr_1234567abcdefg',
   *   },
   * );
   * ```
   */
  setCustomFields(
    id: string,
    params: VendorSetCustomFieldsParams,
    options?: RequestOptions,
  ): APIPromise<Vendor> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post(path`/quickbooks-desktop/vendors/${id}/set-custom-fields`, {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }
}

export type VendorsCursorPage = CursorPage<Vendor>;

export interface Vendor {
  /**
   * The unique identifier assigned by QuickBooks to this vendor. This ID is unique
   * across all vendors but not across different QuickBooks object types.
   */
  id: string;

  /**
   * The vendor's account number, which appears in the QuickBooks chart of accounts,
   * reports, and graphs.
   *
   * Note that if the "Use Account Numbers" preference is turned off in QuickBooks,
   * the account number may not be visible in the user interface, but it can still be
   * set and retrieved through the API.
   */
  accountNumber: string | null;

  /**
   * Additional alternate contacts for this vendor.
   */
  additionalContacts: Array<Vendor.AdditionalContact>;

  /**
   * Additional notes about this vendor.
   */
  additionalNotes: Array<Vendor.AdditionalNote>;

  /**
   * The name of a alternate contact person for this vendor.
   */
  alternateContact: string | null;

  /**
   * The vendor's alternate telephone number.
   */
  alternatePhone: string | null;

  /**
   * The current balance owed to this vendor, represented as a decimal string. A
   * positive number indicates money owed to the vendor.
   */
  balance: string | null;

  /**
   * The vendor's billing address.
   */
  billingAddress: Vendor.BillingAddress | null;

  /**
   * The vendor's billing rate, used to override service item rates in time tracking
   * activities.
   */
  billingRate: Vendor.BillingRate | null;

  /**
   * An email address to carbon copy (CC) on communications with this vendor.
   */
  ccEmail: string | null;

  /**
   * The vendor's class. Classes can be used to categorize objects into meaningful
   * segments, such as department, location, or type of work. In QuickBooks, class
   * tracking is off by default.
   */
  class: Vendor.Class | null;

  /**
   * The name of the company associated with this vendor. This name is used on
   * invoices, checks, and other forms.
   */
  companyName: string | null;

  /**
   * The name of the primary contact person for this vendor.
   */
  contact: string | null;

  /**
   * The date and time when this vendor was created, in ISO 8601 format
   * (YYYY-MM-DDThh:mm:ss±hh:mm), which QuickBooks Desktop interprets in the local
   * timezone of the end-user's computer.
   */
  createdAt: string;

  /**
   * The vendor's credit limit, represented as a decimal string. This is the maximum
   * amount of money that can be spent being before billed by this vendor. If `null`,
   * there is no credit limit.
   */
  creditLimit: string | null;

  /**
   * The vendor's currency. For built-in currencies, the name and code are standard
   * ISO 4217 international values. For user-defined currencies, all values are
   * editable.
   */
  currency: Vendor.Currency | null;

  /**
   * Additional custom contact fields for this vendor, such as phone numbers or email
   * addresses.
   */
  customContactFields: Array<Vendor.CustomContactField>;

  /**
   * The custom fields that have a value on this vendor, for the owners named in the
   * request's `customFieldOwnerIds` (by default, the public custom fields).
   *
   * **NOTE**: To set or clear custom field values, use the set-custom-fields
   * endpoint. An update cannot change them, and its response returns this as an
   * empty array even when values exist; retrieve the record to see them.
   */
  customFields: Array<Vendor.CustomField>;

  /**
   * The expense accounts to prefill when entering bills for this vendor.
   */
  defaultExpenseAccounts: Array<Vendor.DefaultExpenseAccount>;

  /**
   * The vendor's email address.
   */
  email: string | null;

  /**
   * A globally unique identifier (GUID) you, the developer, can provide for tracking
   * this object in your external system. This field is immutable and can only be set
   * during object creation.
   */
  externalId: string | null;

  /**
   * The vendor's fax number.
   */
  fax: string | null;

  /**
   * The first name of the contact person for this vendor.
   */
  firstName: string | null;

  /**
   * Indicates whether this vendor is active. Inactive objects are typically hidden
   * from views and reports in QuickBooks. Defaults to `true`.
   */
  isActive: boolean;

  /**
   * Indicates whether tax is charged on top of tax for this vendor, for use in
   * Canada or the UK.
   */
  isCompoundingTax: boolean | null;

  /**
   * Indicates whether this vendor is eligible to receive a 1099 form for tax
   * reporting purposes. When `true`, then the fields `taxId` and `billingAddress`
   * are required.
   */
  isEligibleFor1099: boolean | null;

  /**
   * Indicates whether this vendor is a sales tax agency.
   */
  isSalesTaxAgency: boolean | null;

  /**
   * Indicates whether tax is tracked on purchases for this vendor, for use in Canada
   * or the UK.
   */
  isTrackingPurchaseTax: boolean | null;

  /**
   * Indicates whether tax is tracked on sales for this vendor, for use in Canada or
   * the UK.
   */
  isTrackingSalesTax: boolean | null;

  /**
   * The job title of the contact person for this vendor.
   */
  jobTitle: string | null;

  /**
   * The last name of the contact person for this vendor.
   */
  lastName: string | null;

  /**
   * The middle name of the contact person for this vendor.
   */
  middleName: string | null;

  /**
   * The case-insensitive unique name of this vendor, unique across all vendors.
   *
   * **NOTE**: Vendors do not have a `fullName` field because they are not
   * hierarchical objects, which is why `name` is unique for them but not for objects
   * that have parents.
   */
  name: string;

  /**
   * The vendor's name as it should appear on checks issued to this vendor.
   */
  nameOnCheck: string | null;

  /**
   * A note or comment about this vendor.
   */
  note: string | null;

  /**
   * The type of object. This value is always `"qbd_vendor"`.
   */
  objectType: 'qbd_vendor';

  /**
   * The vendor's primary telephone number.
   */
  phone: string | null;

  /**
   * The account used for tracking taxes on purchases for this vendor, for use in
   * Canada or the UK.
   */
  purchaseTaxAccount: Vendor.PurchaseTaxAccount | null;

  /**
   * The vendor's tax reporting period, for use in Canada or the UK.
   */
  reportingPeriod: 'monthly' | 'quarterly' | 'annual' | null;

  /**
   * The current QuickBooks-assigned revision number of this vendor object, which
   * changes each time the object is modified. When updating this object, you must
   * provide the most recent `revisionNumber` to ensure you're working with the
   * latest data; otherwise, the update will return an error.
   */
  revisionNumber: string;

  /**
   * The account used for tracking taxes on sales for this vendor, for use in Canada
   * or the UK.
   */
  salesTaxAccount: Vendor.SalesTaxAccount | null;

  /**
   * The default sales-tax code for transactions with this vendor, determining
   * whether the transactions are taxable or non-taxable. This can be overridden at
   * the transaction or transaction-line level.
   *
   * Default codes include "Non" (non-taxable) and "Tax" (taxable), but custom codes
   * can also be created in QuickBooks Desktop. If QuickBooks Desktop is not set up
   * to charge sales tax (via the "Do You Charge Sales Tax?" preference), it assigns
   * the default non-taxable sales-tax code configured in the company file to all
   * sales.
   */
  salesTaxCode: Vendor.SalesTaxCode | null;

  /**
   * The country for which sales tax is collected for this vendor.
   */
  salesTaxCountry: string | null;

  /**
   * The vendor's sales tax return information, used for tracking and reporting sales
   * tax liabilities.
   */
  salesTaxReturn: Vendor.SalesTaxReturn | null;

  /**
   * The formal salutation title that precedes the name of the contact person for
   * this vendor, such as "Mr.", "Ms.", or "Dr.".
   */
  salutation: string | null;

  /**
   * The vendor's shipping address.
   */
  shippingAddress: Vendor.ShippingAddress | null;

  /**
   * The vendor's tax identification number (e.g., EIN or SSN).
   */
  taxIdentificationNumber: string | null;

  /**
   * The vendor's tax registration number, for use in Canada or the UK.
   */
  taxRegistrationNumber: string | null;

  /**
   * The vendor's payment terms, defining when payment is due and any applicable
   * discounts.
   */
  terms: Vendor.Terms | null;

  /**
   * The date and time when this vendor was last updated, in ISO 8601 format
   * (YYYY-MM-DDThh:mm:ss±hh:mm), which QuickBooks Desktop interprets in the local
   * timezone of the end-user's computer.
   */
  updatedAt: string;

  /**
   * The vendor's type, used for categorizing vendors into meaningful segments, such
   * as industry or region.
   */
  vendorType: Vendor.VendorType | null;
}

export namespace Vendor {
  export interface AdditionalContact {
    /**
     * The unique identifier assigned by QuickBooks to this contact. This ID is unique
     * across all contacts but not across different QuickBooks object types.
     */
    id: string;

    /**
     * The date and time when this contact was created, in ISO 8601 format
     * (YYYY-MM-DDThh:mm:ss±hh:mm), which QuickBooks Desktop interprets in the local
     * timezone of the end-user's computer.
     */
    createdAt: string;

    /**
     * Additional custom contact fields for this contact, such as phone numbers or
     * email addresses.
     */
    customContactFields: Array<AdditionalContact.CustomContactField>;

    /**
     * The contact's first name.
     */
    firstName: string;

    /**
     * The contact's job title.
     */
    jobTitle: string | null;

    /**
     * The contact's last name.
     */
    lastName: string | null;

    /**
     * The contact's middle name.
     */
    middleName: string | null;

    /**
     * The contact's full name.
     */
    name: string | null;

    /**
     * The type of object. This value is always `"qbd_contact"`.
     */
    objectType: 'qbd_contact';

    /**
     * The current QuickBooks-assigned revision number of this contact object, which
     * changes each time the object is modified. When updating this object, you must
     * provide the most recent `revisionNumber` to ensure you're working with the
     * latest data; otherwise, the update will return an error.
     */
    revisionNumber: string;

    /**
     * The contact's formal salutation title that precedes their name, such as "Mr.",
     * "Ms.", or "Dr.".
     */
    salutation: string | null;

    /**
     * The date and time when this contact was last updated, in ISO 8601 format
     * (YYYY-MM-DDThh:mm:ss±hh:mm), which QuickBooks Desktop interprets in the local
     * timezone of the end-user's computer.
     */
    updatedAt: string;
  }

  export namespace AdditionalContact {
    export interface CustomContactField {
      /**
       * The name of the contact field (e.g., "old address", "secondary phone").
       */
      name: string;

      /**
       * The value of the contact field.
       */
      value: string | null;
    }
  }

  export interface AdditionalNote {
    /**
     * The auto-incrementing identifier assigned by QuickBooks to this note.
     */
    id: number;

    /**
     * The date this note was last updated, in ISO 8601 format (YYYY-MM-DD).
     */
    date: string | null;

    /**
     * The text of this note.
     */
    note: string;
  }

  /**
   * The vendor's billing address.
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
   * The vendor's billing rate, used to override service item rates in time tracking
   * activities.
   */
  export interface BillingRate {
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
   * The vendor's class. Classes can be used to categorize objects into meaningful
   * segments, such as department, location, or type of work. In QuickBooks, class
   * tracking is off by default.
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
   * The vendor's currency. For built-in currencies, the name and code are standard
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

  export interface CustomContactField {
    /**
     * The name of the contact field (e.g., "old address", "secondary phone").
     */
    name: string;

    /**
     * The value of the contact field.
     */
    value: string | null;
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

  export interface DefaultExpenseAccount {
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
   * The account used for tracking taxes on purchases for this vendor, for use in
   * Canada or the UK.
   */
  export interface PurchaseTaxAccount {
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
   * The account used for tracking taxes on sales for this vendor, for use in Canada
   * or the UK.
   */
  export interface SalesTaxAccount {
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
   * The default sales-tax code for transactions with this vendor, determining
   * whether the transactions are taxable or non-taxable. This can be overridden at
   * the transaction or transaction-line level.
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
   * The vendor's sales tax return information, used for tracking and reporting sales
   * tax liabilities.
   */
  export interface SalesTaxReturn {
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
   * The vendor's shipping address.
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
   * The vendor's payment terms, defining when payment is due and any applicable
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

  /**
   * The vendor's type, used for categorizing vendors into meaningful segments, such
   * as industry or region.
   */
  export interface VendorType {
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

export interface VendorCreateParams {
  /**
   * Body param: The case-insensitive unique name of this vendor, unique across all
   * vendors.
   *
   * **NOTE**: Vendors do not have a `fullName` field because they are not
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
   * Body param: The vendor's account number, which appears in the QuickBooks chart
   * of accounts, reports, and graphs.
   *
   * Note that if the "Use Account Numbers" preference is turned off in QuickBooks,
   * the account number may not be visible in the user interface, but it can still be
   * set and retrieved through the API.
   *
   * Maximum length: 99 characters.
   */
  accountNumber?: string;

  /**
   * Body param: Additional alternate contacts for this vendor.
   */
  additionalContacts?: Array<VendorCreateParams.AdditionalContact>;

  /**
   * Body param: Additional notes about this vendor.
   */
  additionalNotes?: Array<VendorCreateParams.AdditionalNote>;

  /**
   * Body param: The name of a alternate contact person for this vendor.
   *
   * Maximum length: 41 characters.
   */
  alternateContact?: string;

  /**
   * Body param: The vendor's alternate telephone number.
   *
   * Maximum length: 21 characters.
   */
  alternatePhone?: string;

  /**
   * Body param: The vendor's billing address.
   */
  billingAddress?: VendorCreateParams.BillingAddress;

  /**
   * Body param: The vendor's billing rate, used to override service item rates in
   * time tracking activities.
   */
  billingRateId?: string;

  /**
   * Body param: An email address to carbon copy (CC) on communications with this
   * vendor.
   *
   * Maximum length: 1023 characters.
   */
  ccEmail?: string;

  /**
   * Body param: The vendor's class. Classes can be used to categorize objects into
   * meaningful segments, such as department, location, or type of work. In
   * QuickBooks, class tracking is off by default.
   */
  classId?: string;

  /**
   * Body param: The name of the company associated with this vendor. This name is
   * used on invoices, checks, and other forms.
   *
   * Maximum length: 41 characters.
   */
  companyName?: string;

  /**
   * Body param: The name of the primary contact person for this vendor.
   *
   * Maximum length: 41 characters.
   */
  contact?: string;

  /**
   * Body param: The vendor's credit limit, represented as a decimal string. This is
   * the maximum amount of money that can be spent being before billed by this
   * vendor. If `null`, there is no credit limit.
   *
   * Decimal string format: exactly 2 decimal places when cents are included and up
   * to 13 digits before the decimal point (for example, "123.45").
   */
  creditLimit?: string;

  /**
   * Body param: The vendor's currency. For built-in currencies, the name and code
   * are standard ISO 4217 international values. For user-defined currencies, all
   * values are editable.
   */
  currencyId?: string;

  /**
   * Body param: Additional custom contact fields for this vendor, such as phone
   * numbers or email addresses.
   *
   * Maximum: 8 items.
   */
  customContactFields?: Array<VendorCreateParams.CustomContactField>;

  /**
   * Body param: The expense accounts to prefill when entering bills for this vendor.
   *
   * Maximum: 3 items.
   */
  defaultExpenseAccountIds?: Array<string>;

  /**
   * Body param: The vendor's email address.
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
   * Body param: The vendor's fax number.
   *
   * Maximum length: 21 characters.
   */
  fax?: string;

  /**
   * Body param: The first name of the contact person for this vendor.
   *
   * Maximum length: 25 characters.
   */
  firstName?: string;

  /**
   * Body param: Indicates whether this vendor is active. Inactive objects are
   * typically hidden from views and reports in QuickBooks. Defaults to `true`.
   */
  isActive?: boolean;

  /**
   * Body param: Indicates whether tax is charged on top of tax for this vendor, for
   * use in Canada or the UK.
   */
  isCompoundingTax?: boolean;

  /**
   * Body param: Indicates whether this vendor is eligible to receive a 1099 form for
   * tax reporting purposes. When `true`, then the fields `taxId` and
   * `billingAddress` are required.
   */
  isEligibleFor1099?: boolean;

  /**
   * Body param: Indicates whether this vendor is a sales tax agency.
   */
  isSalesTaxAgency?: boolean;

  /**
   * Body param: Indicates whether tax is tracked on purchases for this vendor, for
   * use in Canada or the UK.
   */
  isTrackingPurchaseTax?: boolean;

  /**
   * Body param: Indicates whether tax is tracked on sales for this vendor, for use
   * in Canada or the UK.
   */
  isTrackingSalesTax?: boolean;

  /**
   * Body param: The job title of the contact person for this vendor.
   *
   * Maximum length: 41 characters.
   */
  jobTitle?: string;

  /**
   * Body param: The last name of the contact person for this vendor.
   *
   * Maximum length: 25 characters.
   */
  lastName?: string;

  /**
   * Body param: The middle name of the contact person for this vendor.
   *
   * Maximum length: 5 characters.
   */
  middleName?: string;

  /**
   * Body param: The vendor's name as it should appear on checks issued to this
   * vendor.
   *
   * Maximum length: 41 characters.
   */
  nameOnCheck?: string;

  /**
   * Body param: A note or comment about this vendor.
   *
   * Maximum length: 4095 characters.
   */
  note?: string;

  /**
   * Body param: The opening balance of this vendor's account, indicating the amount
   * owed to this vendor, represented as a decimal string.
   *
   * Decimal string format: exactly 2 decimal places when cents are included and up
   * to 13 digits before the decimal point (for example, "123.45").
   */
  openingBalance?: string;

  /**
   * Body param: The date of the opening balance of this vendor, in ISO 8601 format
   * (YYYY-MM-DD).
   */
  openingBalanceDate?: string;

  /**
   * Body param: The vendor's primary telephone number.
   *
   * Maximum length: 21 characters.
   */
  phone?: string;

  /**
   * Body param: The account used for tracking taxes on purchases for this vendor,
   * for use in Canada or the UK.
   */
  purchaseTaxAccountId?: string;

  /**
   * Body param: The vendor's tax reporting period, for use in Canada or the UK.
   */
  reportingPeriod?: 'monthly' | 'quarterly';

  /**
   * Body param: The account used for tracking taxes on sales for this vendor, for
   * use in Canada or the UK.
   */
  salesTaxAccountId?: string;

  /**
   * Body param: The default sales-tax code for transactions with this vendor,
   * determining whether the transactions are taxable or non-taxable. This can be
   * overridden at the transaction or transaction-line level.
   *
   * Default codes include "Non" (non-taxable) and "Tax" (taxable), but custom codes
   * can also be created in QuickBooks Desktop. If QuickBooks Desktop is not set up
   * to charge sales tax (via the "Do You Charge Sales Tax?" preference), it assigns
   * the default non-taxable sales-tax code configured in the company file to all
   * sales.
   */
  salesTaxCodeId?: string;

  /**
   * Body param: The country for which sales tax is collected for this vendor.
   */
  salesTaxCountry?: 'australia' | 'canada' | 'uk' | 'us';

  /**
   * Body param: The vendor's sales tax return information, used for tracking and
   * reporting sales tax liabilities.
   */
  salesTaxReturnId?: string;

  /**
   * Body param: The formal salutation title that precedes the name of the contact
   * person for this vendor, such as "Mr.", "Ms.", or "Dr.".
   *
   * Maximum length: 15 characters.
   */
  salutation?: string;

  /**
   * Body param: The vendor's shipping address.
   */
  shippingAddress?: VendorCreateParams.ShippingAddress;

  /**
   * Body param: The vendor's tax identification number (e.g., EIN or SSN).
   *
   * Maximum length: 15 characters.
   */
  taxIdentificationNumber?: string;

  /**
   * Body param: The vendor's tax registration number, for use in Canada or the UK.
   *
   * Maximum length: 30 characters.
   */
  taxRegistrationNumber?: string;

  /**
   * Body param: The vendor's payment terms, defining when payment is due and any
   * applicable discounts.
   */
  termsId?: string;

  /**
   * Body param: The vendor's type, used for categorizing vendors into meaningful
   * segments, such as industry or region.
   */
  vendorTypeId?: string;
}

export namespace VendorCreateParams {
  export interface AdditionalContact {
    /**
     * The contact's first name.
     *
     * Maximum length: 25 characters.
     */
    firstName: string;

    /**
     * Additional custom contact fields for this contact, such as phone numbers or
     * email addresses.
     *
     * Maximum: 5 items.
     */
    customContactFields?: Array<AdditionalContact.CustomContactField>;

    /**
     * The contact's job title.
     *
     * Maximum length: 41 characters.
     */
    jobTitle?: string;

    /**
     * The contact's last name.
     *
     * Maximum length: 25 characters.
     */
    lastName?: string;

    /**
     * The contact's middle name.
     *
     * Maximum length: 5 characters.
     */
    middleName?: string;

    /**
     * The contact's formal salutation title that precedes their name, such as "Mr.",
     * "Ms.", or "Dr.".
     *
     * Maximum length: 15 characters.
     */
    salutation?: string;
  }

  export namespace AdditionalContact {
    export interface CustomContactField {
      /**
       * The name of the contact field (e.g., "old address", "secondary phone").
       *
       * Maximum length: 40 characters.
       */
      name: string;

      /**
       * The value of the contact field.
       *
       * Maximum length: 255 characters.
       */
      value: string;
    }
  }

  export interface AdditionalNote {
    /**
     * The text of this note.
     *
     * Maximum length: 4095 characters.
     */
    note: string;
  }

  /**
   * The vendor's billing address.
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

  export interface CustomContactField {
    /**
     * The name of the contact field (e.g., "old address", "secondary phone").
     *
     * Maximum length: 40 characters.
     */
    name: string;

    /**
     * The value of the contact field.
     *
     * Maximum length: 255 characters.
     */
    value: string;
  }

  /**
   * The vendor's shipping address.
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

export interface VendorRetrieveParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: The owners whose custom fields to return on vendors. Defaults to
   * `["0"]`, the public custom fields people create and see in QuickBooks. For an
   * application's private custom fields, list its owner ID, a GUID in braces. Only
   * listed owners are returned, so keep `"0"` for the public ones. QuickBooks
   * rejects the whole request if a listed private owner has no custom fields for
   * vendors.
   */
  customFieldOwnerIds?: Array<string>;
}

export interface VendorUpdateParams {
  /**
   * Body param: The current QuickBooks-assigned revision number of the vendor object
   * you are updating, which you can get by fetching the object first. Provide the
   * most recent `revisionNumber` to ensure you're working with the latest data;
   * otherwise, the update will return an error.
   */
  revisionNumber: string;

  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Body param: The vendor's account number, which appears in the QuickBooks chart
   * of accounts, reports, and graphs.
   *
   * Note that if the "Use Account Numbers" preference is turned off in QuickBooks,
   * the account number may not be visible in the user interface, but it can still be
   * set and retrieved through the API.
   *
   * Maximum length: 99 characters.
   */
  accountNumber?: string;

  /**
   * Body param: Additional alternate contacts for this vendor.
   */
  additionalContacts?: Array<VendorUpdateParams.AdditionalContact>;

  /**
   * Body param: Additional notes about this vendor.
   */
  additionalNotes?: Array<VendorUpdateParams.AdditionalNote>;

  /**
   * Body param: The name of a alternate contact person for this vendor.
   *
   * Maximum length: 41 characters.
   */
  alternateContact?: string;

  /**
   * Body param: The vendor's alternate telephone number.
   *
   * Maximum length: 21 characters.
   */
  alternatePhone?: string;

  /**
   * Body param: The vendor's billing address.
   *
   * **NOTE**: Address fields you omit keep their stored values; send a field as an
   * empty string to clear it.
   */
  billingAddress?: VendorUpdateParams.BillingAddress;

  /**
   * Body param: The vendor's billing rate, used to override service item rates in
   * time tracking activities.
   */
  billingRateId?: string;

  /**
   * Body param: An email address to carbon copy (CC) on communications with this
   * vendor.
   *
   * Maximum length: 1023 characters.
   */
  ccEmail?: string;

  /**
   * Body param: The vendor's class. Classes can be used to categorize objects into
   * meaningful segments, such as department, location, or type of work. In
   * QuickBooks, class tracking is off by default.
   */
  classId?: string;

  /**
   * Body param: The name of the company associated with this vendor. This name is
   * used on invoices, checks, and other forms.
   *
   * Maximum length: 41 characters.
   */
  companyName?: string;

  /**
   * Body param: The name of the primary contact person for this vendor.
   *
   * Maximum length: 41 characters.
   */
  contact?: string;

  /**
   * Body param: The vendor's credit limit, represented as a decimal string. This is
   * the maximum amount of money that can be spent being before billed by this
   * vendor. If `null`, there is no credit limit.
   *
   * Decimal string format: exactly 2 decimal places when cents are included and up
   * to 13 digits before the decimal point (for example, "123.45").
   */
  creditLimit?: string;

  /**
   * Body param: The vendor's currency. For built-in currencies, the name and code
   * are standard ISO 4217 international values. For user-defined currencies, all
   * values are editable.
   */
  currencyId?: string;

  /**
   * Body param: Additional custom contact fields for this vendor, such as phone
   * numbers or email addresses.
   *
   * Maximum: 8 items.
   */
  customContactFields?: Array<VendorUpdateParams.CustomContactField>;

  /**
   * Body param: The expense accounts to prefill when entering bills for this vendor.
   *
   * Maximum: 3 items.
   */
  defaultExpenseAccountIds?: Array<string>;

  /**
   * Body param: The vendor's email address.
   *
   * Maximum length: 1023 characters.
   */
  email?: string;

  /**
   * Body param: The vendor's fax number.
   *
   * Maximum length: 21 characters.
   */
  fax?: string;

  /**
   * Body param: The first name of the contact person for this vendor.
   *
   * Maximum length: 25 characters.
   */
  firstName?: string;

  /**
   * Body param: Indicates whether this vendor is active. Inactive objects are
   * typically hidden from views and reports in QuickBooks. Defaults to `true`.
   */
  isActive?: boolean;

  /**
   * Body param: Indicates whether tax is charged on top of tax for this vendor, for
   * use in Canada or the UK.
   */
  isCompoundingTax?: boolean;

  /**
   * Body param: Indicates whether this vendor is eligible to receive a 1099 form for
   * tax reporting purposes. When `true`, then the fields `taxId` and
   * `billingAddress` are required.
   */
  isEligibleFor1099?: boolean;

  /**
   * Body param: Indicates whether this vendor is a sales tax agency.
   */
  isSalesTaxAgency?: boolean;

  /**
   * Body param: Indicates whether tax is tracked on purchases for this vendor, for
   * use in Canada or the UK.
   */
  isTrackingPurchaseTax?: boolean;

  /**
   * Body param: Indicates whether tax is tracked on sales for this vendor, for use
   * in Canada or the UK.
   */
  isTrackingSalesTax?: boolean;

  /**
   * Body param: The job title of the contact person for this vendor.
   *
   * Maximum length: 41 characters.
   */
  jobTitle?: string;

  /**
   * Body param: The last name of the contact person for this vendor.
   *
   * Maximum length: 25 characters.
   */
  lastName?: string;

  /**
   * Body param: The middle name of the contact person for this vendor.
   *
   * Maximum length: 5 characters.
   */
  middleName?: string;

  /**
   * Body param: The case-insensitive unique name of this vendor, unique across all
   * vendors.
   *
   * **NOTE**: Vendors do not have a `fullName` field because they are not
   * hierarchical objects, which is why `name` is unique for them but not for objects
   * that have parents.
   *
   * Maximum length: 41 characters.
   */
  name?: string;

  /**
   * Body param: The vendor's name as it should appear on checks issued to this
   * vendor.
   *
   * Maximum length: 41 characters.
   */
  nameOnCheck?: string;

  /**
   * Body param: A note or comment about this vendor.
   *
   * Maximum length: 4095 characters.
   */
  note?: string;

  /**
   * Body param: The vendor's primary telephone number.
   *
   * Maximum length: 21 characters.
   */
  phone?: string;

  /**
   * Body param: The account used for tracking taxes on purchases for this vendor,
   * for use in Canada or the UK.
   */
  purchaseTaxAccountId?: string;

  /**
   * Body param: The vendor's tax reporting period, for use in Canada or the UK.
   */
  reportingPeriod?: 'monthly' | 'quarterly';

  /**
   * Body param: The account used for tracking taxes on sales for this vendor, for
   * use in Canada or the UK.
   */
  salesTaxAccountId?: string;

  /**
   * Body param: The default sales-tax code for transactions with this vendor,
   * determining whether the transactions are taxable or non-taxable. This can be
   * overridden at the transaction or transaction-line level.
   *
   * Default codes include "Non" (non-taxable) and "Tax" (taxable), but custom codes
   * can also be created in QuickBooks Desktop. If QuickBooks Desktop is not set up
   * to charge sales tax (via the "Do You Charge Sales Tax?" preference), it assigns
   * the default non-taxable sales-tax code configured in the company file to all
   * sales.
   */
  salesTaxCodeId?: string;

  /**
   * Body param: The country for which sales tax is collected for this vendor.
   */
  salesTaxCountry?: 'australia' | 'canada' | 'uk' | 'us';

  /**
   * Body param: The vendor's sales tax return information, used for tracking and
   * reporting sales tax liabilities.
   */
  salesTaxReturnId?: string;

  /**
   * Body param: The formal salutation title that precedes the name of the contact
   * person for this vendor, such as "Mr.", "Ms.", or "Dr.".
   *
   * Maximum length: 15 characters.
   */
  salutation?: string;

  /**
   * Body param: The vendor's shipping address.
   *
   * **NOTE**: Address fields you omit keep their stored values; send a field as an
   * empty string to clear it.
   */
  shippingAddress?: VendorUpdateParams.ShippingAddress;

  /**
   * Body param: The vendor's tax identification number (e.g., EIN or SSN).
   *
   * Maximum length: 15 characters.
   */
  taxIdentificationNumber?: string;

  /**
   * Body param: The vendor's tax registration number, for use in Canada or the UK.
   *
   * Maximum length: 30 characters.
   */
  taxRegistrationNumber?: string;

  /**
   * Body param: The vendor's payment terms, defining when payment is due and any
   * applicable discounts.
   */
  termsId?: string;

  /**
   * Body param: The vendor's type, used for categorizing vendors into meaningful
   * segments, such as industry or region.
   */
  vendorTypeId?: string;
}

export namespace VendorUpdateParams {
  export interface AdditionalContact {
    /**
     * The QuickBooks-assigned unique identifier of the contact to update.
     */
    id: string;

    /**
     * The current QuickBooks-assigned revision number of the contact object you are
     * updating, which you can get by fetching the object first. Provide the most
     * recent `revisionNumber` to ensure you're working with the latest data;
     * otherwise, the update will return an error.
     */
    revisionNumber: string;

    /**
     * Additional custom contact fields for this contact, such as phone numbers or
     * email addresses.
     *
     * Maximum: 5 items.
     */
    customContactFields?: Array<AdditionalContact.CustomContactField>;

    /**
     * The contact's first name.
     *
     * Maximum length: 25 characters.
     */
    firstName?: string;

    /**
     * The contact's job title.
     *
     * Maximum length: 41 characters.
     */
    jobTitle?: string;

    /**
     * The contact's last name.
     *
     * Maximum length: 25 characters.
     */
    lastName?: string;

    /**
     * The contact's middle name.
     *
     * Maximum length: 5 characters.
     */
    middleName?: string;

    /**
     * The contact's formal salutation title that precedes their name, such as "Mr.",
     * "Ms.", or "Dr.".
     *
     * Maximum length: 15 characters.
     */
    salutation?: string;
  }

  export namespace AdditionalContact {
    export interface CustomContactField {
      /**
       * The name of the contact field (e.g., "old address", "secondary phone").
       *
       * Maximum length: 40 characters.
       */
      name: string;

      /**
       * The value of the contact field.
       *
       * Maximum length: 255 characters.
       */
      value: string;
    }
  }

  export interface AdditionalNote {
    /**
     * The ID of the note to update.
     */
    id: number;

    /**
     * The text of this note.
     *
     * Maximum length: 4095 characters.
     */
    note: string;
  }

  /**
   * The vendor's billing address.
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

  export interface CustomContactField {
    /**
     * The name of the contact field (e.g., "old address", "secondary phone").
     *
     * Maximum length: 40 characters.
     */
    name: string;

    /**
     * The value of the contact field.
     *
     * Maximum length: 255 characters.
     */
    value: string;
  }

  /**
   * The vendor's shipping address.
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

export interface VendorListParams extends CursorPageParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: Filter for vendors of these classes. A class is a way end-users can
   * categorize vendors in QuickBooks.
   */
  classIds?: Array<string>;

  /**
   * Query param: Filter for vendors in these currencies.
   */
  currencyIds?: Array<string>;

  /**
   * Query param: The owners whose custom fields to return on vendors. Defaults to
   * `["0"]`, the public custom fields people create and see in QuickBooks. For an
   * application's private custom fields, list its owner ID, a GUID in braces. Only
   * listed owners are returned, so keep `"0"` for the public ones. QuickBooks
   * rejects the whole request if a listed private owner has no custom fields for
   * vendors.
   */
  customFieldOwnerIds?: Array<string>;

  /**
   * Query param: Filter for specific vendors by their QuickBooks-assigned unique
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
   * Query param: Filter for vendors whose `name` contains this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameStartsWith` or
   * `nameEndsWith`.
   */
  nameContains?: string;

  /**
   * Query param: Filter for vendors whose `name` ends with this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains` or
   * `nameStartsWith`.
   */
  nameEndsWith?: string;

  /**
   * Query param: Filter for vendors whose `name` sorts at or after this value
   * (inclusive), compared case-insensitively in QuickBooks' sort order: punctuation
   * first, then digits, then letters.
   *
   * When you set `nameFrom` or `nameTo`, QuickBooks returns vendors sorted by `name`
   * in that order; without either, the order is not guaranteed. To page through
   * vendors by name, see
   * [Paging by name](https://docs.conductor.is/api-ref/pagination#paging-by-name).
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains`,
   * `nameStartsWith`, or `nameEndsWith`.
   */
  nameFrom?: string;

  /**
   * Query param: Filter for specific vendors by their name(s), case-insensitive.
   * Like `id`, `name` is a unique identifier for a vendor.
   *
   * **IMPORTANT**: If you include this parameter, QuickBooks will ignore all other
   * query parameters for this request.
   *
   * **NOTE**: If any of the values you specify in this parameter are not found, the
   * request will return an error.
   */
  names?: Array<string>;

  /**
   * Query param: Filter for vendors whose `name` starts with this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains` or
   * `nameEndsWith`.
   */
  nameStartsWith?: string;

  /**
   * Query param: Filter for vendors whose `name` sorts at or before this value
   * (inclusive), compared case-insensitively in QuickBooks' sort order: punctuation
   * first, then digits, then letters. If you also set `nameFrom`, it must not sort
   * after this value, or QuickBooks returns an error.
   *
   * When you set `nameFrom` or `nameTo`, QuickBooks returns vendors sorted by `name`
   * in that order; without either, the order is not guaranteed.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains`,
   * `nameStartsWith`, or `nameEndsWith`.
   */
  nameTo?: string;

  /**
   * Query param: Filter for vendors that are active, inactive, or both.
   */
  status?: 'active' | 'all' | 'inactive';

  /**
   * Query param: Filter for vendors whose `balance` equals this amount, represented
   * as a decimal string. You can only use one total-balance filter at a time.
   */
  totalBalance?: string;

  /**
   * Query param: Filter for vendors whose `balance` is greater than this amount,
   * represented as a decimal string. You can only use one total-balance filter at a
   * time.
   */
  totalBalanceGreaterThan?: string;

  /**
   * Query param: Filter for vendors whose `balance` is greater than or equal to this
   * amount, represented as a decimal string. You can only use one total-balance
   * filter at a time.
   */
  totalBalanceGreaterThanOrEqualTo?: string;

  /**
   * Query param: Filter for vendors whose `balance` is less than this amount,
   * represented as a decimal string. You can only use one total-balance filter at a
   * time.
   */
  totalBalanceLessThan?: string;

  /**
   * Query param: Filter for vendors whose `balance` is less than or equal to this
   * amount, represented as a decimal string. You can only use one total-balance
   * filter at a time.
   */
  totalBalanceLessThanOrEqualTo?: string;

  /**
   * Query param: Filter for vendors updated on or after this date/time. Accepts the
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
   * Query param: Filter for vendors updated on or before this date/time. Accepts the
   * following ISO 8601 formats:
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

export interface VendorCountParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: Filter for vendors of these classes. A class is a way end-users can
   * categorize vendors in QuickBooks.
   */
  classIds?: Array<string>;

  /**
   * Query param: Filter for vendors in these currencies.
   */
  currencyIds?: Array<string>;

  /**
   * Query param: Filter for vendors whose `name` contains this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameStartsWith` or
   * `nameEndsWith`.
   */
  nameContains?: string;

  /**
   * Query param: Filter for vendors whose `name` ends with this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains` or
   * `nameStartsWith`.
   */
  nameEndsWith?: string;

  /**
   * Query param: Filter for vendors whose `name` sorts at or after this value
   * (inclusive), compared case-insensitively in QuickBooks' sort order: punctuation
   * first, then digits, then letters.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains`,
   * `nameStartsWith`, or `nameEndsWith`.
   */
  nameFrom?: string;

  /**
   * Query param: Filter for vendors whose `name` starts with this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains` or
   * `nameEndsWith`.
   */
  nameStartsWith?: string;

  /**
   * Query param: Filter for vendors whose `name` sorts at or before this value
   * (inclusive), compared case-insensitively in QuickBooks' sort order: punctuation
   * first, then digits, then letters. If you also set `nameFrom`, it must not sort
   * after this value, or QuickBooks returns an error.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains`,
   * `nameStartsWith`, or `nameEndsWith`.
   */
  nameTo?: string;

  /**
   * Query param: Filter for vendors that are active, inactive, or both.
   */
  status?: 'active' | 'all' | 'inactive';

  /**
   * Query param: Filter for vendors whose `balance` equals this amount, represented
   * as a decimal string. You can only use one total-balance filter at a time.
   */
  totalBalance?: string;

  /**
   * Query param: Filter for vendors whose `balance` is greater than this amount,
   * represented as a decimal string. You can only use one total-balance filter at a
   * time.
   */
  totalBalanceGreaterThan?: string;

  /**
   * Query param: Filter for vendors whose `balance` is greater than or equal to this
   * amount, represented as a decimal string. You can only use one total-balance
   * filter at a time.
   */
  totalBalanceGreaterThanOrEqualTo?: string;

  /**
   * Query param: Filter for vendors whose `balance` is less than this amount,
   * represented as a decimal string. You can only use one total-balance filter at a
   * time.
   */
  totalBalanceLessThan?: string;

  /**
   * Query param: Filter for vendors whose `balance` is less than or equal to this
   * amount, represented as a decimal string. You can only use one total-balance
   * filter at a time.
   */
  totalBalanceLessThanOrEqualTo?: string;

  /**
   * Query param: Filter for vendors updated on or after this date/time. Accepts the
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
   * Query param: Filter for vendors updated on or before this date/time. Accepts the
   * following ISO 8601 formats:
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

export interface VendorSetCustomFieldsParams {
  /**
   * Body param: The custom field values to set or clear on the vendor. Custom fields
   * you leave out keep their values.
   */
  customFields: Array<VendorSetCustomFieldsParams.CustomField>;

  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;
}

export namespace VendorSetCustomFieldsParams {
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

export declare namespace Vendors {
  export {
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
