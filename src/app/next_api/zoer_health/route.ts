import { createSuccessResponse } from '@/lib/create-response';
import { requestMiddleware } from "@/lib/api-utils";

export const GET = requestMiddleware(async () => {
  return createSuccessResponse({ status: 'ok' });
});
