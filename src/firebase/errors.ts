export type SecurityRuleContext = {
  path: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  requestResourceData?: any;
};

export class FirestorePermissionError extends Error {
  public readonly context: SecurityRuleContext;
  public readonly cause: any;

  constructor(context: SecurityRuleContext, options?: ErrorOptions) {
    const { path, operation } = context;
    const message = `FirestorePermissionError: Insufficient permissions for ${operation} operation on path ${path}`;
    super(message, options);
    this.name = 'FirestorePermissionError';
    this.context = context;
    if (options?.cause) {
      this.cause = options.cause;
    }
  }
}
