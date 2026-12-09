import { type } from 'arktype';
import { SEARCH_SCOPE_NAMES } from './EnumNames.ts';
import { enumType } from './Enum.ts';

/** The parameters of the search view. */
export const SEARCH_VIEW_SCHEMA = type({
	q: "string = ''",
	'search-scope': enumType(SEARCH_SCOPE_NAMES, 'ALL'),
	page: 'number = 0',
	'case-sensitive': 'boolean = false',
	'whole-word': 'boolean = false',
	path: 'string?'
});
