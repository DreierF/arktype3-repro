import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader058 } from '../loaders/loader058.ts';
import { SAVED_QUERY_VIEW_SCHEMA } from '../schema/SavedQuery.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { getSchemaKeys } from '../schema/utils.ts';

const searchSchema = SAVED_QUERY_VIEW_SCHEMA.and(SNAPSHOT_SCHEMA).and({
	containers: type('string[]').default(() => []),
	origin: 'string?'
});

/** The run-detail view of the measures section. */
export const Route = defineView({
	path: '/measures/run-detail',
	view: () => import('../app/views/View058.ts'),
	searchSchema,
	loader: loader058,
	storedSearchParams: getSchemaKeys(searchSchema)
});
