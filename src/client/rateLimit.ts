import { TimeCampRateLimit } from '../types';

type HeaderReader = Pick<Headers, 'get'>;

const RATE_LIMIT_HEADER_NAMES: Record<keyof TimeCampRateLimit, string> = {
  remainingHour: 'X-RateLimit-Remaining-Hour',
  limitHour: 'X-RateLimit-Limit-Hour',
  remainingMinute: 'X-RateLimit-Remaining-Minute',
  limitMinute: 'X-RateLimit-Limit-Minute',
};

const readNonNegativeInteger = (headers: HeaderReader, headerName: string): number | undefined => {
  const value = headers.get(headerName)?.trim();
  if (!value || !/^\d+$/.test(value)) return undefined;
  return Number(value);
};

/**
 * Reads the TimeCamp API rate limit headers. Returns undefined when the response has none of them.
 */
export function parseTimeCampRateLimit(headers: HeaderReader | null | undefined): TimeCampRateLimit | undefined {
  if (!headers || typeof headers.get !== 'function') return undefined;

  const rateLimit: TimeCampRateLimit = {};
  for (const [field, headerName] of Object.entries(RATE_LIMIT_HEADER_NAMES) as Array<[keyof TimeCampRateLimit, string]>) {
    const value = readNonNegativeInteger(headers, headerName);
    if (value !== undefined) rateLimit[field] = value;
  }

  return Object.keys(rateLimit).length > 0 ? rateLimit : undefined;
}
