import { defineView } from '../base/defineView.ts';
import { loader001 } from '../loaders/loader001.ts';
import { EVENT_FILTER_SCHEMA, EVENT_FILTER_SEARCH_PARAMS } from '../schema/EventFilter.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	...EVENT_FILTER_SCHEMA.entries,
	...SNAPSHOT_SCHEMA.entries,
	focus: v.optional(v.string())
});

/** The timeline view of the events section. */
export const Route = defineView({
	path: '/events/timeline',
	view: () => import('../app/views/View001.ts'),
	searchSchema,
	loader: loader001,
	storedSearchParams: EVENT_FILTER_SEARCH_PARAMS
});
