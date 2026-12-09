import type { EventAttributeEntry } from '../enums/EventAttribute.ts';
import type { EventKindEntry } from '../enums/EventKind.ts';
import type { DisplayModeEntry } from '../enums/DisplayMode.ts';
import type { VisibilityEntry } from '../enums/Visibility.ts';
import type { LogLevelEntry } from '../enums/LogLevel.ts';
import type { SearchScopeEntry } from '../enums/SearchScope.ts';
import type { SortOrderEntry } from '../enums/SortOrder.ts';
import type { TaskStateEntry } from '../enums/TaskState.ts';
import type { RunOutcomeEntry } from '../enums/RunOutcome.ts';
import type { StateFilterEntry } from '../enums/StateFilter.ts';

// The entry names of the enums, as literals. The build cannot read the static members of an enum class when it
// precompiles a schema, so the schemas take the names from here.

export const EVENT_KIND_NAMES = [
	'CREATED',
	'MOVED',
	'REVIEWED',
	'IMPORTED',
	'ARCHIVED',
	'LINKED'
] as const satisfies readonly EventKindEntry[];

export const EVENT_ATTRIBUTE_NAMES = [
	'ANY_EVENT',
	'HAS_COMMENTS',
	'HAS_ALERTS'
] as const satisfies readonly EventAttributeEntry[];

export const VISIBILITY_NAMES = [
	'ALL',
	'EXCLUDED',
	'HIDE_REJECTED',
	'HIDE_ACCEPTED',
	'NONE',
	'ONLY_MARKED',
	'ONLY_REJECTED',
	'ONLY_ACCEPTED'
] as const satisfies readonly VisibilityEntry[];

export const SORT_ORDER_NAMES = ['ASCENDING', 'DESCENDING'] as const satisfies readonly SortOrderEntry[];

export const TASK_STATE_NAMES = [
	'NEW',
	'ACTIVE',
	'DONE',
	'APPROVED',
	'DROPPED'
] as const satisfies readonly TaskStateEntry[];

export const RUN_OUTCOME_NAMES = [
	'SUCCEEDED',
	'IGNORED',
	'SKIPPED',
	'FAILED',
	'ERROR'
] as const satisfies readonly RunOutcomeEntry[];

export const DISPLAY_MODE_NAMES = ['COMPACT', 'NORMAL', 'DETAILED'] as const satisfies readonly DisplayModeEntry[];

export const SEARCH_SCOPE_NAMES = ['ALL', 'TEXT', 'COMMENTS', 'TAGS'] as const satisfies readonly SearchScopeEntry[];

export const STATE_FILTER_NAMES = [
	'ALL',
	'CHANGED',
	'CHECKED',
	'UNCHECKED'
] as const satisfies readonly StateFilterEntry[];

export const LOG_LEVEL_NAMES = ['DEBUG', 'INFO', 'WARN', 'ERROR', 'FATAL'] as const satisfies readonly LogLevelEntry[];
