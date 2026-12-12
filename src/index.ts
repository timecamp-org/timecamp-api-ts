// Main API client
export { TimeCampAPI } from './TimeCampAPI';

// Types
export * from './types';

// Resources (for advanced usage / extension)
export {
  UserResource,
  TimerResource,
  CustomFieldsResource,
  UsersResource,
  TasksResource,
  TimeEntriesResource,
  InvoicesResource,
  ClientsResource,
} from './resources';
export type { ResourceCustomFieldsAPI, CreateCustomFieldPayload, UpdateCustomFieldPayload } from './resources';

// HTTP Client (for advanced usage)
export { HttpClient, TimeCampAPIError, parseTimeCampRateLimit } from './client';
export type { MakeRequestOptions, HttpClientConfig } from './client';

// Utilities
export { formatTimeCampDate } from './utils';

// Task filters
export { prepareTasksArray } from './taskFilters';
