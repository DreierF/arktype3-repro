import { ITEM_FILTER_PARAMETERS_SCHEMA } from './ItemFilter.ts';
import { BASELINE_SEARCH_SCHEMA } from './Baseline.ts';

/** The parameters of the item search, which filters like the item list but has no paging. */
export const ITEM_SEARCH_SCHEMA = ITEM_FILTER_PARAMETERS_SCHEMA.and(BASELINE_SEARCH_SCHEMA).and({
	'search-text': "string = ''",
	'max-results': 'number = 100',
	'include-archived': 'boolean = false'
});
