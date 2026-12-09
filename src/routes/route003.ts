import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader003 } from '../loaders/loader003.ts';
import { EVENT_FILTER_SCHEMA, EVENT_FILTER_SEARCH_PARAMS } from '../schema/EventFilter.ts';
import { SOURCE_SELECTION_SCHEMA } from '../schema/SourceSelection.ts';

const searchSchema = EVENT_FILTER_SCHEMA.and(SOURCE_SELECTION_SCHEMA).and({
	id: type('string').or('number').pipe(String),
	check: 'string?',
	container: 'string?',
	'show-owner': 'boolean = false',
	'show-detail': 'boolean = true',
	'show-overlay': 'boolean = false',
	'show-chart': 'boolean = false',
	'show-item': 'boolean = true',
	'show-preview': 'boolean = true',
	'preview-mode': "'all' | 'changed' | 'unchanged' = 'all'",
	'show-panel': 'boolean = false'
});

/** The ticket view of the events section. */
export const Route = defineView({
	path: '/events/ticket',
	view: () => import('../app/views/View003.ts'),
	searchSchema,
	loader: loader003,
	storedSearchParams: EVENT_FILTER_SEARCH_PARAMS
});
