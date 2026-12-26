// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Accounts extends APIResource {
  /**
   * Creates a new financial account. QuickBooks requires you to pick a supported
   * account type for the chart of accounts, and non-posting types can’t be created
   * through the API.
   *
   * @example
   * ```ts
   * const account = await conductor.qbd.accounts.create({
   *   accountType: 'bank',
   *   name: 'Accounts-Payable',
   *   conductorEndUserId: 'end_usr_1234567abcdefg',
   * });
   * ```
   */
  create(params: AccountCreateParams, options?: RequestOptions): APIPromise<Account> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post('/quickbooks-desktop/accounts', {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Retrieves an account by ID.
   *
   * **IMPORTANT:** If you need to fetch multiple specific accounts by ID, use the
   * list endpoint instead with the `ids` parameter. It accepts an array of IDs so
   * you can batch the request into a single call, which is significantly faster.
   *
   * @example
   * ```ts
   * const account = await conductor.qbd.accounts.retrieve(
   *   '80000001-1234567890',
   *   { conductorEndUserId: 'end_usr_1234567abcdefg' },
   * );
   * ```
   */
  retrieve(id: string, params: AccountRetrieveParams, options?: RequestOptions): APIPromise<Account> {
    const { conductorEndUserId, ...query } = params;
    return this._client.get(path`/quickbooks-desktop/accounts/${id}`, {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Updates an existing financial account. You can rename the account, adjust
   * numbering, or change supported attributes, but QuickBooks won’t let you convert
   * it to a non-posting type via the API.
   *
   * @example
   * ```ts
   * const account = await conductor.qbd.accounts.update(
   *   '80000001-1234567890',
   *   {
   *     revisionNumber: '1721172183',
   *     conductorEndUserId: 'end_usr_1234567abcdefg',
   *   },
   * );
   * ```
   */
  update(id: string, params: AccountUpdateParams, options?: RequestOptions): APIPromise<Account> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post(path`/quickbooks-desktop/accounts/${id}`, {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Returns a list of accounts.
   *
   * **NOTE:** QuickBooks Desktop does not support pagination for accounts; hence,
   * there is no `cursor` parameter. Users typically have few accounts.
   *
   * @example
   * ```ts
   * const accounts = await conductor.qbd.accounts.list({
   *   conductorEndUserId: 'end_usr_1234567abcdefg',
   * });
   * ```
   */
  list(params: AccountListParams, options?: RequestOptions): APIPromise<AccountListResponse> {
    const { conductorEndUserId, ...query } = params;
    return this._client.get('/quickbooks-desktop/accounts', {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Returns the total number of accounts that match your filters, without fetching
   * the records themselves. It accepts only the list operation's filter parameters.
   * Only paginated lists return `remainingCount`, the number of records left after
   * the current page.
   *
   * @example
   * ```ts
   * const count = await conductor.qbd.accounts.count({
   *   conductorEndUserId: 'end_usr_1234567abcdefg',
   * });
   * ```
   */
  count(params: AccountCountParams, options?: RequestOptions): APIPromise<Shared.Count> {
    const { conductorEndUserId, ...query } = params;
    return this._client.get('/quickbooks-desktop/accounts/count', {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Sets or clears custom field values on an account. Each value you send replaces
   * the existing value of its custom field. To clear a custom field's existing
   * value, send an empty string. Custom fields you omit from your request keep their
   * existing values.
   *
   * If the request fails, QuickBooks may still have saved some of the values you
   * sent, because it saves each value separately. The error names the custom fields
   * QuickBooks did not save. You can safely send the same request again.
   *
   * **NOTE**: This request has no `revisionNumber` parameter, but it still updates
   * the account's `revisionNumber`. Use the `revisionNumber` returned in the
   * response for your next update.
   *
   * @example
   * ```ts
   * const account =
   *   await conductor.qbd.accounts.setCustomFields(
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
    params: AccountSetCustomFieldsParams,
    options?: RequestOptions,
  ): APIPromise<Account> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post(path`/quickbooks-desktop/accounts/${id}/set-custom-fields`, {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }
}

export interface Account {
  /**
   * The unique identifier assigned by QuickBooks to this account. This ID is unique
   * across all accounts but not across different QuickBooks object types.
   */
  id: string;

  /**
   * The account's account number, which appears in the QuickBooks chart of accounts,
   * reports, and graphs.
   *
   * Note that if the "Use Account Numbers" preference is turned off in QuickBooks,
   * the account number may not be visible in the user interface, but it can still be
   * set and retrieved through the API.
   */
  accountNumber: string | null;

  /**
   * The classification of this account, indicating its purpose within the chart of
   * accounts.
   *
   * **NOTE**: You cannot create an account of type `non_posting` through the API
   * because QuickBooks creates these accounts behind the scenes.
   */
  accountType:
    | 'accounts_payable'
    | 'accounts_receivable'
    | 'bank'
    | 'cost_of_goods_sold'
    | 'credit_card'
    | 'equity'
    | 'expense'
    | 'fixed_asset'
    | 'income'
    | 'long_term_liability'
    | 'non_posting'
    | 'other_asset'
    | 'other_current_asset'
    | 'other_current_liability'
    | 'other_expense'
    | 'other_income';

  /**
   * The current balance of this account only, excluding balances from any
   * subordinate accounts, represented as a decimal string. Compare with
   * `totalBalance`. Note that income accounts and balance sheet accounts may not
   * have balances.
   */
  balance: string | null;

  /**
   * The bank account number or identifying note for this account. Access to this
   * field may be restricted based on permissions.
   */
  bankAccountNumber: string | null;

  /**
   * Indicates how this account is classified for cash flow reporting. If `none`, the
   * account has not been classified. If `not_applicable`, the account does not
   * qualify to be classified (e.g., a bank account tracking cash transactions is not
   * part of a cash flow report).
   */
  cashFlowClassification: 'financing' | 'investing' | 'none' | 'not_applicable' | 'operating' | null;

  /**
   * The date and time when this account was created, in ISO 8601 format
   * (YYYY-MM-DDThh:mm:ss±hh:mm), which QuickBooks Desktop interprets in the local
   * timezone of the end-user's computer.
   */
  createdAt: string;

  /**
   * The account's currency. For built-in currencies, the name and code are standard
   * ISO 4217 international values. For user-defined currencies, all values are
   * editable.
   */
  currency: Account.Currency | null;

  /**
   * The custom fields that have a value on this account, for the owners named in the
   * request's `customFieldOwnerIds` (by default, the public custom fields).
   *
   * **NOTE**: To set or clear custom field values, use the set-custom-fields
   * endpoint. An update cannot change them, and its response returns this as an
   * empty array even when values exist; retrieve the record to see them.
   */
  customFields: Array<Account.CustomField>;

  /**
   * A description of this account.
   */
  description: string | null;

  /**
   * The case-insensitive fully-qualified unique name of this account, formed by
   * combining the names of its hierarchical parent objects with its own `name`,
   * separated by colons. For example, if an account is under "Corporate" and has the
   * `name` "Accounts-Payable", its `fullName` would be "Corporate:Accounts-Payable".
   *
   * **NOTE**: Unlike `name`, `fullName` is guaranteed to be unique across all
   * account objects. However, `fullName` can still be arbitrarily changed by the
   * QuickBooks user when they modify the underlying `name` field.
   */
  fullName: string;

  /**
   * Indicates whether this account is active. Inactive objects are typically hidden
   * from views and reports in QuickBooks. Defaults to `true`.
   */
  isActive: boolean;

  /**
   * Indicates whether this account is used for tracking taxes.
   */
  isTaxAccount: boolean | null;

  /**
   * The case-insensitive name of this account. Not guaranteed to be unique because
   * it does not include the names of its hierarchical parent objects like `fullName`
   * does. For example, two accounts could both have the `name` "Accounts-Payable",
   * but they could have unique `fullName` values, such as
   * "Corporate:Accounts-Payable" and "Finance:Accounts-Payable".
   */
  name: string;

  /**
   * The type of object. This value is always `"qbd_account"`.
   */
  objectType: 'qbd_account';

  /**
   * The parent account one level above this one in the hierarchy. For example, if
   * this account has a `fullName` of "Corporate:Accounts-Payable", its parent has a
   * `fullName` of "Corporate". If this account is at the top level, this field will
   * be `null`.
   */
  parent: Account.Parent | null;

  /**
   * The current QuickBooks-assigned revision number of this account object, which
   * changes each time the object is modified. When updating this object, you must
   * provide the most recent `revisionNumber` to ensure you're working with the
   * latest data; otherwise, the update will return an error.
   */
  revisionNumber: string;

  /**
   * The default sales-tax code for transactions with this account, determining
   * whether the transactions are taxable or non-taxable. This can be overridden at
   * the transaction or transaction-line level.
   *
   * Default codes include "Non" (non-taxable) and "Tax" (taxable), but custom codes
   * can also be created in QuickBooks Desktop. If QuickBooks Desktop is not set up
   * to charge sales tax (via the "Do You Charge Sales Tax?" preference), it assigns
   * the default non-taxable sales-tax code configured in the company file to all
   * sales.
   */
  salesTaxCode: Account.SalesTaxCode | null;

  /**
   * Indicates if this account is a special account automatically created by
   * QuickBooks for specific purposes.
   */
  specialAccountType:
    | 'accounts_payable'
    | 'accounts_receivable'
    | 'condense_item_adjustment_expenses'
    | 'cost_of_goods_sold'
    | 'direct_deposit_liabilities'
    | 'estimates'
    | 'exchange_gain_loss'
    | 'inventory_assets'
    | 'item_receipt_account'
    | 'opening_balance_equity'
    | 'payroll_expenses'
    | 'payroll_liabilities'
    | 'petty_cash'
    | 'purchase_orders'
    | 'reconciliation_differences'
    | 'retained_earnings'
    | 'sales_orders'
    | 'sales_tax_payable'
    | 'uncategorized_expenses'
    | 'uncategorized_income'
    | 'undeposited_funds'
    | null;

  /**
   * The depth level of this account in the hierarchy. A top-level account has a
   * `sublevel` of 0; each subsequent sublevel increases this number by 1. For
   * example, an account with a `fullName` of "Corporate:Accounts-Payable" would have
   * a `sublevel` of 1.
   */
  sublevel: number;

  /**
   * The account's tax line details, used for tax reporting purposes.
   */
  taxLineDetails: Account.TaxLineDetails | null;

  /**
   * The combined balance of this account and all its sub-accounts, represented as a
   * decimal string. For example, the `totalBalance` for XYZ Bank would be the total
   * of the balances of all its sub-accounts (checking, savings, and so on). If XYZ
   * Bank did not have any sub-accounts, `totalBalance` and `balance` would be the
   * same.
   */
  totalBalance: string | null;

  /**
   * The date and time when this account was last updated, in ISO 8601 format
   * (YYYY-MM-DDThh:mm:ss±hh:mm), which QuickBooks Desktop interprets in the local
   * timezone of the end-user's computer.
   */
  updatedAt: string;
}

export namespace Account {
  /**
   * The account's currency. For built-in currencies, the name and code are standard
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
   * The parent account one level above this one in the hierarchy. For example, if
   * this account has a `fullName` of "Corporate:Accounts-Payable", its parent has a
   * `fullName` of "Corporate". If this account is at the top level, this field will
   * be `null`.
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
   * The default sales-tax code for transactions with this account, determining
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
   * The account's tax line details, used for tax reporting purposes.
   */
  export interface TaxLineDetails {
    /**
     * The identifier of the tax line associated with this account. You can see a list
     * of all available values for this field by calling the endpoint for account tax
     * lines.
     */
    taxLineId: number;

    /**
     * The name of the tax line associated with this account, as it appears on the tax
     * form.
     */
    taxLineName: string | null;
  }
}

export interface AccountListResponse {
  /**
   * The array of accounts.
   */
  data: Array<Account>;

  /**
   * The type of object. This value is always `"list"`.
   */
  objectType: 'list';

  /**
   * The endpoint URL where this list can be accessed.
   */
  url: string;
}

export interface AccountCreateParams {
  /**
   * Body param: The classification of this account, indicating its purpose within
   * the chart of accounts.
   *
   * **NOTE**: You cannot create an account of type `non_posting` through the API
   * because QuickBooks creates these accounts behind the scenes.
   */
  accountType:
    | 'accounts_payable'
    | 'accounts_receivable'
    | 'bank'
    | 'cost_of_goods_sold'
    | 'credit_card'
    | 'equity'
    | 'expense'
    | 'fixed_asset'
    | 'income'
    | 'long_term_liability'
    | 'non_posting'
    | 'other_asset'
    | 'other_current_asset'
    | 'other_current_liability'
    | 'other_expense'
    | 'other_income';

  /**
   * Body param: The case-insensitive name of this account. Not guaranteed to be
   * unique because it does not include the names of its hierarchical parent objects
   * like `fullName` does. For example, two accounts could both have the `name`
   * "Accounts-Payable", but they could have unique `fullName` values, such as
   * "Corporate:Accounts-Payable" and "Finance:Accounts-Payable".
   *
   * Maximum length: 31 characters.
   */
  name: string;

  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Body param: The account's account number, which appears in the QuickBooks chart
   * of accounts, reports, and graphs.
   *
   * Note that if the "Use Account Numbers" preference is turned off in QuickBooks,
   * the account number may not be visible in the user interface, but it can still be
   * set and retrieved through the API.
   *
   * Maximum length: 7 characters.
   */
  accountNumber?: string;

  /**
   * Body param: The bank account number or identifying note for this account. Access
   * to this field may be restricted based on permissions.
   *
   * Maximum length: 25 characters.
   */
  bankAccountNumber?: string;

  /**
   * Body param: The account's currency. For built-in currencies, the name and code
   * are standard ISO 4217 international values. For user-defined currencies, all
   * values are editable.
   */
  currencyId?: string;

  /**
   * Body param: A description of this account.
   *
   * Maximum length: 200 characters.
   */
  description?: string;

  /**
   * Body param: Indicates whether this account is active. Inactive objects are
   * typically hidden from views and reports in QuickBooks. Defaults to `true`.
   */
  isActive?: boolean;

  /**
   * Body param: The amount of money in, or the value of, this account as of
   * `openingBalanceDate`, represented as a decimal string. On a bank statement, this
   * would be the amount of money in the account at the beginning of the statement
   * period.
   *
   * Decimal string format: exactly 2 decimal places when cents are included and up
   * to 13 digits before the decimal point (for example, "123.45").
   */
  openingBalance?: string;

  /**
   * Body param: The date of the opening balance of this account, in ISO 8601 format
   * (YYYY-MM-DD).
   */
  openingBalanceDate?: string;

  /**
   * Body param: The parent account one level above this one in the hierarchy. For
   * example, if this account has a `fullName` of "Corporate:Accounts-Payable", its
   * parent has a `fullName` of "Corporate". If this account is at the top level,
   * this field will be `null`.
   */
  parentId?: string;

  /**
   * Body param: The default sales-tax code for transactions with this account,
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
   * Body param: The identifier of the tax line associated with this account. You can
   * see a list of all available values for this field by calling the endpoint for
   * account tax lines.
   */
  taxLineId?: number;
}

export interface AccountRetrieveParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: The owners whose custom fields to return on accounts. Defaults to
   * `["0"]`, the public custom fields people create and see in QuickBooks. For an
   * application's private custom fields, list its owner ID, a GUID in braces. Only
   * listed owners are returned, so keep `"0"` for the public ones. QuickBooks
   * rejects the whole request if a listed private owner has no custom fields for
   * accounts.
   */
  customFieldOwnerIds?: Array<string>;
}

export interface AccountUpdateParams {
  /**
   * Body param: The current QuickBooks-assigned revision number of the account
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
   * Body param: The account's account number, which appears in the QuickBooks chart
   * of accounts, reports, and graphs.
   *
   * Note that if the "Use Account Numbers" preference is turned off in QuickBooks,
   * the account number may not be visible in the user interface, but it can still be
   * set and retrieved through the API.
   *
   * Maximum length: 7 characters.
   */
  accountNumber?: string;

  /**
   * Body param: The classification of this account, indicating its purpose within
   * the chart of accounts.
   *
   * **NOTE**: You cannot create an account of type `non_posting` through the API
   * because QuickBooks creates these accounts behind the scenes.
   */
  accountType?:
    | 'accounts_payable'
    | 'accounts_receivable'
    | 'bank'
    | 'cost_of_goods_sold'
    | 'credit_card'
    | 'equity'
    | 'expense'
    | 'fixed_asset'
    | 'income'
    | 'long_term_liability'
    | 'non_posting'
    | 'other_asset'
    | 'other_current_asset'
    | 'other_current_liability'
    | 'other_expense'
    | 'other_income';

  /**
   * Body param: The bank account number or identifying note for this account. Access
   * to this field may be restricted based on permissions.
   *
   * Maximum length: 25 characters.
   */
  bankAccountNumber?: string;

  /**
   * Body param: The account's currency. For built-in currencies, the name and code
   * are standard ISO 4217 international values. For user-defined currencies, all
   * values are editable.
   */
  currencyId?: string;

  /**
   * Body param: A description of this account.
   *
   * Maximum length: 200 characters.
   */
  description?: string;

  /**
   * Body param: Indicates whether this account is active. Inactive objects are
   * typically hidden from views and reports in QuickBooks. Defaults to `true`.
   */
  isActive?: boolean;

  /**
   * Body param: The case-insensitive name of this account. Not guaranteed to be
   * unique because it does not include the names of its hierarchical parent objects
   * like `fullName` does. For example, two accounts could both have the `name`
   * "Accounts-Payable", but they could have unique `fullName` values, such as
   * "Corporate:Accounts-Payable" and "Finance:Accounts-Payable".
   *
   * Maximum length: 31 characters.
   */
  name?: string;

  /**
   * Body param: The amount of money in, or the value of, this account as of
   * `openingBalanceDate`, represented as a decimal string. On a bank statement, this
   * would be the amount of money in the account at the beginning of the statement
   * period.
   *
   * Decimal string format: exactly 2 decimal places when cents are included and up
   * to 13 digits before the decimal point (for example, "123.45").
   */
  openingBalance?: string;

  /**
   * Body param: The date of the opening balance of this account, in ISO 8601 format
   * (YYYY-MM-DD).
   */
  openingBalanceDate?: string;

  /**
   * Body param: The parent account one level above this one in the hierarchy. For
   * example, if this account has a `fullName` of "Corporate:Accounts-Payable", its
   * parent has a `fullName` of "Corporate". If this account is at the top level,
   * this field will be `null`.
   */
  parentId?: string;

  /**
   * Body param: The default sales-tax code for transactions with this account,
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
   * Body param: The identifier of the tax line associated with this account. You can
   * see a list of all available values for this field by calling the endpoint for
   * account tax lines.
   */
  taxLineId?: number;
}

export interface AccountListParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: Filter for accounts of this type.
   */
  accountType?:
    | 'accounts_payable'
    | 'accounts_receivable'
    | 'bank'
    | 'cost_of_goods_sold'
    | 'credit_card'
    | 'equity'
    | 'expense'
    | 'fixed_asset'
    | 'income'
    | 'long_term_liability'
    | 'non_posting'
    | 'other_asset'
    | 'other_current_asset'
    | 'other_current_liability'
    | 'other_expense'
    | 'other_income';

  /**
   * Query param: Filter for accounts in these currencies.
   */
  currencyIds?: Array<string>;

  /**
   * Query param: The owners whose custom fields to return on accounts. Defaults to
   * `["0"]`, the public custom fields people create and see in QuickBooks. For an
   * application's private custom fields, list its owner ID, a GUID in braces. Only
   * listed owners are returned, so keep `"0"` for the public ones. QuickBooks
   * rejects the whole request if a listed private owner has no custom fields for
   * accounts.
   */
  customFieldOwnerIds?: Array<string>;

  /**
   * Query param: Filter for specific accounts by their full-name(s),
   * case-insensitive. Like `id`, `fullName` is a unique identifier for an account,
   * formed by by combining the names of its parent objects with its own `name`,
   * separated by colons. For example, if an account is under "Corporate" and has the
   * `name` "Accounts-Payable", its `fullName` would be "Corporate:Accounts-Payable".
   *
   * **IMPORTANT**: If you include this parameter, QuickBooks will ignore all other
   * query parameters for this request.
   *
   * **NOTE**: If any of the values you specify in this parameter are not found, the
   * request will return an error.
   */
  fullNames?: Array<string>;

  /**
   * Query param: Filter for specific accounts by their QuickBooks-assigned unique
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
   * accounts, so this parameter only limits the response size.
   *
   * When this parameter is omitted, the endpoint returns all accounts without limit,
   * unlike paginated endpoints which default to 150 records.
   */
  limit?: number;

  /**
   * Query param: Filter for accounts whose `fullName` contains this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameStartsWith` or
   * `nameEndsWith`.
   */
  nameContains?: string;

  /**
   * Query param: Filter for accounts whose `fullName` ends with this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains` or
   * `nameStartsWith`.
   */
  nameEndsWith?: string;

  /**
   * Query param: Filter for accounts whose `fullName` sorts at or after this value
   * (inclusive), compared case-insensitively in QuickBooks' sort order: punctuation
   * first, then digits, then letters.
   *
   * **IMPORTANT**: Even when you set `nameFrom` or `nameTo`, QuickBooks returns
   * accounts in its own internal order, not sorted by name. Do not use these
   * parameters to page through accounts.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains`,
   * `nameStartsWith`, or `nameEndsWith`.
   */
  nameFrom?: string;

  /**
   * Query param: Filter for accounts whose `fullName` starts with this substring,
   * case-insensitive. To get everything under a parent, pass the parent's `fullName`
   * followed by a colon, such as "ABC:". Records under a parent are not matched by
   * the start of their own `name`; use `nameContains`.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains` or
   * `nameEndsWith`.
   */
  nameStartsWith?: string;

  /**
   * Query param: Filter for accounts whose `fullName` sorts at or before this value
   * (inclusive), compared case-insensitively in QuickBooks' sort order: punctuation
   * first, then digits, then letters. If you also set `nameFrom`, it must not sort
   * after this value, or QuickBooks returns an error.
   *
   * **IMPORTANT**: Even when you set `nameFrom` or `nameTo`, QuickBooks returns
   * accounts in its own internal order, not sorted by name. Do not use these
   * parameters to page through accounts.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains`,
   * `nameStartsWith`, or `nameEndsWith`.
   */
  nameTo?: string;

  /**
   * Query param: Filter for accounts that are active, inactive, or both.
   */
  status?: 'active' | 'all' | 'inactive';

  /**
   * Query param: Filter for accounts updated on or after this date/time. Accepts the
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
   * Query param: Filter for accounts updated on or before this date/time. Accepts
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

export interface AccountCountParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: Filter for accounts of this type.
   */
  accountType?:
    | 'accounts_payable'
    | 'accounts_receivable'
    | 'bank'
    | 'cost_of_goods_sold'
    | 'credit_card'
    | 'equity'
    | 'expense'
    | 'fixed_asset'
    | 'income'
    | 'long_term_liability'
    | 'non_posting'
    | 'other_asset'
    | 'other_current_asset'
    | 'other_current_liability'
    | 'other_expense'
    | 'other_income';

  /**
   * Query param: Filter for accounts in these currencies.
   */
  currencyIds?: Array<string>;

  /**
   * Query param: Filter for accounts whose `fullName` contains this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameStartsWith` or
   * `nameEndsWith`.
   */
  nameContains?: string;

  /**
   * Query param: Filter for accounts whose `fullName` ends with this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains` or
   * `nameStartsWith`.
   */
  nameEndsWith?: string;

  /**
   * Query param: Filter for accounts whose `fullName` sorts at or after this value
   * (inclusive), compared case-insensitively in QuickBooks' sort order: punctuation
   * first, then digits, then letters.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains`,
   * `nameStartsWith`, or `nameEndsWith`.
   */
  nameFrom?: string;

  /**
   * Query param: Filter for accounts whose `fullName` starts with this substring,
   * case-insensitive. To get everything under a parent, pass the parent's `fullName`
   * followed by a colon, such as "ABC:". Records under a parent are not matched by
   * the start of their own `name`; use `nameContains`.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains` or
   * `nameEndsWith`.
   */
  nameStartsWith?: string;

  /**
   * Query param: Filter for accounts whose `fullName` sorts at or before this value
   * (inclusive), compared case-insensitively in QuickBooks' sort order: punctuation
   * first, then digits, then letters. If you also set `nameFrom`, it must not sort
   * after this value, or QuickBooks returns an error.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains`,
   * `nameStartsWith`, or `nameEndsWith`.
   */
  nameTo?: string;

  /**
   * Query param: Filter for accounts that are active, inactive, or both.
   */
  status?: 'active' | 'all' | 'inactive';

  /**
   * Query param: Filter for accounts updated on or after this date/time. Accepts the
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
   * Query param: Filter for accounts updated on or before this date/time. Accepts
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

export interface AccountSetCustomFieldsParams {
  /**
   * Body param: The custom field values to set or clear on the account. Custom
   * fields you leave out keep their values.
   */
  customFields: Array<AccountSetCustomFieldsParams.CustomField>;

  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;
}

export namespace AccountSetCustomFieldsParams {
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

export declare namespace Accounts {
  export {
    type Account as Account,
    type AccountListResponse as AccountListResponse,
    type AccountCreateParams as AccountCreateParams,
    type AccountRetrieveParams as AccountRetrieveParams,
    type AccountUpdateParams as AccountUpdateParams,
    type AccountListParams as AccountListParams,
    type AccountCountParams as AccountCountParams,
    type AccountSetCustomFieldsParams as AccountSetCustomFieldsParams,
  };
}
