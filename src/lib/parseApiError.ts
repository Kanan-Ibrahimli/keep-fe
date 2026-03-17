import axios from 'axios';

type ApiErrorBody = {
  success?: boolean;
  message?: string;
  error?: {
    code?: string;
    message?: string;
    details?: unknown;
  };
};

export function getApiErrorMessage(err: unknown): string {
  if (!axios.isAxiosError(err)) {
    return err instanceof Error ? err.message : 'Unexpected error';
  }

  const data = err.response?.data as ApiErrorBody | undefined;

  const msg = data?.error?.message || data?.message;

  if (msg) return msg;

  if (err.response?.status) return `Request failed (${err.response.status})`;
  return 'Network error';
}
