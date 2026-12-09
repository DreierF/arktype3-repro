import { type } from 'arktype';
import { SortOrder } from '../enums/SortOrder.ts';
import { enumType } from './Enum.ts';

/** The parameters of a view that lists the result of a saved or a custom query. */
export const SAVED_QUERY_VIEW_SCHEMA = type({
	query: 'string?',
	'saved-query': 'string?',
	'sort-by': 'string?',
	'sort-order': enumType(SortOrder, SortOrder.ASCENDING),
	'visible-columns': type('string[]').optional()
});
