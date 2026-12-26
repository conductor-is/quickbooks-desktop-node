// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Employees extends APIResource {
  /**
   * Creates an employee record that captures personal details, contact information,
   * employment dates, and payroll settings in a single request so the employee is
   * ready for scheduling, time tracking, and payroll processing.
   *
   * @example
   * ```ts
   * const employee = await conductor.qbd.employees.create({
   *   conductorEndUserId: 'end_usr_1234567abcdefg',
   * });
   * ```
   */
  create(params: EmployeeCreateParams, options?: RequestOptions): APIPromise<Employee> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post('/quickbooks-desktop/employees', {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Retrieves an employee by ID.
   *
   * **IMPORTANT:** If you need to fetch multiple specific employees by ID, use the
   * list endpoint instead with the `ids` parameter. It accepts an array of IDs so
   * you can batch the request into a single call, which is significantly faster.
   *
   * @example
   * ```ts
   * const employee = await conductor.qbd.employees.retrieve(
   *   '80000001-1234567890',
   *   { conductorEndUserId: 'end_usr_1234567abcdefg' },
   * );
   * ```
   */
  retrieve(id: string, params: EmployeeRetrieveParams, options?: RequestOptions): APIPromise<Employee> {
    const { conductorEndUserId, ...query } = params;
    return this._client.get(path`/quickbooks-desktop/employees/${id}`, {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Updates an employee record, allowing you to revise contact details, employment
   * status dates, supervisory assignments, payroll configuration, and additional
   * notes to keep workforce data current.
   *
   * @example
   * ```ts
   * const employee = await conductor.qbd.employees.update(
   *   '80000001-1234567890',
   *   {
   *     revisionNumber: '1721172183',
   *     conductorEndUserId: 'end_usr_1234567abcdefg',
   *   },
   * );
   * ```
   */
  update(id: string, params: EmployeeUpdateParams, options?: RequestOptions): APIPromise<Employee> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post(path`/quickbooks-desktop/employees/${id}`, {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Returns a list of employees.
   *
   * **NOTE:** QuickBooks Desktop does not support pagination for employees; hence,
   * there is no `cursor` parameter. Users typically have few employees.
   *
   * @example
   * ```ts
   * const employees = await conductor.qbd.employees.list({
   *   conductorEndUserId: 'end_usr_1234567abcdefg',
   * });
   * ```
   */
  list(params: EmployeeListParams, options?: RequestOptions): APIPromise<EmployeeListResponse> {
    const { conductorEndUserId, ...query } = params;
    return this._client.get('/quickbooks-desktop/employees', {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Returns the total number of employees that match your filters, without fetching
   * the records themselves. It accepts only the list operation's filter parameters.
   * Only paginated lists return `remainingCount`, the number of records left after
   * the current page.
   *
   * @example
   * ```ts
   * const count = await conductor.qbd.employees.count({
   *   conductorEndUserId: 'end_usr_1234567abcdefg',
   * });
   * ```
   */
  count(params: EmployeeCountParams, options?: RequestOptions): APIPromise<Shared.Count> {
    const { conductorEndUserId, ...query } = params;
    return this._client.get('/quickbooks-desktop/employees/count', {
      query,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }

  /**
   * Sets or clears custom field values on an employee. Each value you send replaces
   * the existing value of its custom field. To clear a custom field's existing
   * value, send an empty string. Custom fields you omit from your request keep their
   * existing values.
   *
   * If the request fails, QuickBooks may still have saved some of the values you
   * sent, because it saves each value separately. The error names the custom fields
   * QuickBooks did not save. You can safely send the same request again.
   *
   * **NOTE**: This request has no `revisionNumber` parameter, but it still updates
   * the employee's `revisionNumber`. Use the `revisionNumber` returned in the
   * response for your next update.
   *
   * @example
   * ```ts
   * const employee =
   *   await conductor.qbd.employees.setCustomFields(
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
    params: EmployeeSetCustomFieldsParams,
    options?: RequestOptions,
  ): APIPromise<Employee> {
    const { conductorEndUserId, ...body } = params;
    return this._client.post(path`/quickbooks-desktop/employees/${id}/set-custom-fields`, {
      body,
      ...options,
      headers: buildHeaders([{ 'Conductor-End-User-Id': conductorEndUserId }, options?.headers]),
    });
  }
}

export interface Employee {
  /**
   * The unique identifier assigned by QuickBooks to this employee. This ID is unique
   * across all employees but not across different QuickBooks object types.
   */
  id: string;

  /**
   * The employee's account number, which appears in the QuickBooks chart of
   * accounts, reports, and graphs.
   *
   * Note that if the "Use Account Numbers" preference is turned off in QuickBooks,
   * the account number may not be visible in the user interface, but it can still be
   * set and retrieved through the API.
   */
  accountNumber: string | null;

  /**
   * Additional notes about this employee.
   */
  additionalNotes: Array<Employee.AdditionalNote>;

  /**
   * The employee's address.
   *
   * If the company uses QuickBooks Payroll for this employee, this address must
   * specify a complete address, including city, state, ZIP (or postal) code, and at
   * least one line of the street address.
   */
  address: Employee.Address | null;

  /**
   * The adjusted service date for this employee, in ISO 8601 format (YYYY-MM-DD).
   * This date accounts for previous employment periods or leaves that affect
   * seniority.
   */
  adjustedServiceDate: string | null;

  /**
   * The employee's alternate telephone number.
   */
  alternatePhone: string | null;

  /**
   * The employee's billing rate, used to override service item rates in time
   * tracking activities.
   */
  billingRate: Employee.BillingRate | null;

  /**
   * This employee's date of birth, in ISO 8601 format (YYYY-MM-DD).
   */
  birthDate: string | null;

  /**
   * The date and time when this employee was created, in ISO 8601 format
   * (YYYY-MM-DDThh:mm:ss±hh:mm), which QuickBooks Desktop interprets in the local
   * timezone of the end-user's computer.
   */
  createdAt: string;

  /**
   * Additional custom contact fields for this employee, such as phone numbers or
   * email addresses.
   */
  customContactFields: Array<Employee.CustomContactField>;

  /**
   * The custom fields that have a value on this employee, for the owners named in
   * the request's `customFieldOwnerIds` (by default, the public custom fields).
   *
   * **NOTE**: To set or clear custom field values, use the set-custom-fields
   * endpoint. An update cannot change them, and its response returns this as an
   * empty array even when values exist; retrieve the record to see them.
   */
  customFields: Array<Employee.CustomField>;

  /**
   * The employee's department. Found in the "employment job details" section of the
   * employee's record in QuickBooks.
   */
  department: string | null;

  /**
   * A description of this employee. Found in the "employment job details" section of
   * the employee's record in QuickBooks.
   */
  description: string | null;

  /**
   * A description of this employee's disability.
   */
  disabilityDescription: string | null;

  /**
   * Indicates whether this employee is disabled.
   */
  disabilityStatus: 'disabled' | 'non_disabled' | null;

  /**
   * The employee's email address.
   */
  email: string | null;

  /**
   * The employee's emergency contacts.
   */
  emergencyContact: Employee.EmergencyContact | null;

  /**
   * The employee's payroll information.
   *
   * **IMPORTANT**: QuickBooks Desktop only returns this field if the connected app
   * has personal data access enabled. If this field is `null` or missing, confirm
   * this setting is enabled in QuickBooks Desktop: sign in as Admin in Single-User
   * Mode and go to
   * `Edit > Preferences > Integrated Applications > Company Preferences`, select the
   * app, click `Properties`, then check "Allow this application to access personal
   * data such as Social Security Number and customer Credit Card information".
   */
  employeePayroll: Employee.EmployeePayroll | null;

  /**
   * The employee type. This affects payroll taxes - a statutory employee is defined
   * as an employee by statute. Note that owners/partners are typically on the "Other
   * Names" list in QuickBooks, but if listed as an employee their type will be
   * `owner`.
   */
  employeeType: 'officer' | 'owner' | 'regular' | 'statutory' | null;

  /**
   * Indicates whether this employee is a part-time or full-time employee.
   */
  employmentStatus: 'full_time' | 'part_time' | null;

  /**
   * This employee's ethnicity.
   */
  ethnicity:
    | 'american_indian'
    | 'asian'
    | 'black'
    | 'hawaiian'
    | 'hispanic'
    | 'white'
    | 'two_or_more_races'
    | null;

  /**
   * A globally unique identifier (GUID) you, the developer, can provide for tracking
   * this object in your external system. This field is immutable and can only be set
   * during object creation.
   */
  externalId: string | null;

  /**
   * The employee's fax number.
   */
  fax: string | null;

  /**
   * The employee's first name.
   */
  firstName: string | null;

  /**
   * This employee's gender.
   */
  gender: 'male' | 'female' | null;

  /**
   * The date this employee was hired, in ISO 8601 format (YYYY-MM-DD).
   */
  hiredDate: string | null;

  /**
   * Indicates whether this employee's I-9 is on file.
   */
  i9OnFileStatus: 'on_file' | 'not_on_file' | null;

  /**
   * Indicates whether this employee is active. Inactive objects are typically hidden
   * from views and reports in QuickBooks. Defaults to `true`.
   */
  isActive: boolean;

  /**
   * The employee's job title.
   */
  jobTitle: string | null;

  /**
   * Indicates whether this employee is a key employee.
   */
  keyEmployeeStatus: 'key_employee' | 'non_key_employee' | null;

  /**
   * The employee's last name.
   */
  lastName: string | null;

  /**
   * The employee's middle name.
   */
  middleName: string | null;

  /**
   * This employee's military status if they are a U.S. veteran.
   */
  militaryStatus: 'active' | 'reserve' | null;

  /**
   * The employee's mobile phone number.
   */
  mobile: string | null;

  /**
   * The case-insensitive unique name of this employee, unique across all employees.
   * A concatenation of the employee's `firstName`, `middleName`, and `lastName`
   * fields.
   *
   * **NOTE**: Employees do not have a `fullName` field because they are not
   * hierarchical objects, which is why `name` is unique for them but not for objects
   * that have parents.
   */
  name: string;

  /**
   * A note or comment about this employee.
   */
  note: string | null;

  /**
   * The type of object. This value is always `"qbd_employee"`.
   */
  objectType: 'qbd_employee';

  /**
   * The original hire date for this employee, in ISO 8601 format (YYYY-MM-DD).
   */
  originalHireDate: string | null;

  /**
   * Indicates whether this employee is exempt from overtime pay. This classification
   * is based on U.S. labor laws (FLSA).
   */
  overtimeExemptStatus: 'exempt' | 'non_exempt' | null;

  /**
   * The employee's pager number.
   */
  pager: string | null;

  /**
   * The employee's pager PIN.
   */
  pagerPin: string | null;

  /**
   * The employee's primary telephone number.
   */
  phone: string | null;

  /**
   * The name to use when printing this employee from QuickBooks. By default, this is
   * the same as the `name` field.
   */
  printAs: string | null;

  /**
   * The current QuickBooks-assigned revision number of this employee object, which
   * changes each time the object is modified. When updating this object, you must
   * provide the most recent `revisionNumber` to ensure you're working with the
   * latest data; otherwise, the update will return an error.
   */
  revisionNumber: string;

  /**
   * The employee's formal salutation title that precedes their name, such as "Mr.",
   * "Ms.", or "Dr.".
   */
  salutation: string | null;

  /**
   * The employee's Social Security Number. The value can be with or without dashes.
   *
   * **NOTE**: This field cannot be changed after the employee is created.
   */
  ssn: string | null;

  /**
   * The employee's supervisor. Found in the "employment job details" section of the
   * employee's record in QuickBooks.
   */
  supervisor: Employee.Supervisor | null;

  /**
   * The target bonus for this employee, represented as a decimal string. Found in
   * the "employment job details" section of the employee's record in QuickBooks.
   */
  targetBonus: string | null;

  /**
   * The date this employee's employment ended with the company, in ISO 8601 format
   * (YYYY-MM-DD). This is also known as the released date or separation date.
   */
  terminationDate: string | null;

  /**
   * The date and time when this employee was last updated, in ISO 8601 format
   * (YYYY-MM-DDThh:mm:ss±hh:mm), which QuickBooks Desktop interprets in the local
   * timezone of the end-user's computer.
   */
  updatedAt: string;

  /**
   * Indicates whether this employee is a U.S. citizen.
   */
  usCitizenshipStatus: 'citizen' | 'non_citizen' | null;

  /**
   * Indicates whether this employee is a U.S. veteran.
   */
  usVeteranStatus: 'veteran' | 'non_veteran' | null;

  /**
   * The date this employee's work authorization expires, in ISO 8601 format
   * (YYYY-MM-DD).
   */
  workAuthorizationExpirationDate: string | null;
}

export namespace Employee {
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
   * The employee's address.
   *
   * If the company uses QuickBooks Payroll for this employee, this address must
   * specify a complete address, including city, state, ZIP (or postal) code, and at
   * least one line of the street address.
   */
  export interface Address {
    /**
     * The city, district, suburb, town, or village name of the employee address.
     */
    city: string | null;

    /**
     * The country name of the employee address.
     */
    country: string | null;

    /**
     * The first line of the employee address (e.g., street, PO Box, or company name).
     */
    line1: string | null;

    /**
     * The second line of the employee address, if needed (e.g., apartment, suite,
     * unit, or building).
     */
    line2: string | null;

    /**
     * The third line of the employee address, if needed.
     */
    line3: string | null;

    /**
     * The fourth line of the employee address, if needed.
     */
    line4: string | null;

    /**
     * The postal code or ZIP code of the employee address.
     */
    postalCode: string | null;

    /**
     * The U.S. state or Canadian province of the employee address. QuickBooks requires
     * this field to be a two-letter abbreviation (e.g., "CA" for California or "ON"
     * for Ontario). See enum for all possible values. QuickBooks may reject values
     * that the connected company file's edition does not support (e.g., a Canadian
     * province on a U.S. company file).
     *
     * **NOTE:** This `state` field stays enum-constrained when creating or updating an
     * employee, but we've seen QuickBooks return values outside its own enum in
     * responses, so Conductor surfaces the raw QuickBooks string unchanged instead of
     * enforcing the enum.
     */
    state: string | null;
  }

  /**
   * The employee's billing rate, used to override service item rates in time
   * tracking activities.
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

  /**
   * The employee's emergency contacts.
   */
  export interface EmergencyContact {
    /**
     * The employee's primary emergency contact.
     */
    primaryContact: EmergencyContact.PrimaryContact | null;

    /**
     * The employee's secondary emergency contact.
     */
    secondaryContact: EmergencyContact.SecondaryContact | null;
  }

  export namespace EmergencyContact {
    /**
     * The employee's primary emergency contact.
     */
    export interface PrimaryContact {
      /**
       * The name of the contact field (e.g., "old address", "secondary phone").
       */
      name: string;

      /**
       * The relationship of the employee to the employee.
       */
      relation:
        | 'brother'
        | 'daughter'
        | 'father'
        | 'friend'
        | 'mother'
        | 'other'
        | 'partner'
        | 'sister'
        | 'son'
        | 'spouse'
        | null;

      /**
       * The value of the contact field.
       */
      value: string | null;
    }

    /**
     * The employee's secondary emergency contact.
     */
    export interface SecondaryContact {
      /**
       * The name of the contact field (e.g., "old address", "secondary phone").
       */
      name: string;

      /**
       * The relationship of the employee to the employee.
       */
      relation:
        | 'brother'
        | 'daughter'
        | 'father'
        | 'friend'
        | 'mother'
        | 'other'
        | 'partner'
        | 'sister'
        | 'son'
        | 'spouse'
        | null;

      /**
       * The value of the contact field.
       */
      value: string | null;
    }
  }

  /**
   * The employee's payroll information.
   *
   * **IMPORTANT**: QuickBooks Desktop only returns this field if the connected app
   * has personal data access enabled. If this field is `null` or missing, confirm
   * this setting is enabled in QuickBooks Desktop: sign in as Admin in Single-User
   * Mode and go to
   * `Edit > Preferences > Integrated Applications > Company Preferences`, select the
   * app, click `Properties`, then check "Allow this application to access personal
   * data such as Social Security Number and customer Credit Card information".
   */
  export interface EmployeePayroll {
    /**
     * The employee's class. Classes can be used to categorize objects into meaningful
     * segments, such as department, location, or type of work. In QuickBooks, class
     * tracking is off by default.
     */
    class: EmployeePayroll.Class | null;

    /**
     * The employee's earnings.
     */
    earnings: Array<EmployeePayroll.Earning>;

    /**
     * How frequently this employee is paid (e.g., weekly, biweekly, monthly). This
     * determines the schedule for generating paychecks.
     */
    payPeriod: 'biweekly' | 'daily' | 'monthly' | 'quarterly' | 'semimonthly' | 'weekly' | 'yearly' | null;

    /**
     * The employee's sick hours, including how sick time is accrued and the total
     * hours accrued.
     */
    sickHours: EmployeePayroll.SickHours | null;

    /**
     * Indicates whether this employee is using time-tracking data to create paychecks.
     */
    useTimeDataToCreatePaychecks: 'does_not_use_time_data' | 'not_set' | 'uses_time_data' | null;

    /**
     * The employee's vacation hours, including how vacation time is accrued and the
     * total hours accrued.
     */
    vacationHours: EmployeePayroll.VacationHours | null;
  }

  export namespace EmployeePayroll {
    /**
     * The employee's class. Classes can be used to categorize objects into meaningful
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

    export interface Earning {
      /**
       * The payroll wage item that defines how this employee is paid (e.g., Regular Pay,
       * Overtime Pay). This determines the payment scheme used for payroll calculations.
       */
      payrollWageItem: Earning.PayrollWageItem;

      /**
       * The hourly rate for this employee, represented as a decimal string.
       */
      rate: string | null;

      /**
       * The hourly rate for this employee expressed as a percentage.
       */
      ratePercent: string | null;
    }

    export namespace Earning {
      /**
       * The payroll wage item that defines how this employee is paid (e.g., Regular Pay,
       * Overtime Pay). This determines the payment scheme used for payroll calculations.
       */
      export interface PayrollWageItem {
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
     * The employee's sick hours, including how sick time is accrued and the total
     * hours accrued.
     */
    export interface SickHours {
      /**
       * How frequently the employee's sick hours are accrued.
       */
      accrualPeriod: 'accrues_annually' | 'accrues_hourly' | 'accrues_per_paycheck' | null;

      /**
       * The date the employee's sick hours began to accrue, in ISO 8601 format
       * (YYYY-MM-DD).
       */
      accrualStartDate: string | null;

      /**
       * The number of sick hours the employee will accrue per accrual period, in ISO
       * 8601 format for time intervals (PTnHnMnS). For example, 1 hour and 30 minutes is
       * represented as PT1H30M.
       */
      hoursAccruedPerPeriod: string | null;

      /**
       * The total number of sick hours currently available for the employee to use, in
       * ISO 8601 format for time intervals (PTnHnMnS). For example, 1 hour and 30
       * minutes is represented as PT1H30M. Defaults to 0.
       */
      hoursAvailable: string | null;

      /**
       * The number of sick hours the employee has used, in ISO 8601 format for time
       * intervals (PTnHnMnS). For example, 1 hour and 30 minutes is represented as
       * PT1H30M.
       */
      hoursUsed: string | null;

      /**
       * The maximum number of sick hours the employee can accrue, in ISO 8601 format for
       * time intervals (PTnHnMnS). For example, 1 hour and 30 minutes is represented as
       * PT1H30M.
       */
      maximumHours: string | null;

      /**
       * Indicates whether the employee's sick hours reset to zero at the beginning of
       * the new year.
       */
      resetsHoursEachYear: boolean | null;
    }

    /**
     * The employee's vacation hours, including how vacation time is accrued and the
     * total hours accrued.
     */
    export interface VacationHours {
      /**
       * How frequently the employee's vacation hours are accrued.
       */
      accrualPeriod: 'accrues_annually' | 'accrues_hourly' | 'accrues_per_paycheck' | null;

      /**
       * The date the employee's vacation hours began to accrue, in ISO 8601 format
       * (YYYY-MM-DD).
       */
      accrualStartDate: string | null;

      /**
       * The number of vacation hours the employee will accrue per accrual period, in ISO
       * 8601 format for time intervals (PTnHnMnS). For example, 1 hour and 30 minutes is
       * represented as PT1H30M.
       */
      hoursAccruedPerPeriod: string | null;

      /**
       * The total number of vacation hours currently available for the employee to use,
       * in ISO 8601 format for time intervals (PTnHnMnS). For example, 1 hour and 30
       * minutes is represented as PT1H30M. Defaults to 0.
       */
      hoursAvailable: string | null;

      /**
       * The number of vacation hours the employee has used, in ISO 8601 format for time
       * intervals (PTnHnMnS). For example, 1 hour and 30 minutes is represented as
       * PT1H30M.
       */
      hoursUsed: string | null;

      /**
       * The maximum number of vacation hours the employee can accrue, in ISO 8601 format
       * for time intervals (PTnHnMnS). For example, 1 hour and 30 minutes is represented
       * as PT1H30M.
       */
      maximumHours: string | null;

      /**
       * Indicates whether the employee's vacation hours reset to zero at the beginning
       * of the new year.
       */
      resetsHoursEachYear: boolean | null;
    }
  }

  /**
   * The employee's supervisor. Found in the "employment job details" section of the
   * employee's record in QuickBooks.
   */
  export interface Supervisor {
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

export interface EmployeeListResponse {
  /**
   * The array of employees.
   */
  data: Array<Employee>;

  /**
   * The type of object. This value is always `"list"`.
   */
  objectType: 'list';

  /**
   * The endpoint URL where this list can be accessed.
   */
  url: string;
}

export interface EmployeeCreateParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Body param: The employee's account number, which appears in the QuickBooks chart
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
   * Body param: Additional notes about this employee.
   */
  additionalNotes?: Array<EmployeeCreateParams.AdditionalNote>;

  /**
   * Body param: The employee's address.
   *
   * If the company uses QuickBooks Payroll for this employee, this address must
   * specify a complete address, including city, state, ZIP (or postal) code, and at
   * least one line of the street address.
   */
  address?: EmployeeCreateParams.Address;

  /**
   * Body param: The adjusted service date for this employee, in ISO 8601 format
   * (YYYY-MM-DD). This date accounts for previous employment periods or leaves that
   * affect seniority.
   */
  adjustedServiceDate?: string;

  /**
   * Body param: The employee's alternate telephone number.
   *
   * Maximum length: 21 characters.
   */
  alternatePhone?: string;

  /**
   * Body param: The employee's billing rate, used to override service item rates in
   * time tracking activities.
   */
  billingRateId?: string;

  /**
   * Body param: This employee's date of birth, in ISO 8601 format (YYYY-MM-DD).
   */
  birthDate?: string;

  /**
   * Body param: Additional custom contact fields for this employee, such as phone
   * numbers or email addresses.
   *
   * Maximum: 8 items.
   */
  customContactFields?: Array<EmployeeCreateParams.CustomContactField>;

  /**
   * Body param: The employee's department. Found in the "employment job details"
   * section of the employee's record in QuickBooks.
   *
   * Maximum length: 31 characters.
   */
  department?: string;

  /**
   * Body param: A description of this employee. Found in the "employment job
   * details" section of the employee's record in QuickBooks.
   *
   * Maximum length: 64 characters.
   */
  description?: string;

  /**
   * Body param: A description of this employee's disability.
   *
   * Maximum length: 25 characters.
   */
  disabilityDescription?: string;

  /**
   * Body param: Indicates whether this employee is disabled.
   */
  disabilityStatus?: 'disabled' | 'non_disabled';

  /**
   * Body param: The employee's email address.
   *
   * Maximum length: 1023 characters.
   */
  email?: string;

  /**
   * Body param: The employee's emergency contacts.
   */
  emergencyContact?: EmployeeCreateParams.EmergencyContact;

  /**
   * Body param: The employee's payroll information.
   */
  employeePayroll?: EmployeeCreateParams.EmployeePayroll;

  /**
   * Body param: The employee type. This affects payroll taxes - a statutory employee
   * is defined as an employee by statute. Note that owners/partners are typically on
   * the "Other Names" list in QuickBooks, but if listed as an employee their type
   * will be `owner`.
   */
  employeeType?: 'officer' | 'owner' | 'regular' | 'statutory';

  /**
   * Body param: Indicates whether this employee is a part-time or full-time
   * employee.
   */
  employmentStatus?: 'full_time' | 'part_time';

  /**
   * Body param: This employee's ethnicity.
   */
  ethnicity?: 'american_indian' | 'asian' | 'black' | 'hawaiian' | 'hispanic' | 'white' | 'two_or_more_races';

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
   * Body param: The employee's fax number.
   *
   * Maximum length: 21 characters.
   */
  fax?: string;

  /**
   * Body param: The employee's first name.
   *
   * Maximum length: 25 characters.
   */
  firstName?: string;

  /**
   * Body param: This employee's gender.
   */
  gender?: 'male' | 'female';

  /**
   * Body param: The date this employee was hired, in ISO 8601 format (YYYY-MM-DD).
   */
  hiredDate?: string;

  /**
   * Body param: Indicates whether this employee's I-9 is on file.
   */
  i9OnFileStatus?: 'on_file' | 'not_on_file';

  /**
   * Body param: Indicates whether this employee is active. Inactive objects are
   * typically hidden from views and reports in QuickBooks. Defaults to `true`.
   */
  isActive?: boolean;

  /**
   * Body param: The employee's job title.
   *
   * Maximum length: 41 characters.
   */
  jobTitle?: string;

  /**
   * Body param: Indicates whether this employee is a key employee.
   */
  keyEmployeeStatus?: 'key_employee' | 'non_key_employee';

  /**
   * Body param: The employee's last name.
   *
   * Maximum length: 25 characters.
   */
  lastName?: string;

  /**
   * Body param: The employee's middle name.
   *
   * Maximum length: 5 characters.
   */
  middleName?: string;

  /**
   * Body param: This employee's military status if they are a U.S. veteran.
   */
  militaryStatus?: 'active' | 'reserve';

  /**
   * Body param: The employee's mobile phone number.
   *
   * Maximum length: 21 characters.
   */
  mobile?: string;

  /**
   * Body param: A note or comment about this employee.
   *
   * Maximum length: 4095 characters.
   */
  note?: string;

  /**
   * Body param: The original hire date for this employee, in ISO 8601 format
   * (YYYY-MM-DD).
   */
  originalHireDate?: string;

  /**
   * Body param: Indicates whether this employee is exempt from overtime pay. This
   * classification is based on U.S. labor laws (FLSA).
   */
  overtimeExemptStatus?: 'exempt' | 'non_exempt';

  /**
   * Body param: The employee's pager number.
   *
   * Maximum length: 21 characters.
   */
  pager?: string;

  /**
   * Body param: The employee's pager PIN.
   *
   * Maximum length: 10 characters.
   */
  pagerPin?: string;

  /**
   * Body param: The employee's primary telephone number.
   *
   * Maximum length: 21 characters.
   */
  phone?: string;

  /**
   * Body param: The name to use when printing this employee from QuickBooks. By
   * default, this is the same as the `name` field.
   *
   * Maximum length: 41 characters.
   */
  printAs?: string;

  /**
   * Body param: The employee's formal salutation title that precedes their name,
   * such as "Mr.", "Ms.", or "Dr.".
   *
   * Maximum length: 15 characters.
   */
  salutation?: string;

  /**
   * Body param: The employee's Social Security Number. The value can be with or
   * without dashes.
   *
   * **NOTE**: This field cannot be changed after the employee is created.
   *
   * Maximum length: 15 characters.
   */
  ssn?: string;

  /**
   * Body param: The employee's supervisor. Found in the "employment job details"
   * section of the employee's record in QuickBooks.
   */
  supervisorId?: string;

  /**
   * Body param: The target bonus for this employee, represented as a decimal string.
   * Found in the "employment job details" section of the employee's record in
   * QuickBooks.
   *
   * Decimal string format: exactly 2 decimal places when cents are included and up
   * to 13 digits before the decimal point (for example, "123.45").
   */
  targetBonus?: string;

  /**
   * Body param: The date this employee's employment ended with the company, in ISO
   * 8601 format (YYYY-MM-DD). This is also known as the released date or separation
   * date.
   */
  terminationDate?: string;

  /**
   * Body param: Indicates whether this employee is a U.S. citizen.
   */
  usCitizenshipStatus?: 'citizen' | 'non_citizen';

  /**
   * Body param: Indicates whether this employee is a U.S. veteran.
   */
  usVeteranStatus?: 'veteran' | 'non_veteran';

  /**
   * Body param: The date this employee's work authorization expires, in ISO 8601
   * format (YYYY-MM-DD).
   */
  workAuthorizationExpirationDate?: string;
}

export namespace EmployeeCreateParams {
  export interface AdditionalNote {
    /**
     * The text of this note.
     *
     * Maximum length: 4095 characters.
     */
    note: string;
  }

  /**
   * The employee's address.
   *
   * If the company uses QuickBooks Payroll for this employee, this address must
   * specify a complete address, including city, state, ZIP (or postal) code, and at
   * least one line of the street address.
   */
  export interface Address {
    /**
     * The city, district, suburb, town, or village name of the employee address.
     *
     * Maximum length: 31 characters.
     */
    city?: string;

    /**
     * The country name of the employee address.
     */
    country?: string;

    /**
     * The first line of the employee address (e.g., street, PO Box, or company name).
     *
     * Maximum length: 41 characters.
     */
    line1?: string;

    /**
     * The second line of the employee address, if needed (e.g., apartment, suite,
     * unit, or building).
     *
     * Maximum length: 41 characters.
     */
    line2?: string;

    /**
     * The third line of the employee address, if needed.
     *
     * Maximum length: 41 characters.
     */
    line3?: string;

    /**
     * The fourth line of the employee address, if needed.
     *
     * Maximum length: 41 characters.
     */
    line4?: string;

    /**
     * The postal code or ZIP code of the employee address.
     *
     * Maximum length: 13 characters.
     */
    postalCode?: string;

    /**
     * The U.S. state or Canadian province of the employee address. QuickBooks requires
     * this field to be a two-letter abbreviation (e.g., "CA" for California or "ON"
     * for Ontario). See enum for all possible values. QuickBooks may reject values
     * that the connected company file's edition does not support (e.g., a Canadian
     * province on a U.S. company file).
     */
    state?:
      | 'none'
      | 'armed_forces_americas'
      | 'armed_forces_europe'
      | 'armed_forces_pacific'
      | 'AB'
      | 'AK'
      | 'AL'
      | 'AR'
      | 'AZ'
      | 'BC'
      | 'CA'
      | 'CO'
      | 'CT'
      | 'DC'
      | 'DE'
      | 'FL'
      | 'GA'
      | 'HI'
      | 'IA'
      | 'ID'
      | 'IL'
      | 'IN'
      | 'KS'
      | 'KY'
      | 'LA'
      | 'MA'
      | 'MB'
      | 'MD'
      | 'ME'
      | 'MI'
      | 'MN'
      | 'MO'
      | 'MS'
      | 'MT'
      | 'NB'
      | 'NC'
      | 'ND'
      | 'NE'
      | 'NH'
      | 'NJ'
      | 'NL'
      | 'NM'
      | 'NS'
      | 'NT'
      | 'NU'
      | 'NV'
      | 'NY'
      | 'OH'
      | 'OK'
      | 'ON'
      | 'OR'
      | 'PA'
      | 'PE'
      | 'PR'
      | 'QC'
      | 'RI'
      | 'SC'
      | 'SD'
      | 'SK'
      | 'TN'
      | 'TX'
      | 'UT'
      | 'VA'
      | 'VT'
      | 'WA'
      | 'WI'
      | 'WV'
      | 'WY'
      | 'YT';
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
   * The employee's emergency contacts.
   */
  export interface EmergencyContact {
    /**
     * The employee's primary emergency contact.
     */
    primaryContact?: EmergencyContact.PrimaryContact;

    /**
     * The employee's secondary emergency contact.
     */
    secondaryContact?: EmergencyContact.SecondaryContact;
  }

  export namespace EmergencyContact {
    /**
     * The employee's primary emergency contact.
     */
    export interface PrimaryContact {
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

      /**
       * The relationship of the employee to the employee.
       */
      relation?:
        | 'brother'
        | 'daughter'
        | 'father'
        | 'friend'
        | 'mother'
        | 'other'
        | 'partner'
        | 'sister'
        | 'son'
        | 'spouse';
    }

    /**
     * The employee's secondary emergency contact.
     */
    export interface SecondaryContact {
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

      /**
       * The relationship of the employee to the employee.
       */
      relation?:
        | 'brother'
        | 'daughter'
        | 'father'
        | 'friend'
        | 'mother'
        | 'other'
        | 'partner'
        | 'sister'
        | 'son'
        | 'spouse';
    }
  }

  /**
   * The employee's payroll information.
   */
  export interface EmployeePayroll {
    /**
     * The employee's class. Classes can be used to categorize objects into meaningful
     * segments, such as department, location, or type of work. In QuickBooks, class
     * tracking is off by default.
     */
    classId?: string;

    /**
     * The employee's earnings.
     */
    earnings?: Array<EmployeePayroll.Earning>;

    /**
     * How frequently this employee is paid (e.g., weekly, biweekly, monthly). This
     * determines the schedule for generating paychecks.
     */
    payPeriod?: 'biweekly' | 'daily' | 'monthly' | 'quarterly' | 'semimonthly' | 'weekly' | 'yearly';

    /**
     * The employee's sick hours, including how sick time is accrued and the total
     * hours accrued.
     */
    sickHours?: EmployeePayroll.SickHours;

    /**
     * Indicates whether this employee is using time-tracking data to create paychecks.
     */
    useTimeDataToCreatePaychecks?: 'does_not_use_time_data' | 'not_set' | 'uses_time_data';

    /**
     * The employee's vacation hours, including how vacation time is accrued and the
     * total hours accrued.
     */
    vacationHours?: EmployeePayroll.VacationHours;
  }

  export namespace EmployeePayroll {
    export interface Earning {
      /**
       * The payroll wage item that defines how this employee is paid (e.g., Regular Pay,
       * Overtime Pay). This determines the payment scheme used for payroll calculations.
       */
      payrollWageItemId: string;

      /**
       * The hourly rate for this employee, represented as a decimal string.
       *
       * Decimal string format: up to 5 decimal places and up to 10 digits before the
       * decimal point (for example, "123.45").
       */
      rate?: string;

      /**
       * The hourly rate for this employee expressed as a percentage.
       */
      ratePercent?: string;
    }

    /**
     * The employee's sick hours, including how sick time is accrued and the total
     * hours accrued.
     */
    export interface SickHours {
      /**
       * How frequently the employee's sick hours are accrued.
       */
      accrualPeriod?: 'accrues_annually' | 'accrues_hourly' | 'accrues_per_paycheck';

      /**
       * The date the employee's sick hours began to accrue, in ISO 8601 format
       * (YYYY-MM-DD).
       */
      accrualStartDate?: string;

      /**
       * The number of sick hours the employee will accrue per accrual period, in ISO
       * 8601 format for time intervals (PTnHnMnS). For example, 1 hour and 30 minutes is
       * represented as PT1H30M.
       */
      hoursAccruedPerPeriod?: string;

      /**
       * The total number of sick hours currently available for the employee to use, in
       * ISO 8601 format for time intervals (PTnHnMnS). For example, 1 hour and 30
       * minutes is represented as PT1H30M. Defaults to 0.
       */
      hoursAvailable?: string;

      /**
       * The number of sick hours the employee has used, in ISO 8601 format for time
       * intervals (PTnHnMnS). For example, 1 hour and 30 minutes is represented as
       * PT1H30M.
       */
      hoursUsed?: string;

      /**
       * The maximum number of sick hours the employee can accrue, in ISO 8601 format for
       * time intervals (PTnHnMnS). For example, 1 hour and 30 minutes is represented as
       * PT1H30M.
       */
      maximumHours?: string;

      /**
       * Indicates whether the employee's sick hours reset to zero at the beginning of
       * the new year.
       */
      resetsHoursEachYear?: boolean;
    }

    /**
     * The employee's vacation hours, including how vacation time is accrued and the
     * total hours accrued.
     */
    export interface VacationHours {
      /**
       * How frequently the employee's vacation hours are accrued.
       */
      accrualPeriod?: 'accrues_annually' | 'accrues_hourly' | 'accrues_per_paycheck';

      /**
       * The date the employee's vacation hours began to accrue, in ISO 8601 format
       * (YYYY-MM-DD).
       */
      accrualStartDate?: string;

      /**
       * The number of vacation hours the employee will accrue per accrual period, in ISO
       * 8601 format for time intervals (PTnHnMnS). For example, 1 hour and 30 minutes is
       * represented as PT1H30M.
       */
      hoursAccruedPerPeriod?: string;

      /**
       * The total number of vacation hours currently available for the employee to use,
       * in ISO 8601 format for time intervals (PTnHnMnS). For example, 1 hour and 30
       * minutes is represented as PT1H30M. Defaults to 0.
       */
      hoursAvailable?: string;

      /**
       * The number of vacation hours the employee has used, in ISO 8601 format for time
       * intervals (PTnHnMnS). For example, 1 hour and 30 minutes is represented as
       * PT1H30M.
       */
      hoursUsed?: string;

      /**
       * The maximum number of vacation hours the employee can accrue, in ISO 8601 format
       * for time intervals (PTnHnMnS). For example, 1 hour and 30 minutes is represented
       * as PT1H30M.
       */
      maximumHours?: string;

      /**
       * Indicates whether the employee's vacation hours reset to zero at the beginning
       * of the new year.
       */
      resetsHoursEachYear?: boolean;
    }
  }
}

export interface EmployeeRetrieveParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: The owners whose custom fields to return on employees. Defaults to
   * `["0"]`, the public custom fields people create and see in QuickBooks. For an
   * application's private custom fields, list its owner ID, a GUID in braces. Only
   * listed owners are returned, so keep `"0"` for the public ones. QuickBooks
   * rejects the whole request if a listed private owner has no custom fields for
   * employees.
   */
  customFieldOwnerIds?: Array<string>;
}

export interface EmployeeUpdateParams {
  /**
   * Body param: The current QuickBooks-assigned revision number of the employee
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
   * Body param: The employee's account number, which appears in the QuickBooks chart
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
   * Body param: Additional notes about this employee.
   */
  additionalNotes?: Array<EmployeeUpdateParams.AdditionalNote>;

  /**
   * Body param: The employee's address.
   *
   * If the company uses QuickBooks Payroll for this employee, this address must
   * specify a complete address, including city, state, ZIP (or postal) code, and at
   * least one line of the street address.
   */
  address?: EmployeeUpdateParams.Address;

  /**
   * Body param: The adjusted service date for this employee, in ISO 8601 format
   * (YYYY-MM-DD). This date accounts for previous employment periods or leaves that
   * affect seniority.
   */
  adjustedServiceDate?: string;

  /**
   * Body param: The employee's alternate telephone number.
   *
   * Maximum length: 21 characters.
   */
  alternatePhone?: string;

  /**
   * Body param: The employee's billing rate, used to override service item rates in
   * time tracking activities.
   */
  billingRateId?: string;

  /**
   * Body param: This employee's date of birth, in ISO 8601 format (YYYY-MM-DD).
   */
  birthDate?: string;

  /**
   * Body param: Additional custom contact fields for this employee, such as phone
   * numbers or email addresses.
   *
   * Maximum: 8 items.
   */
  customContactFields?: Array<EmployeeUpdateParams.CustomContactField>;

  /**
   * Body param: The employee's department. Found in the "employment job details"
   * section of the employee's record in QuickBooks.
   *
   * Maximum length: 31 characters.
   */
  department?: string;

  /**
   * Body param: A description of this employee. Found in the "employment job
   * details" section of the employee's record in QuickBooks.
   *
   * Maximum length: 64 characters.
   */
  description?: string;

  /**
   * Body param: A description of this employee's disability.
   *
   * Maximum length: 25 characters.
   */
  disabilityDescription?: string;

  /**
   * Body param: Indicates whether this employee is disabled.
   */
  disabilityStatus?: 'disabled' | 'non_disabled';

  /**
   * Body param: The employee's email address.
   *
   * Maximum length: 1023 characters.
   */
  email?: string;

  /**
   * Body param: The employee's emergency contacts.
   */
  emergencyContact?: EmployeeUpdateParams.EmergencyContact;

  /**
   * Body param: The employee's payroll information.
   *
   * **IMPORTANT**: QuickBooks Desktop requires the connected app to have personal
   * data access enabled to update this field. If updating this field fails with a
   * personal data permission error, confirm this setting is enabled in QuickBooks
   * Desktop: sign in as Admin in Single-User Mode and go to
   * `Edit > Preferences > Integrated Applications > Company Preferences`, select the
   * app, click `Properties`, then check "Allow this application to access personal
   * data such as Social Security Number and customer Credit Card information".
   */
  employeePayroll?: EmployeeUpdateParams.EmployeePayroll;

  /**
   * Body param: The employee type. This affects payroll taxes - a statutory employee
   * is defined as an employee by statute. Note that owners/partners are typically on
   * the "Other Names" list in QuickBooks, but if listed as an employee their type
   * will be `owner`.
   */
  employeeType?: 'officer' | 'owner' | 'regular' | 'statutory';

  /**
   * Body param: Indicates whether this employee is a part-time or full-time
   * employee.
   */
  employmentStatus?: 'full_time' | 'part_time';

  /**
   * Body param: This employee's ethnicity.
   */
  ethnicity?: 'american_indian' | 'asian' | 'black' | 'hawaiian' | 'hispanic' | 'white' | 'two_or_more_races';

  /**
   * Body param: The employee's fax number.
   *
   * Maximum length: 21 characters.
   */
  fax?: string;

  /**
   * Body param: The employee's first name.
   *
   * Maximum length: 25 characters.
   */
  firstName?: string;

  /**
   * Body param: The date this employee was hired, in ISO 8601 format (YYYY-MM-DD).
   */
  hiredDate?: string;

  /**
   * Body param: Indicates whether this employee's I-9 is on file.
   */
  i9OnFileStatus?: 'on_file' | 'not_on_file';

  /**
   * Body param: Indicates whether this employee is active. Inactive objects are
   * typically hidden from views and reports in QuickBooks. Defaults to `true`.
   */
  isActive?: boolean;

  /**
   * Body param: The employee's job title.
   *
   * Maximum length: 41 characters.
   */
  jobTitle?: string;

  /**
   * Body param: Indicates whether this employee is a key employee.
   */
  keyEmployeeStatus?: 'key_employee' | 'non_key_employee';

  /**
   * Body param: The employee's last name.
   *
   * Maximum length: 25 characters.
   */
  lastName?: string;

  /**
   * Body param: The employee's middle name.
   *
   * Maximum length: 5 characters.
   */
  middleName?: string;

  /**
   * Body param: This employee's military status if they are a U.S. veteran.
   */
  militaryStatus?: 'active' | 'reserve';

  /**
   * Body param: The employee's mobile phone number.
   *
   * Maximum length: 21 characters.
   */
  mobile?: string;

  /**
   * Body param: A note or comment about this employee.
   *
   * Maximum length: 4095 characters.
   */
  note?: string;

  /**
   * Body param: The original hire date for this employee, in ISO 8601 format
   * (YYYY-MM-DD).
   */
  originalHireDate?: string;

  /**
   * Body param: Indicates whether this employee is exempt from overtime pay. This
   * classification is based on U.S. labor laws (FLSA).
   */
  overtimeExemptStatus?: 'exempt' | 'non_exempt';

  /**
   * Body param: The employee's pager number.
   *
   * Maximum length: 21 characters.
   */
  pager?: string;

  /**
   * Body param: The employee's pager PIN.
   *
   * Maximum length: 10 characters.
   */
  pagerPin?: string;

  /**
   * Body param: The employee's primary telephone number.
   *
   * Maximum length: 21 characters.
   */
  phone?: string;

  /**
   * Body param: The name to use when printing this employee from QuickBooks. By
   * default, this is the same as the `name` field.
   *
   * Maximum length: 41 characters.
   */
  printAs?: string;

  /**
   * Body param: The employee's formal salutation title that precedes their name,
   * such as "Mr.", "Ms.", or "Dr.".
   *
   * Maximum length: 15 characters.
   */
  salutation?: string;

  /**
   * Body param: The employee's supervisor. Found in the "employment job details"
   * section of the employee's record in QuickBooks.
   */
  supervisorId?: string;

  /**
   * Body param: The target bonus for this employee, represented as a decimal string.
   * Found in the "employment job details" section of the employee's record in
   * QuickBooks.
   *
   * Decimal string format: exactly 2 decimal places when cents are included and up
   * to 13 digits before the decimal point (for example, "123.45").
   */
  targetBonus?: string;

  /**
   * Body param: The date this employee's employment ended with the company, in ISO
   * 8601 format (YYYY-MM-DD). This is also known as the released date or separation
   * date.
   */
  terminationDate?: string;

  /**
   * Body param: Indicates whether this employee is a U.S. citizen.
   */
  usCitizenshipStatus?: 'citizen' | 'non_citizen';

  /**
   * Body param: Indicates whether this employee is a U.S. veteran.
   */
  usVeteranStatus?: 'veteran' | 'non_veteran';

  /**
   * Body param: The date this employee's work authorization expires, in ISO 8601
   * format (YYYY-MM-DD).
   */
  workAuthorizationExpirationDate?: string;
}

export namespace EmployeeUpdateParams {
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
   * The employee's address.
   *
   * If the company uses QuickBooks Payroll for this employee, this address must
   * specify a complete address, including city, state, ZIP (or postal) code, and at
   * least one line of the street address.
   */
  export interface Address {
    /**
     * The city, district, suburb, town, or village name of the employee address.
     *
     * Maximum length: 31 characters.
     */
    city?: string;

    /**
     * The country name of the employee address.
     */
    country?: string;

    /**
     * The first line of the employee address (e.g., street, PO Box, or company name).
     *
     * Maximum length: 41 characters.
     */
    line1?: string;

    /**
     * The second line of the employee address, if needed (e.g., apartment, suite,
     * unit, or building).
     *
     * Maximum length: 41 characters.
     */
    line2?: string;

    /**
     * The third line of the employee address, if needed.
     *
     * Maximum length: 41 characters.
     */
    line3?: string;

    /**
     * The fourth line of the employee address, if needed.
     *
     * Maximum length: 41 characters.
     */
    line4?: string;

    /**
     * The postal code or ZIP code of the employee address.
     *
     * Maximum length: 13 characters.
     */
    postalCode?: string;

    /**
     * The U.S. state or Canadian province of the employee address. QuickBooks requires
     * this field to be a two-letter abbreviation (e.g., "CA" for California or "ON"
     * for Ontario). See enum for all possible values. QuickBooks may reject values
     * that the connected company file's edition does not support (e.g., a Canadian
     * province on a U.S. company file).
     */
    state?:
      | 'none'
      | 'armed_forces_americas'
      | 'armed_forces_europe'
      | 'armed_forces_pacific'
      | 'AB'
      | 'AK'
      | 'AL'
      | 'AR'
      | 'AZ'
      | 'BC'
      | 'CA'
      | 'CO'
      | 'CT'
      | 'DC'
      | 'DE'
      | 'FL'
      | 'GA'
      | 'HI'
      | 'IA'
      | 'ID'
      | 'IL'
      | 'IN'
      | 'KS'
      | 'KY'
      | 'LA'
      | 'MA'
      | 'MB'
      | 'MD'
      | 'ME'
      | 'MI'
      | 'MN'
      | 'MO'
      | 'MS'
      | 'MT'
      | 'NB'
      | 'NC'
      | 'ND'
      | 'NE'
      | 'NH'
      | 'NJ'
      | 'NL'
      | 'NM'
      | 'NS'
      | 'NT'
      | 'NU'
      | 'NV'
      | 'NY'
      | 'OH'
      | 'OK'
      | 'ON'
      | 'OR'
      | 'PA'
      | 'PE'
      | 'PR'
      | 'QC'
      | 'RI'
      | 'SC'
      | 'SD'
      | 'SK'
      | 'TN'
      | 'TX'
      | 'UT'
      | 'VA'
      | 'VT'
      | 'WA'
      | 'WI'
      | 'WV'
      | 'WY'
      | 'YT';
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
   * The employee's emergency contacts.
   */
  export interface EmergencyContact {
    /**
     * The employee's primary emergency contact.
     */
    primaryContact?: EmergencyContact.PrimaryContact;

    /**
     * The employee's secondary emergency contact.
     */
    secondaryContact?: EmergencyContact.SecondaryContact;
  }

  export namespace EmergencyContact {
    /**
     * The employee's primary emergency contact.
     */
    export interface PrimaryContact {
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

      /**
       * The relationship of the employee to the employee.
       */
      relation?:
        | 'brother'
        | 'daughter'
        | 'father'
        | 'friend'
        | 'mother'
        | 'other'
        | 'partner'
        | 'sister'
        | 'son'
        | 'spouse';
    }

    /**
     * The employee's secondary emergency contact.
     */
    export interface SecondaryContact {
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

      /**
       * The relationship of the employee to the employee.
       */
      relation?:
        | 'brother'
        | 'daughter'
        | 'father'
        | 'friend'
        | 'mother'
        | 'other'
        | 'partner'
        | 'sister'
        | 'son'
        | 'spouse';
    }
  }

  /**
   * The employee's payroll information.
   *
   * **IMPORTANT**: QuickBooks Desktop requires the connected app to have personal
   * data access enabled to update this field. If updating this field fails with a
   * personal data permission error, confirm this setting is enabled in QuickBooks
   * Desktop: sign in as Admin in Single-User Mode and go to
   * `Edit > Preferences > Integrated Applications > Company Preferences`, select the
   * app, click `Properties`, then check "Allow this application to access personal
   * data such as Social Security Number and customer Credit Card information".
   */
  export interface EmployeePayroll {
    /**
     * The employee's class. Classes can be used to categorize objects into meaningful
     * segments, such as department, location, or type of work. In QuickBooks, class
     * tracking is off by default.
     */
    classId?: string;

    /**
     * When `true`, deletes all earnings records for this employee.
     */
    deleteAllEarnings?: boolean;

    /**
     * The employee's earnings.
     *
     * **IMPORTANT**: When updating employees, if you include any earnings records in
     * your update request, QuickBooks will delete all existing earnings records for
     * this employee and replace them with the new records you provide. If you do not
     * include any earnings records, the existing earnings records will remain
     * unchanged. To delete all earnings records without adding new ones, set the
     * `deleteAllEarnings` field to `true`.
     */
    earnings?: Array<EmployeePayroll.Earning>;

    /**
     * How frequently this employee is paid (e.g., weekly, biweekly, monthly). This
     * determines the schedule for generating paychecks.
     */
    payPeriod?: 'biweekly' | 'daily' | 'monthly' | 'quarterly' | 'semimonthly' | 'weekly' | 'yearly';

    /**
     * The employee's sick hours, including how sick time is accrued and the total
     * hours accrued.
     */
    sickHours?: EmployeePayroll.SickHours;

    /**
     * Indicates whether this employee is using time-tracking data to create paychecks.
     */
    useTimeDataToCreatePaychecks?: 'does_not_use_time_data' | 'not_set' | 'uses_time_data';

    /**
     * The employee's vacation hours, including how vacation time is accrued and the
     * total hours accrued.
     */
    vacationHours?: EmployeePayroll.VacationHours;
  }

  export namespace EmployeePayroll {
    export interface Earning {
      /**
       * The payroll wage item that defines how this employee is paid (e.g., Regular Pay,
       * Overtime Pay). This determines the payment scheme used for payroll calculations.
       */
      payrollWageItemId: string;

      /**
       * The hourly rate for this employee, represented as a decimal string.
       *
       * Decimal string format: up to 5 decimal places and up to 10 digits before the
       * decimal point (for example, "123.45").
       */
      rate?: string;

      /**
       * The hourly rate for this employee expressed as a percentage.
       */
      ratePercent?: string;
    }

    /**
     * The employee's sick hours, including how sick time is accrued and the total
     * hours accrued.
     */
    export interface SickHours {
      /**
       * How frequently the employee's sick hours are accrued.
       */
      accrualPeriod?: 'accrues_annually' | 'accrues_hourly' | 'accrues_per_paycheck';

      /**
       * The date the employee's sick hours began to accrue, in ISO 8601 format
       * (YYYY-MM-DD).
       */
      accrualStartDate?: string;

      /**
       * The number of sick hours the employee will accrue per accrual period, in ISO
       * 8601 format for time intervals (PTnHnMnS). For example, 1 hour and 30 minutes is
       * represented as PT1H30M.
       */
      hoursAccruedPerPeriod?: string;

      /**
       * The total number of sick hours currently available for the employee to use, in
       * ISO 8601 format for time intervals (PTnHnMnS). For example, 1 hour and 30
       * minutes is represented as PT1H30M. Defaults to 0.
       */
      hoursAvailable?: string;

      /**
       * The number of sick hours the employee has used, in ISO 8601 format for time
       * intervals (PTnHnMnS). For example, 1 hour and 30 minutes is represented as
       * PT1H30M.
       */
      hoursUsed?: string;

      /**
       * The maximum number of sick hours the employee can accrue, in ISO 8601 format for
       * time intervals (PTnHnMnS). For example, 1 hour and 30 minutes is represented as
       * PT1H30M.
       */
      maximumHours?: string;

      /**
       * Indicates whether the employee's sick hours reset to zero at the beginning of
       * the new year.
       */
      resetsHoursEachYear?: boolean;
    }

    /**
     * The employee's vacation hours, including how vacation time is accrued and the
     * total hours accrued.
     */
    export interface VacationHours {
      /**
       * How frequently the employee's vacation hours are accrued.
       */
      accrualPeriod?: 'accrues_annually' | 'accrues_hourly' | 'accrues_per_paycheck';

      /**
       * The date the employee's vacation hours began to accrue, in ISO 8601 format
       * (YYYY-MM-DD).
       */
      accrualStartDate?: string;

      /**
       * The number of vacation hours the employee will accrue per accrual period, in ISO
       * 8601 format for time intervals (PTnHnMnS). For example, 1 hour and 30 minutes is
       * represented as PT1H30M.
       */
      hoursAccruedPerPeriod?: string;

      /**
       * The total number of vacation hours currently available for the employee to use,
       * in ISO 8601 format for time intervals (PTnHnMnS). For example, 1 hour and 30
       * minutes is represented as PT1H30M. Defaults to 0.
       */
      hoursAvailable?: string;

      /**
       * The number of vacation hours the employee has used, in ISO 8601 format for time
       * intervals (PTnHnMnS). For example, 1 hour and 30 minutes is represented as
       * PT1H30M.
       */
      hoursUsed?: string;

      /**
       * The maximum number of vacation hours the employee can accrue, in ISO 8601 format
       * for time intervals (PTnHnMnS). For example, 1 hour and 30 minutes is represented
       * as PT1H30M.
       */
      maximumHours?: string;

      /**
       * Indicates whether the employee's vacation hours reset to zero at the beginning
       * of the new year.
       */
      resetsHoursEachYear?: boolean;
    }
  }
}

export interface EmployeeListParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: The owners whose custom fields to return on employees. Defaults to
   * `["0"]`, the public custom fields people create and see in QuickBooks. For an
   * application's private custom fields, list its owner ID, a GUID in braces. Only
   * listed owners are returned, so keep `"0"` for the public ones. QuickBooks
   * rejects the whole request if a listed private owner has no custom fields for
   * employees.
   */
  customFieldOwnerIds?: Array<string>;

  /**
   * Query param: Filter for specific employees by their QuickBooks-assigned unique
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
   * employees, so this parameter only limits the response size. To page through
   * employees by name, see
   * [Paging by name](https://docs.conductor.is/api-ref/pagination#paging-by-name).
   *
   * When this parameter is omitted, the endpoint returns all employees without
   * limit, unlike paginated endpoints which default to 150 records.
   */
  limit?: number;

  /**
   * Query param: Filter for employees whose `name` contains this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameStartsWith` or
   * `nameEndsWith`.
   */
  nameContains?: string;

  /**
   * Query param: Filter for employees whose `name` ends with this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains` or
   * `nameStartsWith`.
   */
  nameEndsWith?: string;

  /**
   * Query param: Filter for employees whose `name` sorts at or after this value
   * (inclusive), compared case-insensitively in QuickBooks' sort order: punctuation
   * first, then digits, then letters.
   *
   * When you set `nameFrom` or `nameTo`, QuickBooks returns employees sorted by
   * `name` in that order; without either, the order is not guaranteed. To page
   * through employees by name, see
   * [Paging by name](https://docs.conductor.is/api-ref/pagination#paging-by-name).
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains`,
   * `nameStartsWith`, or `nameEndsWith`.
   */
  nameFrom?: string;

  /**
   * Query param: Filter for specific employees by their name(s), case-insensitive.
   * Like `id`, `name` is a unique identifier for an employee.
   *
   * **IMPORTANT**: If you include this parameter, QuickBooks will ignore all other
   * query parameters for this request.
   *
   * **NOTE**: If any of the values you specify in this parameter are not found, the
   * request will return an error.
   */
  names?: Array<string>;

  /**
   * Query param: Filter for employees whose `name` starts with this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains` or
   * `nameEndsWith`.
   */
  nameStartsWith?: string;

  /**
   * Query param: Filter for employees whose `name` sorts at or before this value
   * (inclusive), compared case-insensitively in QuickBooks' sort order: punctuation
   * first, then digits, then letters. If you also set `nameFrom`, it must not sort
   * after this value, or QuickBooks returns an error.
   *
   * When you set `nameFrom` or `nameTo`, QuickBooks returns employees sorted by
   * `name` in that order; without either, the order is not guaranteed.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains`,
   * `nameStartsWith`, or `nameEndsWith`.
   */
  nameTo?: string;

  /**
   * Query param: Filter for employees that are active, inactive, or both.
   */
  status?: 'active' | 'all' | 'inactive';

  /**
   * Query param: Filter for employees updated on or after this date/time. Accepts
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
   * Query param: Filter for employees updated on or before this date/time. Accepts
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

export interface EmployeeCountParams {
  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;

  /**
   * Query param: Filter for employees whose `name` contains this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameStartsWith` or
   * `nameEndsWith`.
   */
  nameContains?: string;

  /**
   * Query param: Filter for employees whose `name` ends with this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains` or
   * `nameStartsWith`.
   */
  nameEndsWith?: string;

  /**
   * Query param: Filter for employees whose `name` sorts at or after this value
   * (inclusive), compared case-insensitively in QuickBooks' sort order: punctuation
   * first, then digits, then letters.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains`,
   * `nameStartsWith`, or `nameEndsWith`.
   */
  nameFrom?: string;

  /**
   * Query param: Filter for employees whose `name` starts with this substring,
   * case-insensitive.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains` or
   * `nameEndsWith`.
   */
  nameStartsWith?: string;

  /**
   * Query param: Filter for employees whose `name` sorts at or before this value
   * (inclusive), compared case-insensitively in QuickBooks' sort order: punctuation
   * first, then digits, then letters. If you also set `nameFrom`, it must not sort
   * after this value, or QuickBooks returns an error.
   *
   * **NOTE**: If you use this parameter, you cannot also use `nameContains`,
   * `nameStartsWith`, or `nameEndsWith`.
   */
  nameTo?: string;

  /**
   * Query param: Filter for employees that are active, inactive, or both.
   */
  status?: 'active' | 'all' | 'inactive';

  /**
   * Query param: Filter for employees updated on or after this date/time. Accepts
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
   * Query param: Filter for employees updated on or before this date/time. Accepts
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

export interface EmployeeSetCustomFieldsParams {
  /**
   * Body param: The custom field values to set or clear on the employee. Custom
   * fields you leave out keep their values.
   */
  customFields: Array<EmployeeSetCustomFieldsParams.CustomField>;

  /**
   * Header param: The ID of the End-User to receive this request.
   */
  conductorEndUserId: string;
}

export namespace EmployeeSetCustomFieldsParams {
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

export declare namespace Employees {
  export {
    type Employee as Employee,
    type EmployeeListResponse as EmployeeListResponse,
    type EmployeeCreateParams as EmployeeCreateParams,
    type EmployeeRetrieveParams as EmployeeRetrieveParams,
    type EmployeeUpdateParams as EmployeeUpdateParams,
    type EmployeeListParams as EmployeeListParams,
    type EmployeeCountParams as EmployeeCountParams,
    type EmployeeSetCustomFieldsParams as EmployeeSetCustomFieldsParams,
  };
}
