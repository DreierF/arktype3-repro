import { defineView } from '../base/defineView.ts';
import { loader093 } from '../loaders/loader093.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { TASK_FILTERS_SCHEMA } from '../schema/TaskFilters.ts';
import { searchObject } from '../schema/utils.ts';

const searchSchema = searchObject({
	...SNAPSHOT_SCHEMA.entries,
	...TASK_FILTERS_SCHEMA.entries
});

/** The tasks view of the planning section. */
export const Route = defineView({
	path: '/planning/tasks',
	view: () => import('../app/views/View093.ts'),
	searchSchema,
	loader: loader093
});
