import { defineView } from '../base/defineView.ts';
import { loader001 } from '../loaders/loader001.ts';
import { EVENT_FILTER_SCHEMA, EVENT_FILTER_SEARCH_PARAMS } from '../schema/EventFilter.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';

const searchSchema = EVENT_FILTER_SCHEMA.and(SNAPSHOT_SCHEMA).and({
	focus: 'string?'
});

/** The timeline view of the events section. */
export const Route = defineView({
	path: '/events/timeline',
	view: () => import('../app/views/View001.ts'),
	searchSchema,
	loader: loader001,
	storedSearchParams: EVENT_FILTER_SEARCH_PARAMS
});
