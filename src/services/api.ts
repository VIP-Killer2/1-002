
import { config } from '../config';

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  if (!config.apiUrl) {
    throw new ApiError(
      'Сервер ще не підключений. Спробуйте пізніше.',
      503
    );
  }

  const response = await fetch(
    `${config.apiUrl.replace(/\/$/, '')}${path}`,
    {
      ...options,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      }
    }
  );

  if (!response.ok) {
    const message = await response.text();

    throw new ApiError(
      message || 'Помилка запиту до сервера.',
      response.status
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export const api = {
  get<T>(path: string) {
    return request<T>(path);
  },

  post<T>(path: string, data?: unknown) {
    return request<T>(path, {
      method: 'POST',
      body: JSON.stringify(data ?? {})
    });
  },

  patch<T>(path: string, data?: unknown) {
    return request<T>(path, {
      method: 'PATCH',
      body: JSON.stringify(data ?? {})
    });
  },

  delete<T>(path: string) {
    return request<T>(path, {
      method: 'DELETE'
    });
  }
};
