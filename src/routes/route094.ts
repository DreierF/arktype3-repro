import { defineView } from '../base/defineView.ts';
import { loader094 } from '../loaders/loader094.ts';
import { TASK_FILTERS_SCHEMA } from '../schema/TaskFilters.ts';
import { getSchemaKeys } from '../schema/utils.ts';

const searchSchema = TASK_FILTERS_SCHEMA.and({
	'origin-index': 'number?',
	'show-outline': 'boolean = false'
});

/** The task-edit view of the planning section. */
export const Route = defineView({
	path: '/planning/task-edit',
	view: () => import('../app/views/View094.ts'),
	searchSchema,
	loader: loader094,
	storedSearchParams: getSchemaKeys(searchSchema)
});
