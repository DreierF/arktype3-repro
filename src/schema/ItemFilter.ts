import * as v from 'valibot';
import { Visibility } from '../enums/Visibility.ts';
import { enumType } from './Enum.ts';
import { searchObject } from './utils.ts';

/** The parameters of an item filter. A filter restricts nothing by default. */
export const ITEM_FILTER_PARAMETERS_SCHEMA = searchObject({
	filter: v.optional(v.array(v.string()), () => []),
	'rating-filters': v.optional(v.array(v.string()), () => []),
	'included-folders': v.optional(v.array(v.string()), () => []),
	'excluded-folders': v.optional(v.array(v.string()), () => []),
	'category-rules': v.optional(v.array(v.string()), () => []),
	regex: v.optional(v.string(), ''),
	category: v.optional(v.string(), ''),
	'review-note': v.optional(v.string(), ''),
	'custom-filter-query': v.optional(v.string()),
	'saved-filter-query': v.optional(v.string()),
	invert: v.optional(v.boolean(), false),
	'exclude-regex': v.optional(v.boolean(), false),
	'added-to-list': v.optional(v.boolean(), false),
	visibility: enumType(Visibility, Visibility.ALL)
});

/** The item filter plus the open tab of the filter form, which every view that renders the filter carries. */
export const ITEM_FILTER_SEARCH_SCHEMA = searchObject({
	...ITEM_FILTER_PARAMETERS_SCHEMA.entries,
	'selected-tab': v.optional(v.picklist(['general', 'text', 'categories']), 'categories')
});
