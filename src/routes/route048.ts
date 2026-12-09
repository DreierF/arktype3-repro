import { defineView } from '../base/defineView.ts';
import { loader048 } from '../loaders/loader048.ts';
import { ITEM_SEARCH_SCHEMA } from '../schema/ItemSearch.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { getSchemaKeys, searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	...SNAPSHOT_SCHEMA.entries,
	...ITEM_SEARCH_SCHEMA.entries,
	context: v.optional(v.string())
});

/** The detail view of the items section. */
export const Route = defineView({
	path: '/items/detail',
	view: () => import('../app/views/View048.ts'),
	searchSchema,
	loader: loader048,
	storedSearchParams: getSchemaKeys(searchSchema)
});
