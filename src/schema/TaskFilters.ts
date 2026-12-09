import { type } from 'arktype';
import { SortOrder } from '../enums/SortOrder.ts';
import { TaskState } from '../enums/TaskState.ts';
import { enumBitSetType, enumType } from './Enum.ts';

/** The filter of the task list: a bitset of task states plus author, assignee and tag filters. */
export const TASK_FILTERS_SCHEMA = enumBitSetType(TaskState, [TaskState.NEW, TaskState.ACTIVE]).and({
	author: 'string?',
	assignee: 'string?',
	tags: type('string[]').default(() => []),
	'sort-by': "string = 'updated'",
	'sort-order': enumType(SortOrder, SortOrder.DESCENDING)
});
