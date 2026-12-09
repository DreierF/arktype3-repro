import { defineView } from '../base/defineView.ts';
import { loader078 } from '../loaders/loader078.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'check-index': v.optional(v.number()),
	'show-mode': v.optional(v.boolean(), false),
	'entry-index': v.optional(v.number(), 0),
	variant: v.optional(v.string())
});

/** The rating-roles view of the workspace section. */
export const Route = defineView({
	path: '/workspace/rating-roles',
	view: () => import('../app/views/View078.ts'),
	searchSchema,
	loader: loader078,
	storedSearchParams: ['show-mode']
});
