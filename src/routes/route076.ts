import { defineView } from '../base/defineView.ts';
import { loader076 } from '../loaders/loader076.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	element: v.optional(v.string())
});

/** The rating-copy view of the workspace section. */
export const Route = defineView({
	path: '/workspace/rating-copy',
	view: () => import('../app/views/View076.ts'),
	searchSchema,
	loader: loader076
});
