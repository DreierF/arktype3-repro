import { type } from 'arktype';
import { Visibility } from '../enums/Visibility.ts';
import { enumType } from './Enum.ts';

/** The parameters of an item filter. A filter restricts nothing by default. */
export const ITEM_FILTER_PARAMETERS_SCHEMA = type({
	filter: type('string[]').default(() => []),
	'rating-filters': type('string[]').default(() => []),
	'included-folders': type('string[]').default(() => []),
	'excluded-folders': type('string[]').default(() => []),
	'category-rules': type('string[]').default(() => []),
	regex: 'string = ""',
	category: 'string = ""',
	'review-note': 'string = ""',
	'custom-filter-query': type('string').optional(),
	'saved-filter-query': type('string').optional(),
	invert: 'boolean = false',
	'exclude-regex': 'boolean = false',
	'added-to-list': 'boolean = false',
	visibility: enumType(Visibility, Visibility.ALL)
});

/** The item filter plus the open tab of the filter form, which every view that renders the filter carries. */
export const ITEM_FILTER_SEARCH_SCHEMA = ITEM_FILTER_PARAMETERS_SCHEMA.and({
	'selected-tab': type("'general' | 'text' | 'categories'").default('categories')
});
