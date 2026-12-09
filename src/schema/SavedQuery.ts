import { type } from 'arktype';
import { SORT_ORDER_NAMES } from './EnumNames.ts';
import { enumType } from './Enum.ts';

/** The parameters of a view that lists the result of a saved or a custom query. */
export const SAVED_QUERY_VIEW_SCHEMA = type({
	query: 'string?',
	'saved-query': 'string?',
	'sort-by': 'string?',
	'sort-order': enumType(SORT_ORDER_NAMES, 'ASCENDING'),
	'visible-columns': type('string[]').optional()
});
