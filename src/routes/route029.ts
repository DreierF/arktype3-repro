import { defineView } from '../base/defineView.ts';
import { loader029 } from '../loaders/loader029.ts';
import { SNAPSHOT_REF } from '../schema/Snapshot.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	layout: v.optional(v.string()),
	session: v.optional(v.string()),
	goal: v.optional(v.string()),
	feature: v.optional(v.string()),
	'overlay-ref': SNAPSHOT_REF,
	'snapshot-ref': SNAPSHOT_REF,
	section: v.optional(v.string()),
	'column-index': v.optional(v.number()),
	'range-index': v.optional(v.number()),
	'show-mode': v.optional(v.boolean()),
	widget: v.optional(v.string()),
	'show-report': v.optional(v.boolean(), false),
	'show-layout': v.optional(v.boolean(), false)
});

/** The documents view of the compare section. */
export const Route = defineView({
	path: '/compare/documents',
	view: () => import('../app/views/View029.ts'),
	searchSchema,
	loader: loader029,
	storedSearchParams: ['show-mode', 'show-report', 'show-layout']
});
