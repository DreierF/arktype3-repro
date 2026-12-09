import { defineView } from '../base/defineView.ts';
import { loader005 } from '../loaders/loader005.ts';
import { enumType } from '../schema/Enum.ts';
import { SORT_ORDER_NAMES } from '../schema/EnumNames.ts';
import { EVENT_FILTER_SCHEMA, EVENT_FILTER_SEARCH_PARAMS } from '../schema/EventFilter.ts';

const searchSchema = EVENT_FILTER_SCHEMA.and({
	grouping: 'string?',
	'container-order': enumType(SORT_ORDER_NAMES, 'DESCENDING')
});

/** The review view of the events section. */
export const Route = defineView({
	path: '/events/review',
	view: () => import('../app/views/View005.ts'),
	searchSchema,
	loader: loader005,
	storedSearchParams: EVENT_FILTER_SEARCH_PARAMS
});
