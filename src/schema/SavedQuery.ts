import * as v from 'valibot';
import { SortOrder } from '../enums/SortOrder.ts';
import { enumType } from './Enum.ts';
import { searchObject } from './utils.ts';

/** The parameters of a view that lists the result of a saved or a custom query. */
export const SAVED_QUERY_VIEW_SCHEMA = searchObject({
	query: v.optional(v.string()),
	'saved-query': v.optional(v.string()),
	'sort-by': v.optional(v.string()),
	'sort-order': enumType(SortOrder, SortOrder.ASCENDING),
	'visible-columns': v.optional(v.array(v.string()))
});
