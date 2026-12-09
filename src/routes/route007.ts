import { defineView } from '../base/defineView.ts';
import { loader007 } from '../loaders/loader007.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	feature: v.optional(v.string()),
	'show-column': v.optional(v.boolean(), false)
});

/** The options view of the admin section. */
export const Route = defineView({
	path: '/admin/options',
	view: () => import('../app/views/View007.ts'),
	searchSchema,
	loader: loader007,
	storedSearchParams: ['show-column']
});
