import { defineView } from '../base/defineView.ts';
import { loader098 } from '../loaders/loader098.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'show-scope': v.optional(v.boolean(), false),
	'show-release': v.optional(v.boolean(), true)
});

/** The report-view view of the planning section. */
export const Route = defineView({
	path: '/planning/report-view',
	view: () => import('../app/views/View098.ts'),
	searchSchema,
	loader: loader098,
	storedSearchParams: ['show-scope', 'show-release']
});
