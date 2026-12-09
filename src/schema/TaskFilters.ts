import { type } from 'arktype';
import { SORT_ORDER_NAMES, TASK_STATE_NAMES } from './EnumNames.ts';
import { enumBitSetType, enumType } from './Enum.ts';

/** The filter of the task list: a bitset of task states plus author, assignee and tag filters. */
export const TASK_FILTERS_SCHEMA = enumBitSetType(TASK_STATE_NAMES, ['NEW', 'ACTIVE']).and({
	author: 'string?',
	assignee: 'string?',
	tags: type('string[]').default(() => []),
	'sort-by': "string = 'updated'",
	'sort-order': enumType(SORT_ORDER_NAMES, 'DESCENDING')
});
