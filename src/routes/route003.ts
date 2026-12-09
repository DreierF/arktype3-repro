import { defineView } from '../base/defineView.ts';
import { loader003 } from '../loaders/loader003.ts';
import { EVENT_FILTER_SCHEMA, EVENT_FILTER_SEARCH_PARAMS } from '../schema/EventFilter.ts';
import { SOURCE_SELECTION_SCHEMA } from '../schema/SourceSelection.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	...EVENT_FILTER_SCHEMA.entries,
	...SOURCE_SELECTION_SCHEMA.entries,
	id: v.pipe(v.union([v.string(), v.number()]), v.transform(String)),
	check: v.optional(v.string()),
	container: v.optional(v.string()),
	'show-owner': v.optional(v.boolean(), false),
	'show-detail': v.optional(v.boolean(), true),
	'show-overlay': v.optional(v.boolean(), false),
	'show-chart': v.optional(v.boolean(), false),
	'show-item': v.optional(v.boolean(), true),
	'show-preview': v.optional(v.boolean(), true),
	'preview-mode': v.optional(v.picklist(['all', 'changed', 'unchanged']), 'all'),
	'show-panel': v.optional(v.boolean(), false)
});

/** The ticket view of the events section. */
export const Route = defineView({
	path: '/events/ticket',
	view: () => import('../app/views/View003.ts'),
	searchSchema,
	loader: loader003,
	storedSearchParams: EVENT_FILTER_SEARCH_PARAMS
});
