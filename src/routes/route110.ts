import { defineView } from '../base/defineView.ts';
import { loader110 } from '../loaders/loader110.ts';
import { SEARCH_VIEW_SCHEMA } from '../schema/SearchView.ts';
import { getSchemaKeys } from '../schema/utils.ts';

const searchSchema = SEARCH_VIEW_SCHEMA;

/** The search view of the search section. */
export const Route = defineView({
	path: '/search/search',
	view: () => import('../app/views/View110.ts'),
	searchSchema,
	loader: loader110,
	storedSearchParams: getSchemaKeys(searchSchema)
});
