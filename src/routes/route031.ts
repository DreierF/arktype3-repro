import { defineView } from '../base/defineView.ts';
import { loader031 } from '../loaders/loader031.ts';
import { SNAPSHOT_REF } from '../schema/Snapshot.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'report-ref': SNAPSHOT_REF,
	node: v.optional(v.string()),
	anchor: v.optional(v.string())
});

/** The tags view of the compare section. */
export const Route = defineView({
	path: '/compare/tags',
	view: () => import('../app/views/View031.ts'),
	searchSchema,
	loader: loader031
});
