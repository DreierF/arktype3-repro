import { defineView } from '../base/defineView.ts';
import { loader093 } from '../loaders/loader093.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { TASK_FILTERS_SCHEMA } from '../schema/TaskFilters.ts';

const searchSchema = SNAPSHOT_SCHEMA.and(TASK_FILTERS_SCHEMA);

/** The tasks view of the planning section. */
export const Route = defineView({
	path: '/planning/tasks',
	view: () => import('../app/views/View093.ts'),
	searchSchema,
	loader: loader093
});
