import { defineView } from '../base/defineView.ts';
import { loader032 } from '../loaders/loader032.ts';
import { SNAPSHOT_REF } from '../schema/Snapshot.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'connector-ref': SNAPSHOT_REF,
	context: v.optional(v.string()),
	grouping: v.optional(v.string()),
	scope: v.optional(v.string()),
	anchor: v.optional(v.string())
});

/** The models view of the compare section. */
export const Route = defineView({
	path: '/compare/models',
	view: () => import('../app/views/View032.ts'),
	searchSchema,
	loader: loader032
});
