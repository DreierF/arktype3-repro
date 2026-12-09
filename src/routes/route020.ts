import { defineView } from '../base/defineView.ts';
import { loader020 } from '../loaders/loader020.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { getSchemaKeys, searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	...SNAPSHOT_SCHEMA.entries,
	anchor: v.optional(v.string()),
	region: v.optional(v.string()),
	connector: v.optional(v.string()),
	'show-feature': v.optional(v.boolean(), false)
});

/** The import view of the layouts section. */
export const Route = defineView({
	path: '/layouts/import',
	view: () => import('../app/views/View020.ts'),
	searchSchema,
	loader: loader020,
	storedSearchParams: getSchemaKeys(searchSchema)
});
