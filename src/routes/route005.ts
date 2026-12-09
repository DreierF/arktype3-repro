import { defineView } from '../base/defineView.ts';
import { SortOrder } from '../enums/SortOrder.ts';
import { loader005 } from '../loaders/loader005.ts';
import { enumType } from '../schema/Enum.ts';
import { EVENT_FILTER_SCHEMA, EVENT_FILTER_SEARCH_PARAMS } from '../schema/EventFilter.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	...EVENT_FILTER_SCHEMA.entries,
	grouping: v.optional(v.string()),
	'container-order': enumType(SortOrder, SortOrder.DESCENDING)
});

/** The review view of the events section. */
export const Route = defineView({
	path: '/events/review',
	view: () => import('../app/views/View005.ts'),
	searchSchema,
	loader: loader005,
	storedSearchParams: EVENT_FILTER_SEARCH_PARAMS
});
