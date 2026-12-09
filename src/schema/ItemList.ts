import { SORT_ORDER_NAMES } from './EnumNames.ts';
import { SNAPSHOT_SCHEMA } from './Snapshot.ts';
import { enumType } from './Enum.ts';
import { ITEM_FILTER_SEARCH_SCHEMA } from './ItemFilter.ts';
import { BASELINE_SEARCH_SCHEMA } from './Baseline.ts';

/** The parameters of the item list views. */
export const ITEM_LIST_SEARCH_SCHEMA = ITEM_FILTER_SEARCH_SCHEMA.and(SNAPSHOT_SCHEMA)
	.and(BASELINE_SEARCH_SCHEMA)
	.and({
		'sort-by': "string = 'location'",
		'sort-order': enumType(SORT_ORDER_NAMES, 'ASCENDING'),
		page: 'number = 0',
		'page-size': 'number = 50',
		'selected-item': 'string?',
		'show-sidebar': 'boolean = true'
	});
