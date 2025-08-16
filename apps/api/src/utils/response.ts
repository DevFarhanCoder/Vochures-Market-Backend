export const ok = (data: any = {}, meta: any = {}) => ({ success: true, data, meta });
export const fail = (message: string, code = 'BAD_REQUEST', details: any = {}) => ({
  success: false, error: { message, code, details }
});
