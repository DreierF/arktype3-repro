import { defineView } from '../base/defineView.ts';
import { loader097 } from '../loaders/loader097.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	rule: v.optional(v.string()),
	'entry-index': v.optional(v.number())
});

/** The report-roles view of the planning section. */
export const Route = defineView({
	path: '/planning/report-roles',
	view: () => import('../app/views/View097.ts'),
	searchSchema,
	loader: loader097
});
