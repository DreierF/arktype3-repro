import { defineView } from '../base/defineView.ts';
import { loader050 } from '../loaders/loader050.ts';
import { ITEM_LIST_SEARCH_SCHEMA } from '../schema/ItemList.ts';
import { getSchemaKeys } from '../schema/utils.ts';

const searchSchema = ITEM_LIST_SEARCH_SCHEMA;

/** The tagged view of the items section. */
export const Route = defineView({
	path: '/items/tagged',
	view: () => import('../app/views/View050.ts'),
	searchSchema,
	loader: loader050,
	storedSearchParams: getSchemaKeys(searchSchema)
});
