import * as v from 'valibot';
import { SearchScope } from '../enums/SearchScope.ts';
import { enumType } from './Enum.ts';
import { searchObject } from './utils.ts';

/** The parameters of the search view. */
export const SEARCH_VIEW_SCHEMA = searchObject({
	q: v.optional(v.string(), ''),
	'search-scope': enumType(SearchScope, SearchScope.ALL),
	page: v.optional(v.number(), 0),
	'case-sensitive': v.optional(v.boolean(), false),
	'whole-word': v.optional(v.boolean(), false),
	path: v.optional(v.string())
});
