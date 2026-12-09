import { defineView } from '../base/defineView.ts';
import { loader027 } from '../loaders/loader027.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'show-grouping': v.optional(v.boolean(), true)
});

/** The stack view of the reports section. */
export const Route = defineView({
	path: '/reports/stack',
	view: () => import('../app/views/View027.ts'),
	searchSchema,
	loader: loader027,
	storedSearchParams: ['show-grouping']
});
