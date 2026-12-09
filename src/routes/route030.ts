import { defineView } from '../base/defineView.ts';
import { loader030 } from '../loaders/loader030.ts';
import { SNAPSHOT_REF } from '../schema/Snapshot.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'stage-ref': v.optional(SNAPSHOT_REF),
	item: v.optional(v.string()),
	account: v.optional(v.string()),
	context: v.optional(v.string()),
	'show-release': v.optional(v.boolean(), false),
	'origin-index': v.optional(v.number())
});

/** The annotations view of the compare section. */
export const Route = defineView({
	path: '/compare/annotations',
	view: () => import('../app/views/View030.ts'),
	searchSchema,
	loader: loader030,
	storedSearchParams: ['show-release']
});
