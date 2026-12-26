// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import path from 'node:path';
import util from 'node:util';
import Fuse from 'fuse.js';
import ts from 'typescript';
import { WorkerOutput } from './code-tool-types';
import { Conductor, ClientOptions } from 'conductor-node';
import { formatErrorsForAgents } from './agent-errors'; // conductor patch

async function tseval(code: string) {
  return import('data:application/typescript;charset=utf-8;base64,' + Buffer.from(code).toString('base64'));
}

function getRunFunctionSource(code: string): {
  type: 'declaration' | 'expression';
  client: string | undefined;
  code: string;
} | null {
  const sourceFile = ts.createSourceFile('code.ts', code, ts.ScriptTarget.Latest, true);
  const printer = ts.createPrinter();

  for (const statement of sourceFile.statements) {
    // Check for top-level function declarations
    if (ts.isFunctionDeclaration(statement)) {
      if (statement.name?.text === 'run') {
        return {
          type: 'declaration',
          client: statement.parameters[0]?.name.getText(),
          code: printer.printNode(ts.EmitHint.Unspecified, statement.body!, sourceFile),
        };
      }
    }

    // Check for variable declarations: const run = () => {} or const run = function() {}
    if (ts.isVariableStatement(statement)) {
      for (const declaration of statement.declarationList.declarations) {
        if (
          ts.isIdentifier(declaration.name) &&
          declaration.name.text === 'run' &&
          // Check if it's initialized with a function
          declaration.initializer &&
          (ts.isFunctionExpression(declaration.initializer) || ts.isArrowFunction(declaration.initializer))
        ) {
          return {
            type: 'expression',
            client: declaration.initializer.parameters[0]?.name.getText(),
            code: printer.printNode(ts.EmitHint.Unspecified, declaration.initializer, sourceFile),
          };
        }
      }
    }
  }

  return null;
}

function getTSDiagnostics(code: string): string[] {
  const functionSource = getRunFunctionSource(code)!;
  const codeWithImport = [
    'import { Conductor } from "conductor-node";',
    functionSource.type === 'declaration' ?
      `async function run(${functionSource.client}: Conductor)`
    : `const run: (${functionSource.client}: Conductor) => Promise<unknown> =`,
    functionSource.code,
  ].join('\n');
  const sourcePath = path.resolve('code.ts');
  const ast = ts.createSourceFile(sourcePath, codeWithImport, ts.ScriptTarget.Latest, true);
  const options = ts.getDefaultCompilerOptions();
  options.target = ts.ScriptTarget.Latest;
  options.module = ts.ModuleKind.NodeNext;
  options.moduleResolution = ts.ModuleResolutionKind.NodeNext;
  const host = ts.createCompilerHost(options, true);
  const newHost: typeof host = {
    ...host,
    getSourceFile: (...args) => {
      if (path.resolve(args[0]) === sourcePath) {
        return ast;
      }
      return host.getSourceFile(...args);
    },
    readFile: (...args) => {
      if (path.resolve(args[0]) === sourcePath) {
        return codeWithImport;
      }
      return host.readFile(...args);
    },
    fileExists: (...args) => {
      if (path.resolve(args[0]) === sourcePath) {
        return true;
      }
      return host.fileExists(...args);
    },
  };
  const program = ts.createProgram({
    options,
    rootNames: [sourcePath],
    host: newHost,
  });
  const diagnostics = ts.getPreEmitDiagnostics(program, ast);
  return diagnostics.map((d) => {
    const message = ts.flattenDiagnosticMessageText(d.messageText, '\n');
    if (!d.file || !d.start) return `- ${message}`;
    const { line: lineNumber } = ts.getLineAndCharacterOfPosition(d.file, d.start);
    const line = codeWithImport.split('\n').at(lineNumber)?.trim();
    return line ? `- ${message}\n    ${line}` : `- ${message}`;
  });
}

const fuse = new Fuse(
  [
    'conductor.authSessions.create',
    'conductor.endUsers.create',
    'conductor.endUsers.delete',
    'conductor.endUsers.list',
    'conductor.endUsers.passthrough',
    'conductor.endUsers.retrieve',
    'conductor.qbd.healthCheck',
    'conductor.qbd.accountTaxLines.list',
    'conductor.qbd.accounts.count',
    'conductor.qbd.accounts.create',
    'conductor.qbd.accounts.list',
    'conductor.qbd.accounts.retrieve',
    'conductor.qbd.accounts.setCustomFields',
    'conductor.qbd.accounts.update',
    'conductor.qbd.billCheckPayments.count',
    'conductor.qbd.billCheckPayments.create',
    'conductor.qbd.billCheckPayments.delete',
    'conductor.qbd.billCheckPayments.list',
    'conductor.qbd.billCheckPayments.retrieve',
    'conductor.qbd.billCheckPayments.setCustomFields',
    'conductor.qbd.billCheckPayments.update',
    'conductor.qbd.billCheckPayments.void',
    'conductor.qbd.billCreditCardPayments.count',
    'conductor.qbd.billCreditCardPayments.create',
    'conductor.qbd.billCreditCardPayments.delete',
    'conductor.qbd.billCreditCardPayments.list',
    'conductor.qbd.billCreditCardPayments.retrieve',
    'conductor.qbd.billCreditCardPayments.setCustomFields',
    'conductor.qbd.billCreditCardPayments.void',
    'conductor.qbd.bills.count',
    'conductor.qbd.bills.create',
    'conductor.qbd.bills.delete',
    'conductor.qbd.bills.list',
    'conductor.qbd.bills.retrieve',
    'conductor.qbd.bills.setCustomFields',
    'conductor.qbd.bills.update',
    'conductor.qbd.bills.void',
    'conductor.qbd.billsToPay.count',
    'conductor.qbd.billsToPay.list',
    'conductor.qbd.buildAssemblies.count',
    'conductor.qbd.buildAssemblies.create',
    'conductor.qbd.buildAssemblies.delete',
    'conductor.qbd.buildAssemblies.list',
    'conductor.qbd.buildAssemblies.retrieve',
    'conductor.qbd.buildAssemblies.setCustomFields',
    'conductor.qbd.buildAssemblies.update',
    'conductor.qbd.checks.count',
    'conductor.qbd.checks.create',
    'conductor.qbd.checks.delete',
    'conductor.qbd.checks.list',
    'conductor.qbd.checks.retrieve',
    'conductor.qbd.checks.setCustomFields',
    'conductor.qbd.checks.update',
    'conductor.qbd.checks.void',
    'conductor.qbd.classes.count',
    'conductor.qbd.classes.create',
    'conductor.qbd.classes.list',
    'conductor.qbd.classes.retrieve',
    'conductor.qbd.classes.update',
    'conductor.qbd.company.retrieve',
    'conductor.qbd.creditCardCharges.count',
    'conductor.qbd.creditCardCharges.create',
    'conductor.qbd.creditCardCharges.delete',
    'conductor.qbd.creditCardCharges.list',
    'conductor.qbd.creditCardCharges.retrieve',
    'conductor.qbd.creditCardCharges.setCustomFields',
    'conductor.qbd.creditCardCharges.update',
    'conductor.qbd.creditCardCharges.void',
    'conductor.qbd.creditCardCredits.count',
    'conductor.qbd.creditCardCredits.create',
    'conductor.qbd.creditCardCredits.delete',
    'conductor.qbd.creditCardCredits.list',
    'conductor.qbd.creditCardCredits.retrieve',
    'conductor.qbd.creditCardCredits.setCustomFields',
    'conductor.qbd.creditCardCredits.update',
    'conductor.qbd.creditCardCredits.void',
    'conductor.qbd.creditCardRefunds.count',
    'conductor.qbd.creditCardRefunds.create',
    'conductor.qbd.creditCardRefunds.delete',
    'conductor.qbd.creditCardRefunds.list',
    'conductor.qbd.creditCardRefunds.retrieve',
    'conductor.qbd.creditCardRefunds.setCustomFields',
    'conductor.qbd.creditCardRefunds.void',
    'conductor.qbd.creditMemos.count',
    'conductor.qbd.creditMemos.create',
    'conductor.qbd.creditMemos.delete',
    'conductor.qbd.creditMemos.list',
    'conductor.qbd.creditMemos.retrieve',
    'conductor.qbd.creditMemos.setCustomFields',
    'conductor.qbd.creditMemos.update',
    'conductor.qbd.creditMemos.void',
    'conductor.qbd.currencies.count',
    'conductor.qbd.currencies.create',
    'conductor.qbd.currencies.list',
    'conductor.qbd.currencies.retrieve',
    'conductor.qbd.currencies.update',
    'conductor.qbd.customFieldDefinitions.count',
    'conductor.qbd.customFieldDefinitions.create',
    'conductor.qbd.customFieldDefinitions.delete',
    'conductor.qbd.customFieldDefinitions.list',
    'conductor.qbd.customFieldDefinitions.update',
    'conductor.qbd.customerTypes.count',
    'conductor.qbd.customerTypes.create',
    'conductor.qbd.customerTypes.list',
    'conductor.qbd.customerTypes.retrieve',
    'conductor.qbd.customers.count',
    'conductor.qbd.customers.create',
    'conductor.qbd.customers.list',
    'conductor.qbd.customers.retrieve',
    'conductor.qbd.customers.setCustomFields',
    'conductor.qbd.customers.update',
    'conductor.qbd.dateDrivenTerms.count',
    'conductor.qbd.dateDrivenTerms.create',
    'conductor.qbd.dateDrivenTerms.list',
    'conductor.qbd.dateDrivenTerms.retrieve',
    'conductor.qbd.deletedListObjects.count',
    'conductor.qbd.deletedListObjects.list',
    'conductor.qbd.deletedTransactions.count',
    'conductor.qbd.deletedTransactions.list',
    'conductor.qbd.deposits.count',
    'conductor.qbd.deposits.create',
    'conductor.qbd.deposits.delete',
    'conductor.qbd.deposits.list',
    'conductor.qbd.deposits.retrieve',
    'conductor.qbd.deposits.setCustomFields',
    'conductor.qbd.deposits.update',
    'conductor.qbd.deposits.void',
    'conductor.qbd.discountItems.count',
    'conductor.qbd.discountItems.create',
    'conductor.qbd.discountItems.list',
    'conductor.qbd.discountItems.retrieve',
    'conductor.qbd.discountItems.setCustomFields',
    'conductor.qbd.discountItems.update',
    'conductor.qbd.employees.count',
    'conductor.qbd.employees.create',
    'conductor.qbd.employees.list',
    'conductor.qbd.employees.retrieve',
    'conductor.qbd.employees.setCustomFields',
    'conductor.qbd.employees.update',
    'conductor.qbd.estimates.count',
    'conductor.qbd.estimates.create',
    'conductor.qbd.estimates.delete',
    'conductor.qbd.estimates.list',
    'conductor.qbd.estimates.retrieve',
    'conductor.qbd.estimates.setCustomFields',
    'conductor.qbd.estimates.update',
    'conductor.qbd.inventoryAdjustments.count',
    'conductor.qbd.inventoryAdjustments.create',
    'conductor.qbd.inventoryAdjustments.delete',
    'conductor.qbd.inventoryAdjustments.list',
    'conductor.qbd.inventoryAdjustments.retrieve',
    'conductor.qbd.inventoryAdjustments.setCustomFields',
    'conductor.qbd.inventoryAdjustments.update',
    'conductor.qbd.inventoryAdjustments.void',
    'conductor.qbd.inventoryAssemblyItems.count',
    'conductor.qbd.inventoryAssemblyItems.create',
    'conductor.qbd.inventoryAssemblyItems.list',
    'conductor.qbd.inventoryAssemblyItems.retrieve',
    'conductor.qbd.inventoryAssemblyItems.setCustomFields',
    'conductor.qbd.inventoryAssemblyItems.update',
    'conductor.qbd.inventoryItems.count',
    'conductor.qbd.inventoryItems.create',
    'conductor.qbd.inventoryItems.list',
    'conductor.qbd.inventoryItems.retrieve',
    'conductor.qbd.inventoryItems.setCustomFields',
    'conductor.qbd.inventoryItems.update',
    'conductor.qbd.inventorySites.count',
    'conductor.qbd.inventorySites.create',
    'conductor.qbd.inventorySites.list',
    'conductor.qbd.inventorySites.retrieve',
    'conductor.qbd.inventorySites.update',
    'conductor.qbd.invoices.count',
    'conductor.qbd.invoices.create',
    'conductor.qbd.invoices.delete',
    'conductor.qbd.invoices.list',
    'conductor.qbd.invoices.retrieve',
    'conductor.qbd.invoices.setCustomFields',
    'conductor.qbd.invoices.update',
    'conductor.qbd.invoices.void',
    'conductor.qbd.itemGroups.count',
    'conductor.qbd.itemGroups.create',
    'conductor.qbd.itemGroups.list',
    'conductor.qbd.itemGroups.retrieve',
    'conductor.qbd.itemGroups.setCustomFields',
    'conductor.qbd.itemGroups.update',
    'conductor.qbd.itemReceipts.count',
    'conductor.qbd.itemReceipts.create',
    'conductor.qbd.itemReceipts.delete',
    'conductor.qbd.itemReceipts.list',
    'conductor.qbd.itemReceipts.retrieve',
    'conductor.qbd.itemReceipts.setCustomFields',
    'conductor.qbd.itemReceipts.update',
    'conductor.qbd.itemReceipts.void',
    'conductor.qbd.itemSites.count',
    'conductor.qbd.itemSites.list',
    'conductor.qbd.itemSites.retrieve',
    'conductor.qbd.journalEntries.count',
    'conductor.qbd.journalEntries.create',
    'conductor.qbd.journalEntries.delete',
    'conductor.qbd.journalEntries.list',
    'conductor.qbd.journalEntries.retrieve',
    'conductor.qbd.journalEntries.setCustomFields',
    'conductor.qbd.journalEntries.update',
    'conductor.qbd.journalEntries.void',
    'conductor.qbd.nonInventoryItems.count',
    'conductor.qbd.nonInventoryItems.create',
    'conductor.qbd.nonInventoryItems.list',
    'conductor.qbd.nonInventoryItems.retrieve',
    'conductor.qbd.nonInventoryItems.setCustomFields',
    'conductor.qbd.nonInventoryItems.update',
    'conductor.qbd.otherChargeItems.count',
    'conductor.qbd.otherChargeItems.create',
    'conductor.qbd.otherChargeItems.list',
    'conductor.qbd.otherChargeItems.retrieve',
    'conductor.qbd.otherChargeItems.setCustomFields',
    'conductor.qbd.otherChargeItems.update',
    'conductor.qbd.otherNames.count',
    'conductor.qbd.otherNames.create',
    'conductor.qbd.otherNames.list',
    'conductor.qbd.otherNames.retrieve',
    'conductor.qbd.otherNames.setCustomFields',
    'conductor.qbd.otherNames.update',
    'conductor.qbd.paymentMethods.count',
    'conductor.qbd.paymentMethods.create',
    'conductor.qbd.paymentMethods.list',
    'conductor.qbd.paymentMethods.retrieve',
    'conductor.qbd.paymentsToDeposit.count',
    'conductor.qbd.paymentsToDeposit.list',
    'conductor.qbd.payrollWageItems.count',
    'conductor.qbd.payrollWageItems.create',
    'conductor.qbd.payrollWageItems.list',
    'conductor.qbd.payrollWageItems.retrieve',
    'conductor.qbd.preferences.retrieve',
    'conductor.qbd.priceLevels.count',
    'conductor.qbd.priceLevels.create',
    'conductor.qbd.priceLevels.list',
    'conductor.qbd.priceLevels.retrieve',
    'conductor.qbd.priceLevels.update',
    'conductor.qbd.purchaseOrders.count',
    'conductor.qbd.purchaseOrders.create',
    'conductor.qbd.purchaseOrders.delete',
    'conductor.qbd.purchaseOrders.list',
    'conductor.qbd.purchaseOrders.retrieve',
    'conductor.qbd.purchaseOrders.setCustomFields',
    'conductor.qbd.purchaseOrders.update',
    'conductor.qbd.receivePayments.count',
    'conductor.qbd.receivePayments.create',
    'conductor.qbd.receivePayments.delete',
    'conductor.qbd.receivePayments.list',
    'conductor.qbd.receivePayments.retrieve',
    'conductor.qbd.receivePayments.setCustomFields',
    'conductor.qbd.receivePayments.update',
    'conductor.qbd.reports.aging',
    'conductor.qbd.reports.budgetSummary',
    'conductor.qbd.reports.customDetail',
    'conductor.qbd.reports.customSummary',
    'conductor.qbd.reports.generalDetail',
    'conductor.qbd.reports.generalSummary',
    'conductor.qbd.reports.job',
    'conductor.qbd.reports.payrollDetail',
    'conductor.qbd.reports.payrollSummary',
    'conductor.qbd.reports.time',
    'conductor.qbd.salesOrders.count',
    'conductor.qbd.salesOrders.create',
    'conductor.qbd.salesOrders.delete',
    'conductor.qbd.salesOrders.list',
    'conductor.qbd.salesOrders.retrieve',
    'conductor.qbd.salesOrders.setCustomFields',
    'conductor.qbd.salesOrders.update',
    'conductor.qbd.salesReceipts.count',
    'conductor.qbd.salesReceipts.create',
    'conductor.qbd.salesReceipts.delete',
    'conductor.qbd.salesReceipts.list',
    'conductor.qbd.salesReceipts.retrieve',
    'conductor.qbd.salesReceipts.setCustomFields',
    'conductor.qbd.salesReceipts.update',
    'conductor.qbd.salesReceipts.void',
    'conductor.qbd.salesRepresentatives.count',
    'conductor.qbd.salesRepresentatives.create',
    'conductor.qbd.salesRepresentatives.list',
    'conductor.qbd.salesRepresentatives.retrieve',
    'conductor.qbd.salesRepresentatives.update',
    'conductor.qbd.salesTaxCodes.count',
    'conductor.qbd.salesTaxCodes.create',
    'conductor.qbd.salesTaxCodes.list',
    'conductor.qbd.salesTaxCodes.retrieve',
    'conductor.qbd.salesTaxCodes.update',
    'conductor.qbd.salesTaxGroupItems.count',
    'conductor.qbd.salesTaxGroupItems.create',
    'conductor.qbd.salesTaxGroupItems.list',
    'conductor.qbd.salesTaxGroupItems.retrieve',
    'conductor.qbd.salesTaxGroupItems.setCustomFields',
    'conductor.qbd.salesTaxGroupItems.update',
    'conductor.qbd.salesTaxItems.count',
    'conductor.qbd.salesTaxItems.create',
    'conductor.qbd.salesTaxItems.list',
    'conductor.qbd.salesTaxItems.retrieve',
    'conductor.qbd.salesTaxItems.setCustomFields',
    'conductor.qbd.salesTaxItems.update',
    'conductor.qbd.salesTaxPaymentChecks.count',
    'conductor.qbd.salesTaxPaymentChecks.create',
    'conductor.qbd.salesTaxPaymentChecks.delete',
    'conductor.qbd.salesTaxPaymentChecks.list',
    'conductor.qbd.salesTaxPaymentChecks.retrieve',
    'conductor.qbd.salesTaxPaymentChecks.setCustomFields',
    'conductor.qbd.salesTaxPaymentChecks.update',
    'conductor.qbd.serviceItems.count',
    'conductor.qbd.serviceItems.create',
    'conductor.qbd.serviceItems.list',
    'conductor.qbd.serviceItems.retrieve',
    'conductor.qbd.serviceItems.setCustomFields',
    'conductor.qbd.serviceItems.update',
    'conductor.qbd.shippingMethods.count',
    'conductor.qbd.shippingMethods.create',
    'conductor.qbd.shippingMethods.list',
    'conductor.qbd.shippingMethods.retrieve',
    'conductor.qbd.standardTerms.count',
    'conductor.qbd.standardTerms.create',
    'conductor.qbd.standardTerms.list',
    'conductor.qbd.standardTerms.retrieve',
    'conductor.qbd.subtotalItems.count',
    'conductor.qbd.subtotalItems.create',
    'conductor.qbd.subtotalItems.list',
    'conductor.qbd.subtotalItems.retrieve',
    'conductor.qbd.subtotalItems.setCustomFields',
    'conductor.qbd.subtotalItems.update',
    'conductor.qbd.templates.count',
    'conductor.qbd.templates.list',
    'conductor.qbd.timeTrackingActivities.count',
    'conductor.qbd.timeTrackingActivities.create',
    'conductor.qbd.timeTrackingActivities.delete',
    'conductor.qbd.timeTrackingActivities.list',
    'conductor.qbd.timeTrackingActivities.retrieve',
    'conductor.qbd.timeTrackingActivities.update',
    'conductor.qbd.transactions.count',
    'conductor.qbd.transactions.list',
    'conductor.qbd.transactions.retrieve',
    'conductor.qbd.transfers.count',
    'conductor.qbd.transfers.create',
    'conductor.qbd.transfers.list',
    'conductor.qbd.transfers.retrieve',
    'conductor.qbd.transfers.update',
    'conductor.qbd.unitOfMeasureSets.count',
    'conductor.qbd.unitOfMeasureSets.create',
    'conductor.qbd.unitOfMeasureSets.list',
    'conductor.qbd.unitOfMeasureSets.retrieve',
    'conductor.qbd.vendorCredits.count',
    'conductor.qbd.vendorCredits.create',
    'conductor.qbd.vendorCredits.delete',
    'conductor.qbd.vendorCredits.list',
    'conductor.qbd.vendorCredits.retrieve',
    'conductor.qbd.vendorCredits.setCustomFields',
    'conductor.qbd.vendorCredits.update',
    'conductor.qbd.vendorCredits.void',
    'conductor.qbd.vendors.count',
    'conductor.qbd.vendors.create',
    'conductor.qbd.vendors.list',
    'conductor.qbd.vendors.retrieve',
    'conductor.qbd.vendors.setCustomFields',
    'conductor.qbd.vendors.update',
  ],
  { threshold: 1, shouldSort: true },
);

function getMethodSuggestions(fullyQualifiedMethodName: string): string[] {
  return fuse
    .search(fullyQualifiedMethodName)
    .map(({ item }) => item)
    .slice(0, 5);
}

const proxyToObj = new WeakMap<any, any>();
const objToProxy = new WeakMap<any, any>();

type ClientProxyConfig = {
  path: string[];
  isBelievedBad?: boolean;
};

function makeSdkProxy<T extends object>(obj: T, { path, isBelievedBad = false }: ClientProxyConfig): T {
  let proxy: T = objToProxy.get(obj);

  if (!proxy) {
    proxy = new Proxy(obj, {
      get(target, prop, receiver) {
        const propPath = [...path, String(prop)];
        const value = Reflect.get(target, prop, receiver);

        if (isBelievedBad || (!(prop in target) && value === undefined)) {
          // If we're accessing a path that doesn't exist, it will probably eventually error.
          // Let's proxy it and mark it bad so that we can control the error message.
          // We proxy an empty class so that an invocation or construction attempt is possible.
          return makeSdkProxy(class {}, { path: propPath, isBelievedBad: true });
        }

        if (value !== null && (typeof value === 'object' || typeof value === 'function')) {
          return makeSdkProxy(value, { path: propPath, isBelievedBad });
        }

        return value;
      },

      apply(target, thisArg, args) {
        if (isBelievedBad || typeof target !== 'function') {
          const fullyQualifiedMethodName = path.join('.');
          const suggestions = getMethodSuggestions(fullyQualifiedMethodName);
          throw new Error(
            `${fullyQualifiedMethodName} is not a function. Did you mean: ${suggestions.join(', ')}`,
          );
        }

        return Reflect.apply(target, proxyToObj.get(thisArg) ?? thisArg, args);
      },

      construct(target, args, newTarget) {
        if (isBelievedBad || typeof target !== 'function') {
          const fullyQualifiedMethodName = path.join('.');
          const suggestions = getMethodSuggestions(fullyQualifiedMethodName);
          throw new Error(
            `${fullyQualifiedMethodName} is not a constructor. Did you mean: ${suggestions.join(', ')}`,
          );
        }

        return Reflect.construct(target, args, newTarget);
      },
    });

    objToProxy.set(obj, proxy);
    proxyToObj.set(proxy, obj);
  }

  return proxy;
}

function parseError(code: string, error: unknown): string | undefined {
  if (!(error instanceof Error)) return;
  const cause = error.cause instanceof Error ? `: ${error.cause.message}` : '';
  const message = error.name ? `${error.name}: ${error.message}${cause}` : `${error.message}${cause}`;
  try {
    // Deno uses V8; the first "<anonymous>:LINE:COLUMN" is the top of stack.
    const lineNumber = error.stack?.match(/<anonymous>:([0-9]+):[0-9]+/)?.[1];
    // -1 for the zero-based indexing
    const line =
      lineNumber &&
      code
        .split('\n')
        .at(parseInt(lineNumber, 10) - 1)
        ?.trim();
    return line ? `${message}\n  at line ${lineNumber}\n    ${line}` : message;
  } catch {
    return message;
  }
}

const fetch = async (req: Request): Promise<Response> => {
  const { opts, code } = (await req.json()) as { opts: ClientOptions; code: string };

  const runFunctionSource = code ? getRunFunctionSource(code) : null;
  if (!runFunctionSource) {
    const message =
      code ?
        'The code is missing a top-level `run` function.'
      : 'The code argument is missing. Provide one containing a top-level `run` function.';
    return Response.json(
      {
        is_error: true,
        result: `${message} Write code within this template:\n\n\`\`\`\nasync function run(conductor) {\n  // Fill this out\n}\n\`\`\``,
        log_lines: [],
        err_lines: [],
      } satisfies WorkerOutput,
      { status: 400, statusText: 'Code execution error' },
    );
  }

  const diagnostics = getTSDiagnostics(code);
  if (diagnostics.length > 0) {
    return Response.json(
      {
        is_error: true,
        result: `The code contains TypeScript diagnostics:\n${diagnostics.join('\n')}`,
        log_lines: [],
        err_lines: [],
      } satisfies WorkerOutput,
      { status: 400, statusText: 'Code execution error' },
    );
  }

  const conductor = new Conductor({
    ...opts,
  });
  // Conductor patch: one line per API error for the model, plus a next step for a few codes.
  formatErrorsForAgents(conductor);

  const log_lines: string[] = [];
  const err_lines: string[] = [];
  const originalConsole = globalThis.console;
  globalThis.console = {
    ...originalConsole,
    log: (...args: unknown[]) => {
      log_lines.push(util.format(...args));
    },
    error: (...args: unknown[]) => {
      err_lines.push(util.format(...args));
    },
  };
  try {
    let run_ = async (conductor: any) => {};
    run_ = (await tseval(`${code}\nexport default run;`)).default;
    const result = await run_(makeSdkProxy(conductor, { path: ['conductor'] }));
    return Response.json({
      is_error: false,
      result,
      log_lines,
      err_lines,
    } satisfies WorkerOutput);
  } catch (e) {
    return Response.json(
      {
        is_error: true,
        result: parseError(code, e),
        log_lines,
        err_lines,
      } satisfies WorkerOutput,
      { status: 400, statusText: 'Code execution error' },
    );
  } finally {
    globalThis.console = originalConsole;
  }
};

export default { fetch };
