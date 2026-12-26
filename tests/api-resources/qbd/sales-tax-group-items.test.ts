// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Conductor from 'conductor-node';

const conductor = new Conductor({
  apiKey: 'sk_conductor_...',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource salesTaxGroupItems', () => {
  test('create: only required params', async () => {
    const responsePromise = conductor.qbd.salesTaxGroupItems.create({
      name: 'Standard Tax Group',
      salesTaxItemIds: ['80000001-1234567890'],
      conductorEndUserId: 'end_usr_1234567abcdefg',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('create: required and optional params', async () => {
    const response = await conductor.qbd.salesTaxGroupItems.create({
      name: 'Standard Tax Group',
      salesTaxItemIds: ['80000001-1234567890'],
      conductorEndUserId: 'end_usr_1234567abcdefg',
      barcode: {
        allowOverride: false,
        assignEvenIfUsed: false,
        value: '012345678905',
      },
      description: 'Combined city, county, and state sales tax',
      externalId: '12345678-abcd-1234-abcd-1234567890ab',
      isActive: true,
    });
  });

  test('retrieve: only required params', async () => {
    const responsePromise = conductor.qbd.salesTaxGroupItems.retrieve('80000001-1234567890', {
      conductorEndUserId: 'end_usr_1234567abcdefg',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('retrieve: required and optional params', async () => {
    const response = await conductor.qbd.salesTaxGroupItems.retrieve('80000001-1234567890', {
      conductorEndUserId: 'end_usr_1234567abcdefg',
      customFieldOwnerIds: ['0'],
    });
  });

  test('update: only required params', async () => {
    const responsePromise = conductor.qbd.salesTaxGroupItems.update('80000001-1234567890', {
      revisionNumber: '1721172183',
      conductorEndUserId: 'end_usr_1234567abcdefg',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('update: required and optional params', async () => {
    const response = await conductor.qbd.salesTaxGroupItems.update('80000001-1234567890', {
      revisionNumber: '1721172183',
      conductorEndUserId: 'end_usr_1234567abcdefg',
      barcode: {
        allowOverride: false,
        assignEvenIfUsed: false,
        value: '012345678905',
      },
      description: 'Combined city, county, and state sales tax',
      isActive: true,
      name: 'Standard Tax Group',
      salesTaxItemIds: ['80000001-1234567890'],
    });
  });

  test('list: only required params', async () => {
    const responsePromise = conductor.qbd.salesTaxGroupItems.list({
      conductorEndUserId: 'end_usr_1234567abcdefg',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('list: required and optional params', async () => {
    const response = await conductor.qbd.salesTaxGroupItems.list({
      conductorEndUserId: 'end_usr_1234567abcdefg',
      cursor: '12345678-abcd-abcd-example-1234567890ab',
      customFieldOwnerIds: ['0'],
      ids: ['80000001-1234567890'],
      limit: 150,
      nameContains: 'ABC',
      nameEndsWith: 'ABC',
      nameFrom: 'A',
      names: ['Standard Tax Group'],
      nameStartsWith: 'ABC',
      nameTo: 'Z',
      status: 'active',
      updatedAfter: '2025-01-01T12:34:56+00:00',
      updatedBefore: '2025-02-01T12:34:56+00:00',
    });
  });

  test('count: only required params', async () => {
    const responsePromise = conductor.qbd.salesTaxGroupItems.count({
      conductorEndUserId: 'end_usr_1234567abcdefg',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('count: required and optional params', async () => {
    const response = await conductor.qbd.salesTaxGroupItems.count({
      conductorEndUserId: 'end_usr_1234567abcdefg',
      nameContains: 'ABC',
      nameEndsWith: 'ABC',
      nameFrom: 'A',
      nameStartsWith: 'ABC',
      nameTo: 'Z',
      status: 'active',
      updatedAfter: '2025-01-01T12:34:56+00:00',
      updatedBefore: '2025-02-01T12:34:56+00:00',
    });
  });

  test('setCustomFields: only required params', async () => {
    const responsePromise = conductor.qbd.salesTaxGroupItems.setCustomFields('80000001-1234567890', {
      customFields: [{ name: 'Customer Rating', value: 'Gold' }],
      conductorEndUserId: 'end_usr_1234567abcdefg',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('setCustomFields: required and optional params', async () => {
    const response = await conductor.qbd.salesTaxGroupItems.setCustomFields('80000001-1234567890', {
      customFields: [
        {
          name: 'Customer Rating',
          value: 'Gold',
          ownerId: '0',
        },
      ],
      conductorEndUserId: 'end_usr_1234567abcdefg',
    });
  });
});
