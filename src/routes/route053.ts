import { defineView } from '../base/defineView.ts';
import { loader053 } from '../loaders/loader053.ts';
import { DISPLAY_SETTINGS_SCHEMA } from '../schema/DisplaySettings.ts';
import { ITEM_FILTER_SEARCH_SCHEMA } from '../schema/ItemFilter.ts';
import { MEASURE_SELECTION_SCHEMA } from '../schema/MeasureSelection.ts';
import { ROW_RANGE } from '../schema/RowRange.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { SOURCE_SELECTION_SCHEMA } from '../schema/SourceSelection.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	...DISPLAY_SETTINGS_SCHEMA.entries,
	...SOURCE_SELECTION_SCHEMA.entries,
	...SNAPSHOT_SCHEMA.entries,
	...ITEM_FILTER_SEARCH_SCHEMA.entries,
	...MEASURE_SELECTION_SCHEMA.entries,
	'show-context': v.optional(v.boolean(), false),
	'show-version': v.optional(v.boolean(), false),
	'show-scope': v.optional(v.boolean(), false),
	selection: v.optional(ROW_RANGE),
	legend: v.optional(v.string()),
	panel: v.optional(v.string()),
	item: v.optional(v.string()),
	reviewer: v.optional(v.string()),
	'show-detail': v.optional(v.boolean(), false),
	layout: v.optional(v.string()),
	template: v.optional(v.string()),
	origin: v.optional(v.string()),
	source: v.optional(v.string())
});

/** The document view of the measures section. */
export const Route = defineView({
	path: '/measures/document',
	view: () => import('../app/views/View053.ts'),
	searchSchema,
	loader: loader053,
	storedSearchParams: ['show-context', 'show-version', 'show-scope', 'show-detail']
});
