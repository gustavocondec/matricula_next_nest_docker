const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

type RequestOptions = Omit<RequestInit, 'body'> & {
  body?: unknown;
};

async function request<T>(
  endpoint: string,
  options: RequestOptions = {},
): Promise<T> {
  const { body, headers, ...rest } = options;

  const finalHeaders = new Headers(headers);

  let resolvedBody: BodyInit | null | undefined;
  if (
    body instanceof FormData ||
    body instanceof URLSearchParams ||
    body instanceof Blob
  ) {
    resolvedBody = body;
  } else if (typeof body === 'string') {
    resolvedBody = body;
  } else if (body === undefined) {
    resolvedBody = undefined;
  } else if (body === null) {
    resolvedBody = null;
  } else {
    resolvedBody = JSON.stringify(body);
  }

  if (
    !finalHeaders.has('Content-Type') &&
    resolvedBody !== undefined &&
    !(resolvedBody instanceof FormData)
  ) {
    finalHeaders.set('Content-Type', 'application/json');
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...rest,
    headers: finalHeaders,
    body: resolvedBody,
  });

  let payload: unknown;
  const contentType = response.headers.get('Content-Type');
  const shouldParseJson = contentType?.includes('application/json');

  if (shouldParseJson) {
    payload = await response.json();
  } else {
    payload = await response.text();
  }

  if (!response.ok) {
    const message =
      typeof payload === 'object' && payload !== null && 'message' in payload
        ? String((payload as { message: unknown }).message)
        : `Error ${response.status}`;
    throw new Error(message);
  }

  return payload as T;
}

export const httpClient = {
  get: <T>(endpoint: string) => request<T>(endpoint, { method: 'GET' }),
  post: <T>(endpoint: string, body: unknown) =>
    request<T>(endpoint, { method: 'POST', body }),
  put: <T>(endpoint: string, body: unknown) =>
    request<T>(endpoint, { method: 'PUT', body }),
  delete: <T>(endpoint: string) => request<T>(endpoint, { method: 'DELETE' }),
};
