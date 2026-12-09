import { defineView } from '../base/defineView.ts';
import { loader004 } from '../loaders/loader004.ts';
import { SAVED_QUERY_VIEW_SCHEMA } from '../schema/SavedQuery.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { getSchemaKeys } from '../schema/utils.ts';

const searchSchema = SAVED_QUERY_VIEW_SCHEMA.and(SNAPSHOT_SCHEMA);

/** The tickets view of the events section. */
export const Route = defineView({
	path: '/events/tickets',
	view: () => import('../app/views/View004.ts'),
	searchSchema,
	loader: loader004,
	storedSearchParams: getSchemaKeys(searchSchema)
});
