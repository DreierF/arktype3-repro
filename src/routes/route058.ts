import { defineView } from '../base/defineView.ts';
import { loader058 } from '../loaders/loader058.ts';
import { SAVED_QUERY_VIEW_SCHEMA } from '../schema/SavedQuery.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { getSchemaKeys, searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	...SAVED_QUERY_VIEW_SCHEMA.entries,
	...SNAPSHOT_SCHEMA.entries,
	containers: v.optional(v.array(v.string()), () => []),
	origin: v.optional(v.string())
});

/** The run-detail view of the measures section. */
export const Route = defineView({
	path: '/measures/run-detail',
	view: () => import('../app/views/View058.ts'),
	searchSchema,
	loader: loader058,
	storedSearchParams: getSchemaKeys(searchSchema)
});
