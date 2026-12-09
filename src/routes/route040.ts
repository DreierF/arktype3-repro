import { defineView } from '../base/defineView.ts';
import { loader040 } from '../loaders/loader040.ts';
import { COMMON_DIFF_SEARCH_SCHEMA } from '../schema/Diff.ts';
import { EVENT_FILTER_SCHEMA, EVENT_FILTER_SEARCH_PARAMS } from '../schema/EventFilter.ts';

const searchSchema = COMMON_DIFF_SEARCH_SCHEMA.and(EVENT_FILTER_SCHEMA);

/** The changes view of the diff section. */
export const Route = defineView({
	path: '/diff/changes',
	view: () => import('../app/views/View040.ts'),
	searchSchema,
	loader: loader040,
	storedSearchParams: EVENT_FILTER_SEARCH_PARAMS
});
