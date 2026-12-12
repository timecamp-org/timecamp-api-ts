export interface TimeCampUser {
  user_id: string;
  email: string;
  register_time: string;
  display_name: string;
  synch_time: string;
  root_group_id: string;
}

export interface TimeCampGroupUser {
  group_id?: string;
  user_id?: string | number;
  id?: string | number;
  email?: string;
  display_name?: string;
  [key: string]: unknown;
}

export type TimeCampGroupUsersResponse = TimeCampGroupUser[];

export interface TimeCampAPIConfig {
  baseURL?: string;
  timeout?: number;
  clientName?: string;
  /** Used for every request instead of the global fetch, for example to count, pause or proxy requests. */
  fetch?: typeof fetch;
}

/** Values of the X-RateLimit-* response headers. A field is missing when TimeCamp did not send its header. */
export interface TimeCampRateLimit {
  remainingHour?: number;
  limitHour?: number;
  remainingMinute?: number;
  limitMinute?: number;
}

export interface TimeCampAPIResponse<T> {
  data: T;
  status: number;
}

export interface TimerStartRequest {
  task_id?: number;
  started_at?: string; // Format: "2021-03-05 08:54:12"
}

export interface TimerStopRequest {
  stopped_at?: string; // Format: "2021-03-05 09:54:12"
}

export interface TimerActionRequest {
  action: 'status' | 'start' | 'stop';
  task_id?: number;
  started_at?: string;
  stopped_at?: string;
  service?: string;
}

export interface TimerEntry {
  id: number;
  task_id: number;
  user_id: number;
  name: string;
  note: string;
  start_time: string;
  end_time: string | null;
  duration: number;
  locked: boolean;
  billable: boolean;
  invoiced: boolean;
  approved: boolean;
}

export interface TimerStatusRunning {
  isTimerRunning: true;
  elapsed: number; // in seconds
  entry_id: string; // can be converted to number
  timer_id: string; // can be converted to number
  start_time: string; //format like '2025-11-16 19:06:00'
  browser_plugin_button_hash: string;
  note: string;
  task_id?: string; // can be converted to number
  name?: string; // task name if available
  external_task_id?: string;
  billable?: number; // 0 or 1
}

export interface TimerStatusStopped {
  isTimerRunning: false;
  elapsed: number;
}

export type TimerStatusResponse = TimerStatusRunning | TimerStatusStopped;

export interface TimerStartResponse {
  new_timer_id: number;
  entry_id: number;
  name: string;
  external_task_id: false | string;
  note: string | null;
}

export interface TimerStopResponse {
  elapsed: number;
  entry_id: string;
  entry_time: number;
}

export interface TimeCampTask {
  task_id: number;
  parent_id: number;
  assigned_by?: number;
  name: string;
  external_task_id?: string;
  external_parent_id?: string;
  task_key?: string | null;
  level: number;
  archived: number;
  keywords?: string;
  budgeted?: number;
  budget_unit: string;
  root_group_id?: number;
  billable: number;
  note?: string;
  public_hash?: string | null;
  add_date?: string;
  modify_time?: string;
  color?: string;
  user_access_type: number;
  users?: {
    [userId: string]: {
      user_id: number;
      role_id: number;
    };
  };
  groups?: string[];
  roles?: string[];
  perms?: {
    [permId: string]: number;
  };
  // Additional fields
  canTrackTime?: boolean;
  [key: string]: any;
}

export interface TimeCampTaskPickerItem {
  taskId: number;
  name: string;
  parentId: number;
  level: number;
  note?: string; // task description if set
  rootGroupId: number;
  archived: number;
  billable: boolean;
  color?: string; // example: '#000000'
  hasChildren: boolean;
  disabled: boolean;
  disableReason?: string;
  isMatched: boolean;
}

export interface TimeCampTaskFavoritesMeta {
  favourites?: {
    limit: number;
  };
  [key: string]: any;
}

export interface TimeCampTaskFavoritesResponse {
  data: {
    favourites: TimeCampTaskPickerItem[];
    suggested: TimeCampTaskPickerItem[];
  };
  message: string;
  meta: TimeCampTaskFavoritesMeta;
}

export interface TimeCampTaskFavoriteMutationResponse {
  data?: {
    taskId?: number;
    [key: string]: any;
  };
  message: string;
  meta?: Record<string, any>;
}

export interface GetActiveUserTasksOptions {
  user?: string;
  includeFullBreadcrumb?: boolean;
}

export interface TimeCampRawTask {
  task_id: string;
  parent_id: string;
  assigned_by?: string;
  name: string;
  external_task_id?: string;
  external_parent_id?: string;
  task_key?: string | null;
  level: string;
  archived: string;
  keywords?: string;
  budgeted?: string;
  budget_unit: string;
  root_group_id?: string;
  billable: string;
  note?: string;
  public_hash?: string | null;
  add_date?: string;
  modify_time?: string;
  color?: string;
  user_access_type: string;
  tags?: string;
  users?: Record<string, { user_id: number; role_id: number }>;
  groups?: string[];
  roles?: string[];
  perms?: Record<string, number>;
  canTrackTime?: boolean;
  [key: string]: any;
}

export interface TimeCampTasksResponse {
  [key: string]: TimeCampTask;
}

export interface TasksAPIResponse {
  success: boolean;
  data?: TimeCampTask[];
  message?: string;
  error?: string;
}

export interface TimeCampTimeEntry {
  id: number;
  duration: number;
  user_id: string;
  user_name: string;
  task_id: number;
  task_note?: string;
  last_modify: string;
  date: string;
  start_time: string;
  end_time: string;
  locked: string;
  name: string;
  addons_external_id: string;
  billable: number;
  invoiceId: string;
  color: string;
  description: string;
  tags: TimeCampTag[];
  hasEntryLocationHistory: boolean;
  total_cost?: number;
  total_income?: number;
  rate_income?: number;
}

export interface TimeCampTag {
  tagListName: string;
  tagListId: string;
  tagId: string;
  name: string;
  mandatory: string;
}

export interface TimeCampTimeEntriesRequest {
  user_ids?: string;
  task_ids?: string;
  date_from: string;
  date_to: string;
  include_rates?: boolean;
}

export interface TimeCampCreateTimeEntryRequest {
  date: string;
  duration: number; // in seconds
  task_id?: number;
  description?: string;
  start_time: string;
  end_time: string;
  user_id?: number; //todo: only in create time entry
  billable?: boolean;
  tags?: Array<{ tagId: number }>;
}

export interface TimeCampCreateTimeEntryResponse {
  success: boolean;
  id?: string;
  message: string;
}

// Custom Fields (v3) types
export type TimeCampCustomFieldResourceType = 'user' | 'task' | 'entry';

export interface TimeCampCustomFieldTemplate {
  id: number;
  name: string;
  resourceType: TimeCampCustomFieldResourceType;
  required: boolean;
  status: number;
  fieldType: string;
  defaultValue: string | null;
  fieldOptions: Record<string, any>[] | null;
}

export interface TimeCampCustomFieldAssignment {
  id: number;
  resourceId: number;
  resourceType: TimeCampCustomFieldResourceType;
  required: boolean;
  value: string;
  fieldType: string;
  startDate: string;
  endDate: string | null;
  createdBy: number;
  createdAt: string;
  updatedAt: string;
}

export interface TimeCampCustomFieldValueSummary {
  templateId: number;
  name: string;
  resourceType: TimeCampCustomFieldResourceType;
  required: boolean;
  fieldType: string;
  defaultValue: string | null;
  value: string;
}

export interface TimeCampCustomFieldTemplatesResponse {
  data: TimeCampCustomFieldTemplate[];
}

export interface TimeCampCustomFieldAssignmentResponse {
  data: TimeCampCustomFieldAssignment;
}

export interface TimeCampCustomFieldValuesResponse {
  data: TimeCampCustomFieldValueSummary[];
}

export type TimeCampUsersMapResponse = Record<string, any>;

export interface TimeCampUserInviteRequest {
  email: string;
  name?: string;
  group_id?: number;
}

export interface TimeCampUserInviteResponse {
  statuses: {
    [email: string]: {
      status: string; // e.g., "Invite", "Already exists", etc.
    };
  };
  user_id: string; // Resolved after invite, regardless of display name update
}

export interface TimeCampCreateTaskRequest {
  /** Task name (required) */
  name: string;
  /** Task parent ID */
  parent_id?: number;
  /** External task ID (e.g., ID from integration like Xero) */
  external_task_id?: string;
  /** External parent task ID (e.g., ID from integration like Xero) */
  external_parent_id?: string;
  /** Task budget value (defined in the unit specified by budget_unit) */
  budgeted?: number;
  /** Task description/note */
  note?: string;
  /** Is task archived (0 = active, 1 = archived) */
  archived?: 0 | 1;
  /** Is task billable (0 = non-billable, 1 = billable) */
  billable?: 0 | 1;
  /** Budget unit: 'hours' for time, 'fee' for fixed price, empty string for no budget */
  budget_unit?: 'hours' | 'fee' | '';
  /** Comma-separated user IDs to add to task (e.g., "22,521,2,25") */
  user_ids?: string;
  /** Role ID to assign to users if user_ids is provided */
  role?: number;
  /** Task keywords (comma-separated, e.g., "IT, R&D") */
  keywords?: string;
  /** @deprecated Use keywords instead. Comma-separated tag names */
  tags?: string;
}

export interface TimeCampCreateTaskResponseData {
  task_id: number;
  parent_id: number;
  name: string;
  external_task_id: string | null;
  external_parent_id: string | null;
  level: number;
  add_date: string;
  archived: number;
  color: string;
  tags: string;
  budgeted: number;
  checked_date: string | null;
  root_group_id: number;
  assigned_to: number | null;
  assigned_by: number;
  due_date: string | null;
  note: string | null;
  context: string | null;
  folder: string | null;
  repeat: string | null;
  billable: number;
  budget_unit: string;
  public_hash: string | null;
  modify_time: string | null;
  task_key: string | null;
  keywords: string;
}

export interface TimeCampCreateTaskResponse {
  [taskId: string]: TimeCampCreateTaskResponseData;
}

export interface TimeCampUpdateTaskRequest {
  /** Task ID to update (required) */
  task_id: number;
  /** Task name */
  name?: string;
  /** Task parent ID */
  parent_id?: number;
  /** External task ID (e.g., ID from integration like Xero) */
  external_task_id?: string;
  /** External parent task ID (e.g., ID from integration like Xero) */
  external_parent_id?: string;
  /** Task budget value (defined in the unit specified by budget_unit) */
  budgeted?: number;
  /** Task description/note */
  note?: string;
  /** Is task archived (0 = active, 1 = archived) */
  archived?: 0 | 1;
  /** Is task billable (0 = non-billable, 1 = billable) */
  billable?: 0 | 1;
  /** Budget unit: 'hours' for time, 'fee' for fixed price, empty string for no budget */
  budget_unit?: 'hours' | 'fee' | '';
  /** Comma-separated user IDs to update role in task (e.g., "22,521,2,25") */
  user_ids?: string;
  /** Role ID to assign to users if user_ids is provided */
  role?: number;
  /** Task keywords (comma-separated, e.g., "IT, R&D") */
  keywords?: string;
  /** @deprecated Use keywords instead. Comma-separated tag names */
  tags?: string;
}

// Tags types
export interface TimeCampTagItem {
  id: number;
  name: string;
  archived: number;
  tagListId?: number;
  hasGroupRestrictions?: number;
}

export interface TimeCampTagList {
  id: number;
  name: string;
  archived: number;
}

export interface TimeCampTagListWithTags extends TimeCampTagList {
  tags: {
    [tagId: string]: TimeCampTagItem;
  };
}

export interface TimeCampTagListsResponse {
  [tagListId: string]: TimeCampTagList;
}

export interface TimeCampCreateTagRequest {
  list: number;
  name: string;
}

export interface TimeCampUpdateTagRequest {
  name?: string;
  archived?: 0 | 1;
}

export interface TimeCampCreateTagListRequest {
  name: string;
}

export interface TimeCampUpdateTagListRequest {
  name?: string;
  archived?: 0 | 1;
}

export interface TimeCampGetTagListsOptions {
  task_id?: number;
  archived?: 0 | 1;
  tags?: 0 | 1;
  exclude_empty_tag_lists?: 0 | 1;
  use_restrictions?: 0 | 1;
}

export interface TimeCampEntryTagsResponse {
  [entryId: string]: TimeCampTag[];
}

// Billing Rates types
export interface TimeCampBillingRate {
  rateId: number;
  rateTypeId: number;
  value: string;
  refType: string;
  addDate: string;
  refId: string;
}

export interface TimeCampSetRateRequest {
  rateTypeId: number;
  value: number;
  addDate?: string;
}

export interface TimeCampBillingRatesResponse {
  [resourceId: string]: TimeCampBillingRate[];
}

export interface TimeCampRateType {
  rateTypeId: number;
  name: string;
  isCost: boolean;
}

// Groups types
export interface TimeCampGroup {
  group_id: number;
  name: string;
  parent_id: number;
  admin_id?: number;
  root_group_id?: number;
}

export interface TimeCampCreateGroupRequest {
  name: string;
  parent_id?: number;
}

export interface TimeCampUpdateGroupRequest {
  group_id: number;
  name?: string;
  parent_id?: number;
}

export interface TimeCampGroupsResponse {
  group_id: number;
  name: string;
  parent_id: number;
}

// Invoice types
export interface TimeCampInvoiceEntry {
  invoiceId: number;
  invoiceEntryId: number;
  description: string;
  type: number;
  quantity: number;
  duration: number;
  unitCost: number;
  taxId: number;
  name: string;
  subTotal?: number;
  ttEntriesIds?: number[];
}

export interface TimeCampInvoice {
  invoiceId: number;
  clientId: number;
  invoiceNumber: string;
  description: string;
  issueDate: string;
  dueDate: string;
  editDate: string;
  status: number;
  sentDate: string;
  viewedDate: string;
  addDate: string;
  paidDate: string;
  noteToClient: string;
  pass: string;
  poNumber: string;
  userId: number;
  currencyId: number;
  rootGroupId: string;
  publicHash: string;
  storedFileId: number | null;
  quote: boolean;
  entries: TimeCampInvoiceEntry[];
}

export type TimeCampInvoicesResponse = Record<string, TimeCampInvoice>;

export interface TimeCampCreateInvoiceEntryRequest {
  invoiceId: number;
  invoiceEntryId: number;
  description: string;
  type: number;
  duration: number;
  quantity: number;
  unitCost: number;
  taxId: number;
  name: string;
  subTotal: number;
  ttEntriesIds?: number[];
}

export interface TimeCampCreateInvoiceRequest {
  invoiceId?: number;
  clientId: number;
  description?: string;
  issueDate: string;
  editDate?: string;
  total?: number;
  status?: number;
  sentDate?: string;
  viewedDate?: string;
  addDate?: string;
  dueDate?: string;
  paidDate?: string;
  noteToClient?: string;
  pass?: string;
  poNumber?: string;
  externalService?: string;
  externalId?: string;
  userId?: number;
  currencyId?: number;
  rootGroupId?: number;
  entries: TimeCampCreateInvoiceEntryRequest[];
  quote?: boolean;
  publicHash?: string;
  hasExpenses?: boolean;
  expensesTotal?: number;
  textStatus?: string;
  invoiceNumber?: string;
}

export interface TimeCampUpdateInvoiceRequest {
  invoiceId: number;
  clientId?: number;
  description?: string;
  issueDate?: string;
  editDate?: string;
  total?: number;
  status?: number;
  sentDate?: string;
  viewedDate?: string;
  addDate?: string;
  dueDate?: string;
  paidDate?: string;
  noteToClient?: string;
  pass?: string;
  poNumber?: string;
  externalService?: string;
  externalId?: string;
  userId?: number;
  currencyId?: number;
  rootGroupId?: number;
  entries?: TimeCampCreateInvoiceEntryRequest[];
  quote?: boolean;
  publicHash?: string;
  hasExpenses?: boolean;
  expensesTotal?: number;
  textStatus?: string;
  invoiceNumber?: string;
}

// Client types
export interface TimeCampClient {
  clientId: number;
  firstName: string;
  lastName: string;
  organizationName: string;
  address: string;
  currencyId: number;
  email: string;
  rootGroupId: number;
  addedBy: number;
  added: string;
}

export type TimeCampClientsResponse = Record<string, TimeCampClient>;

export interface TimeCampCreateClientRequest {
  organizationName: string;
  firstName?: string;
  lastName?: string;
  address?: string;
  currencyId?: number;
  email?: string;
}

export interface TimeCampUpdateClientRequest {
  clientId: number;
  organizationName?: string;
  firstName?: string;
  lastName?: string;
  address?: string;
  currencyId?: number;
  email?: string;
}

export interface TimeCampClientTasksResponse {
  [clientId: string]: number[];
}

// Computer Activities types
export interface TimeCampComputerActivitiesRequest {
  /** Start date in YYYY-MM-DD format */
  date_from: string;
  /** End date in YYYY-MM-DD format */
  date_to: string;
  /** Comma-separated user IDs, or 'me' for current user (default: 'me') */
  user_ids?: string;
}

export interface TimeCampComputerActivity {
  user_id: string;
  application_id: string;
  end_time: string;
  time_span: number;
  window_title_id: string;
  end_date: string;
  task_id: string;
  entry_id: string;
  updated_at: string;
  update_date: string;
  /** Resolved from /application endpoint */
  application_name?: string;
  /** Additional info from /application endpoint (e.g. domain, category) */
  application_info?: string;
  /** application_info if set, otherwise application_name */
  application_display_name?: string;
  [key: string]: any;
}

export interface TimeCampApplication {
  application_id: string;
  app_name: string;
  aditional_info: string | null;
  full_name: string | null;
  category_id: string;
  [key: string]: any;
}

