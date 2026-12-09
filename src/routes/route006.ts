import { defineView } from '../base/defineView.ts';
import { loader006 } from '../loaders/loader006.ts';
import { DISPLAY_SETTINGS_SCHEMA } from '../schema/DisplaySettings.ts';
import { EVENT_FILTER_SCHEMA, EVENT_FILTER_SEARCH_PARAMS } from '../schema/EventFilter.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { SOURCE_SELECTION_SCHEMA } from '../schema/SourceSelection.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	...EVENT_FILTER_SCHEMA.entries,
	...SOURCE_SELECTION_SCHEMA.entries,
	...DISPLAY_SETTINGS_SCHEMA.entries,
	...SNAPSHOT_SCHEMA.entries,
	'outline-index': v.optional(v.number()),
	'report-index': v.optional(v.number()),
	'show-rule': v.optional(v.boolean(), false)
});

/** The entry-history view of the events section. */
export const Route = defineView({
	path: '/events/entry-history',
	view: () => import('../app/views/View006.ts'),
	searchSchema,
	loader: loader006,
	storedSearchParams: EVENT_FILTER_SEARCH_PARAMS
});
