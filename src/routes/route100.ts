import { defineView } from '../base/defineView.ts';
import { loader100 } from '../loaders/loader100.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'profile-index': v.optional(v.number()),
	widget: v.optional(v.string()),
	'show-grouping': v.optional(v.boolean(), false)
});

/** The review-edit view of the planning section. */
export const Route = defineView({
	path: '/planning/review-edit',
	view: () => import('../app/views/View100.ts'),
	searchSchema,
	loader: loader100,
	storedSearchParams: ['show-grouping']
});
