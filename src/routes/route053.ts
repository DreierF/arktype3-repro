import { defineView } from '../base/defineView.ts';
import { loader053 } from '../loaders/loader053.ts';
import { DISPLAY_SETTINGS_SCHEMA } from '../schema/DisplaySettings.ts';
import { ITEM_FILTER_SEARCH_SCHEMA } from '../schema/ItemFilter.ts';
import { MEASURE_SELECTION_SCHEMA } from '../schema/MeasureSelection.ts';
import { ROW_RANGE } from '../schema/RowRange.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { SOURCE_SELECTION_SCHEMA } from '../schema/SourceSelection.ts';

const searchSchema = DISPLAY_SETTINGS_SCHEMA.and(SOURCE_SELECTION_SCHEMA).and(SNAPSHOT_SCHEMA).and(ITEM_FILTER_SEARCH_SCHEMA).and(MEASURE_SELECTION_SCHEMA).and({
	'show-context': 'boolean = false',
	'show-version': 'boolean = false',
	'show-scope': 'boolean = false',
	'selection?': ROW_RANGE,
	legend: 'string?',
	panel: 'string?',
	item: 'string?',
	reviewer: 'string?',
	'show-detail': 'boolean = false',
	layout: 'string?',
	template: 'string?',
	origin: 'string?',
	source: 'string?'
});

/** The document view of the measures section. */
export const Route = defineView({
	path: '/measures/document',
	view: () => import('../app/views/View053.ts'),
	searchSchema,
	loader: loader053,
	storedSearchParams: ['show-context', 'show-version', 'show-scope', 'show-detail']
});
