import { defineView } from '../base/defineView.ts';
import { loader108 } from '../loaders/loader108.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { getSchemaKeys, searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	...SNAPSHOT_SCHEMA.entries,
	report: v.optional(v.string()),
	channel: v.optional(v.string())
});

/** The detail view of the documents section. */
export const Route = defineView({
	path: '/documents/detail',
	view: () => import('../app/views/View108.ts'),
	searchSchema,
	loader: loader108,
	storedSearchParams: getSchemaKeys(searchSchema)
});
