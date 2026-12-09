import * as v from 'valibot';
import { SortOrder } from '../enums/SortOrder.ts';
import { TaskState } from '../enums/TaskState.ts';
import { enumBitSetEntries, enumType } from './Enum.ts';
import { searchObject } from './utils.ts';

/** The filter of the task list: a bitset of task states plus author, assignee and tag filters. */
export const TASK_FILTERS_SCHEMA = searchObject({
	...enumBitSetEntries(TaskState, [TaskState.NEW, TaskState.ACTIVE]),
	author: v.optional(v.string()),
	assignee: v.optional(v.string()),
	tags: v.optional(v.array(v.string()), () => []),
	'sort-by': v.optional(v.string(), 'updated'),
	'sort-order': enumType(SortOrder, SortOrder.DESCENDING)
});
