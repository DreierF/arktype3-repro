import * as v from 'valibot';
import { ITEM_FILTER_PARAMETERS_SCHEMA } from './ItemFilter.ts';
import { BASELINE_SEARCH_SCHEMA } from './Baseline.ts';
import { searchObject } from './utils.ts';

/** The parameters of the item search, which filters like the item list but has no paging. */
export const ITEM_SEARCH_SCHEMA = searchObject({
	...ITEM_FILTER_PARAMETERS_SCHEMA.entries,
	...BASELINE_SEARCH_SCHEMA.entries,
	'search-text': v.optional(v.string(), ''),
	'max-results': v.optional(v.number(), 100),
	'include-archived': v.optional(v.boolean(), false)
});
