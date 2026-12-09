import { defineView } from '../base/defineView.ts';
import { EventAttribute } from '../enums/EventAttribute.ts';
import { loader042 } from '../loaders/loader042.ts';
import { COMMON_DIFF_SEARCH_SCHEMA } from '../schema/Diff.ts';
import { enumType } from '../schema/Enum.ts';
import { getSchemaKeys } from '../schema/utils.ts';

const searchSchema = COMMON_DIFF_SEARCH_SCHEMA.and({
	'show-range': 'boolean = false',
	'container-order': enumType(EventAttribute, EventAttribute.ANY_EVENT),
	'show-rule': 'boolean = false',
	'show-session': 'boolean = false',
	'show-goal': 'boolean = false',
	'template-mode': "'all' | 'changed' | 'unchanged' = 'all'"
});

/** The items view of the diff section. */
export const Route = defineView({
	path: '/diff/items',
	view: () => import('../app/views/View042.ts'),
	searchSchema,
	loader: loader042,
	storedSearchParams: getSchemaKeys(searchSchema)
});
