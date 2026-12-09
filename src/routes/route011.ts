import { defineView } from '../base/defineView.ts';
import { loader011 } from '../loaders/loader011.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	detail: v.optional(v.string())
});

/** The roles view of the admin section. */
export const Route = defineView({
	path: '/admin/roles',
	view: () => import('../app/views/View011.ts'),
	searchSchema,
	loader: loader011
});
