import { defineView } from '../base/defineView.ts';
import { loader000 } from '../loaders/loader000.ts';
import { EVENT_FILTER_SCHEMA, EVENT_FILTER_SEARCH_PARAMS } from '../schema/EventFilter.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { searchObject } from '../schema/utils.ts';

const searchSchema = searchObject({
	...EVENT_FILTER_SCHEMA.entries,
	...SNAPSHOT_SCHEMA.entries
});

/** The feed view of the events section. */
export const Route = defineView({
	path: '/events/feed',
	view: () => import('../app/views/View000.ts'),
	searchSchema,
	loader: loader000,
	storedSearchParams: EVENT_FILTER_SEARCH_PARAMS
});
