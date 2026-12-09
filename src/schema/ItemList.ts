import * as v from 'valibot';
import { SortOrder } from '../enums/SortOrder.ts';
import { SNAPSHOT_SCHEMA } from './Snapshot.ts';
import { enumType } from './Enum.ts';
import { ITEM_FILTER_SEARCH_SCHEMA } from './ItemFilter.ts';
import { BASELINE_SEARCH_SCHEMA } from './Baseline.ts';
import { searchObject } from './utils.ts';

/** The parameters of the item list views. */
export const ITEM_LIST_SEARCH_SCHEMA = searchObject({
	...ITEM_FILTER_SEARCH_SCHEMA.entries,
	...SNAPSHOT_SCHEMA.entries,
	...BASELINE_SEARCH_SCHEMA.entries,
	'sort-by': v.optional(v.string(), 'location'),
	'sort-order': enumType(SortOrder, SortOrder.ASCENDING),
	page: v.optional(v.number(), 0),
	'page-size': v.optional(v.number(), 50),
	'selected-item': v.optional(v.string()),
	'show-sidebar': v.optional(v.boolean(), true)
});
