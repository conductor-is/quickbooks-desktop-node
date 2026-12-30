// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as QbdAPI from './qbd';
import { APIPromise } from '../../core/api-promise';
import { CursorPage, type CursorPageParams, PagePromise } from '../../core/pagination';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class JournalEntries extends APIResource {
  /**
   * Creates a journal entry with balanced debit and credit lines. QuickBooks Desktop
   * requires total debits to equal total credits, and any line that posts to
   * Accounts Receivable or Accounts Payable must include the related customer or
   * vendor reference.
   *
   * @example
   * ```ts
   * const journalEntry =
   *   await conductor.qbd.journalEntries.create({
   *     transactionDate: '2024-10-01',
   *     conductorEndUserId: 'end_usr_1234567abcdefg',
   *   });
   * ```
   */
  create(params: JournalEntryCreateParams, options?: RequestOptions): APIPromise<JournalEntry> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post('/quickbooks-desktop/journal-entries', {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Retrieves a journal entry by ID.
   *
   * **IMPORTANT**: If you need to fetch multiple specific journal entries by ID, use
   * the list endpoint instead with the `ids` parameter. It accepts an array of IDs
   * so you can batch the request into a single call, which is significantly faster.
   *
   * @example
   * ```ts
   * const journalEntry =
   *   await conductor.qbd.journalEntries.retrieve(
   *     '123ABC-1234567890',
   *     { conductorEndUserId: 'end_usr_1234567abcdefg' },
   *   );
   * ```
   */
  retrieve(
    id: string,
    params: JournalEntryRetrieveParams,
    options?: RequestOptions,
  ): APIPromise<JournalEntry> {
    const { conductorEndUserId, ...query } = params;
    return this._client.get(path`/quickbooks-desktop/journal-entries/${id}`, {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Updates an existing journal entry. Keep the debits and credits in balance, and
   * include the related customer or vendor on any A/R or A/P line you submit in the
   * update body.
   *
   * **NOTE**: If you include `lines`, QuickBooks Desktop replaces that line list
   * with the array you send, so include unchanged lines you want to keep and use
   * `id: "-1"` for new lines.
   *
   * @example
   * ```ts
   * const journalEntry =
   *   await conductor.qbd.journalEntries.update(
   *     '123ABC-1234567890',
   *     {
   *       revisionNumber: '1721172183',
   *       conductorEndUserId: 'end_usr_1234567abcdefg',
   *     },
   *   );
   * ```
   */
  update(id: string, params: JournalEntryUpdateParams, options?: RequestOptions): APIPromise<JournalEntry> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post(path`/quickbooks-desktop/journal-entries/${id}`, {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Returns a list of journal entries. Use the `cursor` parameter to paginate
   * through the results.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const journalEntry of conductor.qbd.journalEntries.list(
   *   { conductorEndUserId: 'end_usr_1234567abcdefg' },
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    params: JournalEntryListParams,
    options?: RequestOptions,
  ): PagePromise<JournalEntriesCursorPage, JournalEntry> {
    const { conductorEndUserId, ...query } = params;
    return this._client.getAPIList('/quickbooks-desktop/journal-entries', CursorPage<JournalEntry>, {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Permanently deletes a journal entry. The deletion will fail if the journal entry
   * is currently in use or has any linked transactions that are in use.
   *
   * @example
   * ```ts
   * const journalEntry =
   *   await conductor.qbd.journalEntries.delete(
   *     '123ABC-1234567890',
   *     { conductorEndUserId: 'end_usr_1234567abcdefg' },
   *   );
   * ```
   */
  delete(
    id: string,
    params: JournalEntryDeleteParams,
    options?: RequestOptions,
  ): APIPromise<JournalEntryDeleteResponse> {
    const { conductorEndUserId } = params;
    return this._client.delete(path`/quickbooks-desktop/journal-entries/${id}`, {
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Returns the total number of journal entries that match your filters, without
   * fetching the records themselves. It accepts only the list operation's filter
   * parameters. Only paginated lists return `remainingCount`, the number of records
   * left after the current page.
   *
   * @example
   * ```ts
   * const count = await conductor.qbd.journalEntries.count({
   *   conductorEndUserId: 'end_usr_1234567abcdefg',
   * });
   * ```
   */
  count(params: JournalEntryCountParams, options?: RequestOptions): APIPromise<QbdAPI.Count> {
    const { conductorEndUserId, ...query } = params;
    return this._client.get('/quickbooks-desktop/journal-entries/count', {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Sets or clears custom field values on a journal entry. Each value you send
   * replaces the existing value of its custom field. To clear a custom field's
   * existing value, send an empty string. Custom fields you omit from your request
   * keep their existing values.
   *
   * If the request fails, QuickBooks may still have saved some of the values you
   * sent, because it saves each value separately. The error names the custom fields
   * QuickBooks did not save. You can safely send the same request again.
   *
   * **NOTE**: This request has no `revisionNumber` parameter, but it still updates
   * the journal entry's `revisionNumber`. Use the `revisionNumber` returned in the
   * response for your next update.
   *
   * @example
   * ```ts
   * const journalEntry =
   *   await conductor.qbd.journalEntries.setCustomFields(
   *     '123ABC-1234567890',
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
    params: JournalEntrySetCustomFieldsParams,
    options?: RequestOptions,
  ): APIPromise<JournalEntry> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post(path`/quickbooks-desktop/journal-entries/${id}/set-custom-fields`, {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Voids a journal entry by setting its amount to zero while keeping a record of it
   * in QuickBooks. The void will fail if the journal entry is currently in use or
   * has any linked transactions that are in use.
   *
   * @example
   * ```ts
   * const response = await conductor.qbd.journalEntries.void(
   *   '123ABC-1234567890',
   *   { conductorEndUserId: 'end_usr_1234567abcdefg' },
   * );
   * ```
   */
  void(
    id: string,
    params: JournalEntryVoidParams,
    options?: RequestOptions,
  ): APIPromise<JournalEntryVoidResponse> {
    const { conductorEndUserId } = params;
    return this._client.post(path`/quickbooks-desktop/journal-entries/${id}/void`, {
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }
}

export type JournalEntriesCursorPage = CursorPage<JournalEntry>;

export interface JournalEntry {
  /**
   * The unique identifier assigned by QuickBooks to this journal entry. This ID is
   * unique across all transaction types.
   */
  id: string;

  /**
   * Indicates whether the amounts in this journal entry were entered in the
   * company's home currency rather than a foreign currency. When `true`, amounts are
   * in the home currency regardless of the `currency` field.
   */
  areAmountsEnteredInHomeCurrency: boolean | null;

  /**
   * The date and time when this journal entry was created, in ISO 8601 format
   * (YYYY-MM-DDThh:mm:ss±hh:mm), which QuickBooks Desktop interprets in the local
   * timezone of the end-user's computer.
   */
  createdAt: string;

  /**
   * The journal entry's credit lines.
   */
  creditLines: Array<JournalEntry.CreditLine>;

  /**
   * The journal entry's currency. For built-in currencies, the name and code are
   * standard ISO 4217 international values. For user-defined currencies, all values
   * are editable.
   */
  currency: JournalEntry.Currency | null;

  /**
   * The custom fields that have a value on this journal entry, for the owners named
   * in the request's `customFieldOwnerIds` (by default, the public custom fields).
   *
   * **NOTE**: To set or clear custom field values, use the set-custom-fields
   * endpoint. An update cannot change them, and its response returns this as an
   * empty array even when values exist; retrieve the record to see them.
   */
  customFields: Array<JournalEntry.CustomField>;

  /**
   * The journal entry's debit lines.
   */
  debitLines: Array<JournalEntry.DebitLine>;

  /**
   * The market exchange rate between this journal entry's currency and the home
   * currency in QuickBooks at the time of this transaction. Represented as a decimal
   * value (e.g., 1.2345 for 1 EUR = 1.2345 USD if USD is the home currency).
   */
  exchangeRate: number | null;

  /**
   * A globally unique identifier (GUID) you, the developer, can provide for tracking
   * this object in your external system. This field is immutable and can only be set
   * during object creation.
   */
  externalId: string | null;

  /**
   * Indicates whether this journal entry is an adjustment entry. When `true`,
   * QuickBooks retains the original entry information to maintain an audit trail of
   * the adjustments.
   */
  isAdjustment: boolean | null;

  /**
   * Indicates whether this journal entry is an adjustment made in the company's home
   * currency for a transaction that was originally recorded in a foreign currency.
   */
  isHomeCurrencyAdjustment: boolean | null;

  /**
   * This array shows the order in which QuickBooks Desktop stores the journal
   * entry's debit and credit lines. `lineOrder` lists one value for each row, from
   * top to bottom. `debit` means the next row in `debitLines`. `credit` means the
   * next row in `creditLines`.
   *
   * For example, suppose `creditLines` and `debitLines` each contain two rows. If
   * `lineOrder` is `["credit", "debit", "credit", "debit"]`, the four rows are
   * `creditLines[0]`, `debitLines[0]`, `creditLines[1]`, and `debitLines[1]`. The
   * form shows a credit directly above each debit.
   *
   * **NOTE**: Every response includes `lineOrder`. It is `[]` when `debitLines` and
   * `creditLines` are empty, including when `includeLineItems=false`.
   */
  lineOrder: Array<'debit' | 'credit'>;

  /**
   * The type of object. This value is always `"qbd_journal_entry"`.
   */
  objectType: 'qbd_journal_entry';

  /**
   * The case-sensitive user-defined reference number for this journal entry, which
   * can be used to identify the transaction in QuickBooks. This value is not
   * required to be unique and can be arbitrarily changed by the QuickBooks user.
   */
  refNumber: string | null;

  /**
   * The current QuickBooks-assigned revision number of this journal entry object,
   * which changes each time the object is modified. When updating this object, you
   * must provide the most recent `revisionNumber` to ensure you're working with the
   * latest data; otherwise, the update will return an error.
   */
  revisionNumber: string;

  /**
   * The date of this journal entry, in ISO 8601 format (YYYY-MM-DD).
   */
  transactionDate: string;

  /**
   * The date and time when this journal entry was last updated, in ISO 8601 format
   * (YYYY-MM-DDThh:mm:ss±hh:mm), which QuickBooks Desktop interprets in the local
   * timezone of the end-user's computer.
   */
  updatedAt: string;
}

export namespace JournalEntry {
  export interface CreditLine {
    /**
     * The unique identifier assigned by QuickBooks to this journal credit line. This
     * ID is unique across all transaction line types.
     */
    id: string;

    /**
     * The account to which this journal credit line is being credited. This will
     * increase the balance of this account.
     */
    account: CreditLine.Account | null;

    /**
     * The monetary amount of this journal credit line, represented as a decimal
     * string.
     */
    amount: string | null;

    /**
     * The billing status of this journal credit line.
     */
    billingStatus: 'billable' | 'has_been_billed' | 'not_billable' | null;

    /**
     * The journal credit line's class. Classes can be used to categorize objects into
     * meaningful segments, such as department, location, or type of work. In
     * QuickBooks, class tracking is off by default. If a class is specified for the
     * entire parent transaction, it is automatically applied to all journal credit
     * lines unless overridden here, at the transaction line level.
     */
    class: CreditLine.Class | null;

    /**
     * The customer, vendor, employee, or other entity associated with this journal
     * credit line.
     *
     * **IMPORTANT**: If the journal credit line's `account` is an Accounts Receivable
     * (A/R) account, this field must refer to a customer. If the journal credit line's
     * `account` is an Accounts Payable (A/P) account, this field must refer to a
     * vendor. If these requirements are not met, QuickBooks Desktop will not record
     * the transaction.
     */
    entity: CreditLine.Entity | null;

    /**
     * A memo or note for this journal credit line.
     */
    memo: string | null;

    /**
     * The type of object. This value is always `"qbd_journal_credit_line"`.
     */
    objectType: 'qbd_journal_credit_line';

    /**
     * The sales-tax item used to calculate the actual tax amount for this journal
     * credit line's transactions by applying a specific tax rate collected for a
     * single tax agency. Unlike `salesTaxCode`, which only indicates general
     * taxability, this field drives the actual tax calculation and reporting.
     */
    salesTaxItem: CreditLine.SalesTaxItem | null;
  }

  export namespace CreditLine {
    /**
     * The account to which this journal credit line is being credited. This will
     * increase the balance of this account.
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
     * The journal credit line's class. Classes can be used to categorize objects into
     * meaningful segments, such as department, location, or type of work. In
     * QuickBooks, class tracking is off by default. If a class is specified for the
     * entire parent transaction, it is automatically applied to all journal credit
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

    /**
     * The customer, vendor, employee, or other entity associated with this journal
     * credit line.
     *
     * **IMPORTANT**: If the journal credit line's `account` is an Accounts Receivable
     * (A/R) account, this field must refer to a customer. If the journal credit line's
     * `account` is an Accounts Payable (A/P) account, this field must refer to a
     * vendor. If these requirements are not met, QuickBooks Desktop will not record
     * the transaction.
     */
    export interface Entity {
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
     * The sales-tax item used to calculate the actual tax amount for this journal
     * credit line's transactions by applying a specific tax rate collected for a
     * single tax agency. Unlike `salesTaxCode`, which only indicates general
     * taxability, this field drives the actual tax calculation and reporting.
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
  }

  /**
   * The journal entry's currency. For built-in currencies, the name and code are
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

  export interface DebitLine {
    /**
     * The unique identifier assigned by QuickBooks to this journal debit line. This ID
     * is unique across all transaction line types.
     */
    id: string;

    /**
     * The account to which this journal debit line is being debited. This will
     * decrease the balance of this account.
     */
    account: DebitLine.Account | null;

    /**
     * The monetary amount of this journal debit line, represented as a decimal string.
     */
    amount: string | null;

    /**
     * The billing status of this journal debit line.
     */
    billingStatus: 'billable' | 'has_been_billed' | 'not_billable' | null;

    /**
     * The journal debit line's class. Classes can be used to categorize objects into
     * meaningful segments, such as department, location, or type of work. In
     * QuickBooks, class tracking is off by default. If a class is specified for the
     * entire parent transaction, it is automatically applied to all journal debit
     * lines unless overridden here, at the transaction line level.
     */
    class: DebitLine.Class | null;

    /**
     * The customer, vendor, employee, or other entity associated with this journal
     * debit line.
     *
     * **IMPORTANT**: If the journal debit line's `account` is an Accounts Receivable
     * (A/R) account, this field must refer to a customer. If the journal debit line's
     * `account` is an Accounts Payable (A/P) account, this field must refer to a
     * vendor. If these requirements are not met, QuickBooks Desktop will not record
     * the transaction.
     */
    entity: DebitLine.Entity | null;

    /**
     * A memo or note for this journal debit line.
     */
    memo: string | null;

    /**
     * The type of object. This value is always `"qbd_journal_debit_line"`.
     */
    objectType: 'qbd_journal_debit_line';

    /**
     * The sales-tax item used to calculate the actual tax amount for this journal
     * debit line's transactions by applying a specific tax rate collected for a single
     * tax agency. Unlike `salesTaxCode`, which only indicates general taxability, this
     * field drives the actual tax calculation and reporting.
     */
    salesTaxItem: DebitLine.SalesTaxItem | null;
  }

  export namespace DebitLine {
    /**
     * The account to which this journal debit line is being debited. This will
     * decrease the balance of this account.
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
     * The journal debit line's class. Classes can be used to categorize objects into
     * meaningful segments, such as department, location, or type of work. In
     * QuickBooks, class tracking is off by default. If a class is specified for the
     * entire parent transaction, it is automatically applied to all journal debit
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

    /**
     * The customer, vendor, employee, or other entity associated with this journal
     * debit line.
     *
     * **IMPORTANT**: If the journal debit line's `account` is an Accounts Receivable
     * (A/R) account, this field must refer to a customer. If the journal debit line's
     * `account` is an Accounts Payable (A/P) account, this field must refer to a
     * vendor. If these requirements are not met, QuickBooks Desktop will not record
     * the transaction.
     */
    export interface Entity {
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
     * The sales-tax item used to calculate the actual tax amount for this journal
     * debit line's transactions by applying a specific tax rate collected for a single
     * tax agency. Unlike `salesTaxCode`, which only indicates general taxability, this
     * field drives the actual tax calculation and reporting.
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
  }
}

export interface JournalEntryDeleteResponse {
  /**
   * The QuickBooks-assigned unique identifier of the deleted journal entry.
   */
  id: string;

  /**
   * Indicates whether the journal entry was deleted.
   */
  deleted: boolean;

  /**
   * The type of object. This value is always `"qbd_journal_entry"`.
   */
  objectType: 'qbd_journal_entry';

  /**
   * The case-sensitive user-defined reference number of the deleted journal entry.
   */
  refNumber: string | null;
}

export interface JournalEntryVoidResponse {
  /**
   * The QuickBooks-assigned unique identifier of the voided journal entry.
   */
  id: string;

  /**
   * The date and time when this journal entry was created, in ISO 8601 format
   * (YYYY-MM-DDThh:mm:ss+hh:mm), which QuickBooks Desktop interprets in the local
   * timezone of the end-user's computer.
   */
  createdAt: string | null;

  /**
   * The type of object. This value is always `"qbd_journal_entry"`.
   */
  objectType: 'qbd_journal_entry';

  /**
   * The case-sensitive user-defined reference number of the voided journal entry.
   */
  refNumber: string | null;

  /**
   * The date and time when this journal entry was last updated, in ISO 8601 format
   * (YYYY-MM-DDThh:mm:ss+hh:mm), which QuickBooks Desktop interprets in the local
   * timezone of the end-user's computer.
   */
  updatedAt: string | null;

  /**
   * Indicates whether the journal entry was voided.
   */
  voided: boolean;
}

export interface JournalEntryCreateParams {
  /**
   * Body param: The date of this journal entry, in ISO 8601 format (YYYY-MM-DD).
   */
  transactionDate: string;

  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Body param: Indicates whether the amounts in this journal entry were entered in
   * the company's home currency rather than a foreign currency. When `true`, amounts
   * are in the home currency regardless of the `currency` field.
   */
  areAmountsEnteredInHomeCurrency?: boolean;

  /**
   * Body param: The journal entry's credit lines.
   */
  creditLines?: Array<JournalEntryCreateParams.CreditLine>;

  /**
   * Body param: The journal entry's currency. For built-in currencies, the name and
   * code are standard ISO 4217 international values. For user-defined currencies,
   * all values are editable.
   */
  currencyId?: string;

  /**
   * Body param: The journal entry's debit lines.
   */
  debitLines?: Array<JournalEntryCreateParams.DebitLine>;

  /**
   * Body param: The market exchange rate between this journal entry's currency and
   * the home currency in QuickBooks at the time of this transaction. Represented as
   * a decimal value (e.g., 1.2345 for 1 EUR = 1.2345 USD if USD is the home
   * currency).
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
   * Body param: Indicates whether this journal entry is an adjustment entry. When
   * `true`, QuickBooks retains the original entry information to maintain an audit
   * trail of the adjustments.
   */
  isAdjustment?: boolean;

  /**
   * Body param: Indicates whether this journal entry is an adjustment made in the
   * company's home currency for a transaction that was originally recorded in a
   * foreign currency.
   */
  isHomeCurrencyAdjustment?: boolean;

  /**
   * Body param: Use this array to choose where debit and credit lines appear on the
   * journal entry. `lineOrder` lists one value for each row, from top to bottom.
   * `debit` means the next row in `debitLines`. `credit` means the next row in
   * `creditLines`.
   *
   * For example, suppose `creditLines` and `debitLines` each contain two rows. To
   * put a credit directly above each debit, set `lineOrder` to
   * `["credit", "debit", "credit", "debit"]`. The four rows are `creditLines[0]`,
   * `debitLines[0]`, `creditLines[1]`, and `debitLines[1]`.
   *
   * **IMPORTANT**: Include one `debit` per row in `debitLines` and one `credit` per
   * row in `creditLines`. Conductor rejects other values or incorrect counts with
   * HTTP `400` (`INVALID_PARAMETERS`) before contacting QuickBooks Desktop.
   *
   * **NOTE**: If you omit `lineOrder`, QuickBooks Desktop places all rows from
   * `debitLines` before those from `creditLines`. Check `lineOrder` in the response
   * to verify the stored order.
   */
  lineOrder?: Array<'debit' | 'credit'>;

  /**
   * Body param: The case-sensitive user-defined reference number for this journal
   * entry, which can be used to identify the transaction in QuickBooks. This value
   * is not required to be unique and can be arbitrarily changed by the QuickBooks
   * user. When left blank in this create request, this field will be left blank in
   * QuickBooks (i.e., it does _not_ auto-increment).
   *
   * Maximum length: 11 characters.
   */
  refNumber?: string;
}

export namespace JournalEntryCreateParams {
  export interface CreditLine {
    /**
     * The account to which this journal credit line is being credited. This will
     * increase the balance of this account.
     */
    accountId: string;

    /**
     * The monetary amount of this journal credit line, represented as a decimal
     * string.
     *
     * Decimal string format: exactly 2 decimal places when cents are included and up
     * to 13 digits before the decimal point (for example, "123.45").
     */
    amount?: string;

    /**
     * The billing status of this journal credit line.
     */
    billingStatus?: 'billable' | 'has_been_billed' | 'not_billable';

    /**
     * The journal credit line's class. Classes can be used to categorize objects into
     * meaningful segments, such as department, location, or type of work. In
     * QuickBooks, class tracking is off by default. If a class is specified for the
     * entire parent transaction, it is automatically applied to all journal credit
     * lines unless overridden here, at the transaction line level.
     */
    classId?: string;

    /**
     * The customer, vendor, employee, or other entity associated with this journal
     * credit line.
     *
     * **IMPORTANT**: If the journal credit line's `account` is an Accounts Receivable
     * (A/R) account, this field must refer to a customer. If the journal credit line's
     * `account` is an Accounts Payable (A/P) account, this field must refer to a
     * vendor. If these requirements are not met, QuickBooks Desktop will not record
     * the transaction.
     */
    entityId?: string;

    /**
     * A memo or note for this journal credit line.
     *
     * Maximum length: 4095 characters.
     */
    memo?: string;

    /**
     * The sales-tax item used to calculate the actual tax amount for this journal
     * credit line's transactions by applying a specific tax rate collected for a
     * single tax agency. Unlike `salesTaxCode`, which only indicates general
     * taxability, this field drives the actual tax calculation and reporting.
     */
    salesTaxItemId?: string;
  }

  export interface DebitLine {
    /**
     * The account to which this journal debit line is being debited. This will
     * decrease the balance of this account.
     */
    accountId: string;

    /**
     * The monetary amount of this journal debit line, represented as a decimal string.
     *
     * Decimal string format: exactly 2 decimal places when cents are included and up
     * to 13 digits before the decimal point (for example, "123.45").
     */
    amount?: string;

    /**
     * The billing status of this journal debit line.
     */
    billingStatus?: 'billable' | 'has_been_billed' | 'not_billable';

    /**
     * The journal debit line's class. Classes can be used to categorize objects into
     * meaningful segments, such as department, location, or type of work. In
     * QuickBooks, class tracking is off by default. If a class is specified for the
     * entire parent transaction, it is automatically applied to all journal debit
     * lines unless overridden here, at the transaction line level.
     */
    classId?: string;

    /**
     * The customer, vendor, employee, or other entity associated with this journal
     * debit line.
     *
     * **IMPORTANT**: If the journal debit line's `account` is an Accounts Receivable
     * (A/R) account, this field must refer to a customer. If the journal debit line's
     * `account` is an Accounts Payable (A/P) account, this field must refer to a
     * vendor. If these requirements are not met, QuickBooks Desktop will not record
     * the transaction.
     */
    entityId?: string;

    /**
     * A memo or note for this journal debit line.
     *
     * Maximum length: 4095 characters.
     */
    memo?: string;

    /**
     * The sales-tax item used to calculate the actual tax amount for this journal
     * debit line's transactions by applying a specific tax rate collected for a single
     * tax agency. Unlike `salesTaxCode`, which only indicates general taxability, this
     * field drives the actual tax calculation and reporting.
     */
    salesTaxItemId?: string;
  }
}

export interface JournalEntryRetrieveParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: The owners whose custom fields to return on journal entries.
   * Defaults to `["0"]`, the public custom fields people create and see in
   * QuickBooks. For an application's private custom fields, list its owner ID, a
   * GUID in braces. Only listed owners are returned, so keep `"0"` for the public
   * ones. QuickBooks rejects the whole request if a listed private owner has no
   * custom fields for journal entries.
   */
  customFieldOwnerIds?: Array<string>;
}

export interface JournalEntryUpdateParams {
  /**
   * Body param: The current QuickBooks-assigned revision number of the journal entry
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
   * Body param: Indicates whether the amounts in this journal entry were entered in
   * the company's home currency rather than a foreign currency. When `true`, amounts
   * are in the home currency regardless of the `currency` field.
   */
  areAmountsEnteredInHomeCurrency?: boolean;

  /**
   * Body param: The journal entry's currency. For built-in currencies, the name and
   * code are standard ISO 4217 international values. For user-defined currencies,
   * all values are editable.
   */
  currencyId?: string;

  /**
   * Body param: The market exchange rate between this journal entry's currency and
   * the home currency in QuickBooks at the time of this transaction. Represented as
   * a decimal value (e.g., 1.2345 for 1 EUR = 1.2345 USD if USD is the home
   * currency).
   */
  exchangeRate?: number;

  /**
   * Body param: Indicates whether this journal entry is an adjustment entry. When
   * `true`, QuickBooks retains the original entry information to maintain an audit
   * trail of the adjustments.
   */
  isAdjustment?: boolean;

  /**
   * Body param: The journal entry's credit and debit lines.
   *
   * **IMPORTANT**: When updating journal entries, you must include ALL existing
   * journal lines (both credit and debit) in your update request, even if you only
   * want to modify a single line. QuickBooks will automatically delete any existing
   * lines that are not included in the update request, which is why all lines must
   * be provided in a single array when updating.
   */
  lines?: Array<JournalEntryUpdateParams.Line>;

  /**
   * Body param: The case-sensitive user-defined reference number for this journal
   * entry, which can be used to identify the transaction in QuickBooks. This value
   * is not required to be unique and can be arbitrarily changed by the QuickBooks
   * user.
   *
   * Maximum length: 11 characters.
   */
  refNumber?: string;

  /**
   * Body param: The date of this journal entry, in ISO 8601 format (YYYY-MM-DD).
   */
  transactionDate?: string;
}

export namespace JournalEntryUpdateParams {
  export interface Line {
    /**
     * The QuickBooks-assigned unique identifier of an existing journal line you wish
     * to retain or update.
     *
     * **IMPORTANT**: Set this field to `-1` for new journal lines you wish to add.
     */
    id: string;

    /**
     * The account to which this journal line is being credited or debited.
     */
    accountId?: string;

    /**
     * The monetary amount of this journal line, represented as a decimal string.
     *
     * Decimal string format: exactly 2 decimal places when cents are included and up
     * to 13 digits before the decimal point (for example, "123.45").
     */
    amount?: string;

    /**
     * The billing status of this journal line.
     */
    billingStatus?: 'billable' | 'has_been_billed' | 'not_billable';

    /**
     * The journal line's class. Classes can be used to categorize objects into
     * meaningful segments, such as department, location, or type of work. In
     * QuickBooks, class tracking is off by default. If a class is specified for the
     * entire parent transaction, it is automatically applied to all journal lines
     * unless overridden here, at the transaction line level.
     */
    classId?: string;

    /**
     * The customer, vendor, employee, or other entity associated with this journal
     * line.
     *
     * **IMPORTANT**: If the journal line's `account` is an Accounts Receivable (A/R)
     * account, this field must refer to a customer. If the journal line's `account` is
     * an Accounts Payable (A/P) account, this field must refer to a vendor. If these
     * requirements are not met, QuickBooks Desktop will not record the transaction.
     */
    entityId?: string;

    /**
     * The type of journal line (debit or credit).
     */
    journalLineType?: 'debit' | 'credit';

    /**
     * A memo or note for this journal line.
     *
     * Maximum length: 4095 characters.
     */
    memo?: string;

    /**
     * The sales-tax item used to calculate the actual tax amount for this journal
     * line's transactions by applying a specific tax rate collected for a single tax
     * agency. Unlike `salesTaxCode`, which only indicates general taxability, this
     * field drives the actual tax calculation and reporting.
     */
    salesTaxItemId?: string;
  }
}

export interface JournalEntryListParams extends CursorPageParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: Filter for journal entries associated with these accounts.
   */
  accountIds?: Array<string>;

  /**
   * Query param: Filter for journal entries in these currencies.
   */
  currencyIds?: Array<string>;

  /**
   * Query param: The owners whose custom fields to return on journal entries.
   * Defaults to `["0"]`, the public custom fields people create and see in
   * QuickBooks. For an application's private custom fields, list its owner ID, a
   * GUID in braces. Only listed owners are returned, so keep `"0"` for the public
   * ones. QuickBooks rejects the whole request if a listed private owner has no
   * custom fields for journal entries.
   */
  customFieldOwnerIds?: Array<string>;

  /**
   * Query param: Filter for journal entries associated with these entities
   * (customers, vendors, employees, etc.).
   */
  entityIds?: Array<string>;

  /**
   * Query param: Filter for specific journal entries by their QuickBooks-assigned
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
   * Query param: Filter for journal entries whose `refNumber` contains this
   * substring.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberStartsWith`
   * or `refNumberEndsWith`.
   */
  refNumberContains?: string;

  /**
   * Query param: Filter for journal entries whose `refNumber` ends with this
   * substring.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberContains` or
   * `refNumberStartsWith`.
   */
  refNumberEndsWith?: string;

  /**
   * Query param: Filter for journal entries whose `refNumber` is greater than or
   * equal to this value. If omitted, the range will begin with the first number of
   * the list. Uses a numerical comparison for values that contain only digits;
   * otherwise, uses a lexicographical comparison.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberContains`,
   * `refNumberStartsWith`, or `refNumberEndsWith`.
   */
  refNumberFrom?: string;

  /**
   * Query param: Filter for specific journal entries by their ref-number(s),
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
   * Query param: Filter for journal entries whose `refNumber` starts with this
   * substring.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberContains` or
   * `refNumberEndsWith`.
   */
  refNumberStartsWith?: string;

  /**
   * Query param: Filter for journal entries whose `refNumber` is less than or equal
   * to this value. If omitted, the range will end with the last number of the list.
   * Uses a numerical comparison for values that contain only digits; otherwise, uses
   * a lexicographical comparison.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberContains`,
   * `refNumberStartsWith`, or `refNumberEndsWith`.
   */
  refNumberTo?: string;

  /**
   * Query param: Filter for journal entries whose `date` field is on or after this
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
   * Query param: Filter for journal entries whose `date` field is on or before this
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
   * Query param: Filter for journal entries updated on or after this date/time.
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
   * Query param: Filter for journal entries updated on or before this date/time.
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

export interface JournalEntryDeleteParams {
  /**
   * The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;
}

export interface JournalEntryCountParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: Filter for journal entries associated with these accounts.
   */
  accountIds?: Array<string>;

  /**
   * Query param: Filter for journal entries in these currencies.
   */
  currencyIds?: Array<string>;

  /**
   * Query param: Filter for journal entries associated with these entities
   * (customers, vendors, employees, etc.).
   */
  entityIds?: Array<string>;

  /**
   * Query param: Filter for journal entries whose `refNumber` contains this
   * substring.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberStartsWith`
   * or `refNumberEndsWith`.
   */
  refNumberContains?: string;

  /**
   * Query param: Filter for journal entries whose `refNumber` ends with this
   * substring.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberContains` or
   * `refNumberStartsWith`.
   */
  refNumberEndsWith?: string;

  /**
   * Query param: Filter for journal entries whose `refNumber` is greater than or
   * equal to this value. If omitted, the range will begin with the first number of
   * the list. Uses a numerical comparison for values that contain only digits;
   * otherwise, uses a lexicographical comparison.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberContains`,
   * `refNumberStartsWith`, or `refNumberEndsWith`.
   */
  refNumberFrom?: string;

  /**
   * Query param: Filter for journal entries whose `refNumber` starts with this
   * substring.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberContains` or
   * `refNumberEndsWith`.
   */
  refNumberStartsWith?: string;

  /**
   * Query param: Filter for journal entries whose `refNumber` is less than or equal
   * to this value. If omitted, the range will end with the last number of the list.
   * Uses a numerical comparison for values that contain only digits; otherwise, uses
   * a lexicographical comparison.
   *
   * **NOTE**: If you use this parameter, you cannot also use `refNumberContains`,
   * `refNumberStartsWith`, or `refNumberEndsWith`.
   */
  refNumberTo?: string;

  /**
   * Query param: Filter for journal entries whose `date` field is on or after this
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
   * Query param: Filter for journal entries whose `date` field is on or before this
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
   * Query param: Filter for journal entries updated on or after this date/time.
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
   * Query param: Filter for journal entries updated on or before this date/time.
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

export interface JournalEntrySetCustomFieldsParams {
  /**
   * Body param: The custom field values to set or clear on the journal entry itself,
   * not on its lines. Custom fields you leave out keep their values.
   */
  customFields: Array<JournalEntrySetCustomFieldsParams.CustomField>;

  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;
}

export namespace JournalEntrySetCustomFieldsParams {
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

export interface JournalEntryVoidParams {
  /**
   * The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;
}

export declare namespace JournalEntries {
  export {
    type JournalEntry as JournalEntry,
    type JournalEntryDeleteResponse as JournalEntryDeleteResponse,
    type JournalEntryVoidResponse as JournalEntryVoidResponse,
    type JournalEntriesCursorPage as JournalEntriesCursorPage,
    type JournalEntryCreateParams as JournalEntryCreateParams,
    type JournalEntryRetrieveParams as JournalEntryRetrieveParams,
    type JournalEntryUpdateParams as JournalEntryUpdateParams,
    type JournalEntryListParams as JournalEntryListParams,
    type JournalEntryDeleteParams as JournalEntryDeleteParams,
    type JournalEntryCountParams as JournalEntryCountParams,
    type JournalEntrySetCustomFieldsParams as JournalEntrySetCustomFieldsParams,
    type JournalEntryVoidParams as JournalEntryVoidParams,
  };
}
