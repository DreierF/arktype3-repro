import { type } from 'arktype';
import { SearchScope } from '../enums/SearchScope.ts';
import { enumType } from './Enum.ts';

/** The parameters of the search view. */
export const SEARCH_VIEW_SCHEMA = type({
	q: "string = ''",
	'search-scope': enumType(SearchScope, SearchScope.ALL),
	page: 'number = 0',
	'case-sensitive': 'boolean = false',
	'whole-word': 'boolean = false',
	path: 'string?'
});
