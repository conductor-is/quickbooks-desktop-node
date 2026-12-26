// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

export interface Count {
  /**
   * The total number of objects that match the filters.
   */
  count: number;

  /**
   * The type of object. This value is always `"count"`.
   */
  objectType: 'count';
}
