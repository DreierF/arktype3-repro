import { defineView } from '../base/defineView.ts';
import { loader006 } from '../loaders/loader006.ts';
import { DISPLAY_SETTINGS_SCHEMA } from '../schema/DisplaySettings.ts';
import { EVENT_FILTER_SCHEMA, EVENT_FILTER_SEARCH_PARAMS } from '../schema/EventFilter.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { SOURCE_SELECTION_SCHEMA } from '../schema/SourceSelection.ts';

const searchSchema = EVENT_FILTER_SCHEMA.and(SOURCE_SELECTION_SCHEMA).and(DISPLAY_SETTINGS_SCHEMA).and(SNAPSHOT_SCHEMA).and({
	'outline-index': 'number?',
	'report-index': 'number?',
	'show-rule': 'boolean = false'
});

/** The entry-history view of the events section. */
export const Route = defineView({
	path: '/events/entry-history',
	view: () => import('../app/views/View006.ts'),
	searchSchema,
	loader: loader006,
	storedSearchParams: EVENT_FILTER_SEARCH_PARAMS
});
