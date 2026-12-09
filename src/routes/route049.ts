import { defineView } from '../base/defineView.ts';
import { loader049 } from '../loaders/loader049.ts';
import { ITEM_LIST_SEARCH_SCHEMA } from '../schema/ItemList.ts';

const searchSchema = ITEM_LIST_SEARCH_SCHEMA;

/** The list view of the items section. */
export const Route = defineView({
	path: '/items/list',
	view: () => import('../app/views/View049.ts'),
	searchSchema,
	loader: loader049
});
