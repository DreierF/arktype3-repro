import { defineView } from '../base/defineView.ts';
import { loader004 } from '../loaders/loader004.ts';
import { SAVED_QUERY_VIEW_SCHEMA } from '../schema/SavedQuery.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { getSchemaKeys, searchObject } from '../schema/utils.ts';

const searchSchema = searchObject({
	...SAVED_QUERY_VIEW_SCHEMA.entries,
	...SNAPSHOT_SCHEMA.entries
});

/** The tickets view of the events section. */
export const Route = defineView({
	path: '/events/tickets',
	view: () => import('../app/views/View004.ts'),
	searchSchema,
	loader: loader004,
	storedSearchParams: getSchemaKeys(searchSchema)
});
