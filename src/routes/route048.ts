import { defineView } from '../base/defineView.ts';
import { loader048 } from '../loaders/loader048.ts';
import { ITEM_SEARCH_SCHEMA } from '../schema/ItemSearch.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { getSchemaKeys } from '../schema/utils.ts';

const searchSchema = SNAPSHOT_SCHEMA.and(ITEM_SEARCH_SCHEMA).and({
	context: 'string?'
});

/** The detail view of the items section. */
export const Route = defineView({
	path: '/items/detail',
	view: () => import('../app/views/View048.ts'),
	searchSchema,
	loader: loader048,
	storedSearchParams: getSchemaKeys(searchSchema)
});
