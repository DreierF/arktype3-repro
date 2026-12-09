import { defineView } from '../base/defineView.ts';
import { loader094 } from '../loaders/loader094.ts';
import { TASK_FILTERS_SCHEMA } from '../schema/TaskFilters.ts';
import { getSchemaKeys, searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	...TASK_FILTERS_SCHEMA.entries,
	'origin-index': v.optional(v.number()),
	'show-outline': v.optional(v.boolean(), false)
});

/** The task-edit view of the planning section. */
export const Route = defineView({
	path: '/planning/task-edit',
	view: () => import('../app/views/View094.ts'),
	searchSchema,
	loader: loader094,
	storedSearchParams: getSchemaKeys(searchSchema)
});
