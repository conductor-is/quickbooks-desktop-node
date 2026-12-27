// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Conductor from 'conductor-node';

const conductor = new Conductor({
  apiKey: 'sk_conductor_...',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource deletedTransactions', () => {
  test('list: only required params', async () => {
    const responsePromise = conductor.qbd.deletedTransactions.list({
      transactionTypes: ['invoice'],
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
    const response = await conductor.qbd.deletedTransactions.list({
      transactionTypes: ['invoice'],
      conductorEndUserId: 'end_usr_1234567abcdefg',
      deletedAfter: '2025-01-01T12:34:56+00:00',
      deletedBefore: '2025-02-01T12:34:56+00:00',
    });
  });

  test('count: only required params', async () => {
    const responsePromise = conductor.qbd.deletedTransactions.count({
      transactionTypes: ['invoice'],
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
    const response = await conductor.qbd.deletedTransactions.count({
      transactionTypes: ['invoice'],
      conductorEndUserId: 'end_usr_1234567abcdefg',
      deletedAfter: '2025-01-01T12:34:56+00:00',
      deletedBefore: '2025-02-01T12:34:56+00:00',
    });
  });
});
