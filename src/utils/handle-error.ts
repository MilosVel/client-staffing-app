import type { AxiosError } from 'axios';

type ErrorDetailItem = {
  type: string;
  loc: string[];
  msg: string;
  input?: Record<string, unknown>;
};

type ErrorDetails = {
  detail: string | ErrorDetailItem;
};

export function handleError(err: Error) {
  const detail = ((err as AxiosError)?.response?.data as ErrorDetails)?.detail;

  if (typeof detail === 'string') {
    return detail;
  }

  if (Array.isArray(detail)) {
    return detail.map((item: ErrorDetailItem) => item?.msg)?.join('. ');
  }

  return 'Something went wrong!';
}

export function checkIsNetworkError(err: Error | null) {
  const error = err as AxiosError;

  return error?.message === 'Network Error' || error?.code === 'ERR_NETWORK';
}

export function checkIsServerError(err: Error | null) {
  const error = err as AxiosError;

  return error?.response?.status === 500;
}

export function checkIsUnauthorised(err: Error | null) {
  const error = err as AxiosError;

  return error?.response?.status === 401;
}
