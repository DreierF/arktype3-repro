import { defineView } from '../base/defineView.ts';
import { loader035 } from '../loaders/loader035.ts';
import { SNAPSHOT_SCHEMA } from '../schema/Snapshot.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	...SNAPSHOT_SCHEMA.entries,
	version: v.optional(v.string())
});

/** The edit view of the boards section. */
export const Route = defineView({
	path: '/boards/edit',
	view: () => import('../app/views/View035.ts'),
	searchSchema,
	loader: loader035
});
