import { defineView } from '../base/defineView.ts';
import { loader059 } from '../loaders/loader059.ts';
import { RUN_RESULT_SCHEMA } from '../schema/RunResult.ts';
import { SAVED_QUERY_VIEW_SCHEMA } from '../schema/SavedQuery.ts';
import { SEGMENT_SCHEMA } from '../schema/Segment.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { searchObject } from '../schema/utils.ts';

const searchSchema = searchObject({
	...SAVED_QUERY_VIEW_SCHEMA.entries,
	...SNAPSHOT_SCHEMA.entries,
	...SEGMENT_SCHEMA.entries,
	...RUN_RESULT_SCHEMA.entries
});

/** The run-query view of the measures section. */
export const Route = defineView({
	path: '/measures/run-query',
	view: () => import('../app/views/View059.ts'),
	searchSchema,
	loader: loader059
});
