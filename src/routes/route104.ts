import { defineView } from '../base/defineView.ts';
import { loader104 } from '../loaders/loader104.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	scope: v.optional(v.string()),
	snapshot: v.optional(v.string()),
	target: v.optional(v.string())
});

/** The report-present view of the planning section. */
export const Route = defineView({
	path: '/planning/report-present',
	view: () => import('../app/views/View104.ts'),
	searchSchema,
	loader: loader104
});
