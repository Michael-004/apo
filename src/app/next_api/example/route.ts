import CrudOperations from '@/lib/crud-operations';
import { createSuccessResponse, createErrorResponse } from '@/lib/create-response';
import { requestMiddleware, parseQueryParams, validateRequestBody } from "@/lib/api-utils";


export const GET = requestMiddleware(async (request) => {
  const { limit, offset, search } = parseQueryParams(request);

  const examplesCrud = new CrudOperations("examples");
  const filters: Record<string, any> = {};
  if (search) {

    filters.name = search; 
  }
  const data = await examplesCrud.findMany(filters, { limit, offset });
  return createSuccessResponse(data);
});

export const POST = requestMiddleware(async (request) => {
  const body = await validateRequestBody(request);

  if (!body.name) {
    return createErrorResponse({
      errorMessage: "Name is required",
      status: 400,
    });
  }
  const examplesCrud = new CrudOperations("examples");
  const data = await examplesCrud.create({ ...body });
  return createSuccessResponse(data, 201);
});

export const PUT = requestMiddleware(async (request) => {
  const { id } = parseQueryParams(request);

  if (!id) {
    return createErrorResponse({
      errorMessage: "Name is required",
      status: 400,
    });
  }
  const body = await validateRequestBody(request);
  const examplesCrud = new CrudOperations("examples");
  // Check if record exists
  const existing = await examplesCrud.findById(id);
  if (!existing) {
    return createErrorResponse({
      errorMessage: "Record not found",
      status: 400,
    });
  }
  const data = await examplesCrud.update(id, body);
  return createSuccessResponse(data);
});

// DELETE request - delete data
export const DELETE = requestMiddleware(async (request) => {
  const { id } = parseQueryParams(request);
  if (!id) {
    return createErrorResponse({
      errorMessage: "ID parameter is required",
      status: 400,
    });
  }
  const examplesCrud = new CrudOperations("examples");
  // Check if record exists
  const existing = await examplesCrud.findById(id);
  if (!existing) {
    return createErrorResponse({
      errorMessage: "Record not found",
      status: 400,
    });
  }
  const data = await examplesCrud.delete(id);
  return createSuccessResponse(data);
});
