import { defineView } from '../base/defineView.ts';
import { loader120 } from '../loaders/loader120.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { SOURCE_SELECTION_SCHEMA } from '../schema/SourceSelection.ts';
import { getSchemaKeys, searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	...SOURCE_SELECTION_SCHEMA.entries,
	...SNAPSHOT_SCHEMA.entries,
	version: v.optional(v.string())
});

/** The all view of the heatmap section. */
export const Route = defineView({
	path: '/heatmap/all',
	view: () => import('../app/views/View120.ts'),
	searchSchema,
	loader: loader120,
	storedSearchParams: getSchemaKeys(searchSchema)
});
