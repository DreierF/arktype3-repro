import { defineView } from '../base/defineView.ts';
import { loader131 } from '../loaders/loader131.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	item: v.optional(v.string())
});

/** The sessions view of the user section. */
export const Route = defineView({
	path: '/user/sessions',
	view: () => import('../app/views/View131.ts'),
	searchSchema,
	loader: loader131
});
