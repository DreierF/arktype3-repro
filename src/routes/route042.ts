import { defineView } from '../base/defineView.ts';
import { EventAttribute } from '../enums/EventAttribute.ts';
import { loader042 } from '../loaders/loader042.ts';
import { COMMON_DIFF_SEARCH_SCHEMA } from '../schema/Diff.ts';
import { enumType } from '../schema/Enum.ts';
import { getSchemaKeys, searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	...COMMON_DIFF_SEARCH_SCHEMA.entries,
	'show-range': v.optional(v.boolean(), false),
	'container-order': enumType(EventAttribute, EventAttribute.ANY_EVENT),
	'show-rule': v.optional(v.boolean(), false),
	'show-session': v.optional(v.boolean(), false),
	'show-goal': v.optional(v.boolean(), false),
	'template-mode': v.optional(v.picklist(['all', 'changed', 'unchanged']), 'all')
});

/** The items view of the diff section. */
export const Route = defineView({
	path: '/diff/items',
	view: () => import('../app/views/View042.ts'),
	searchSchema,
	loader: loader042,
	storedSearchParams: getSchemaKeys(searchSchema)
});
