import { defineView } from '../base/defineView.ts';
import { loader077 } from '../loaders/loader077.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	check: v.optional(v.string(), ''),
	anchor: v.optional(v.string()),
	'show-rule': v.optional(v.boolean(), false)
});

/** The rating-edit view of the workspace section. */
export const Route = defineView({
	path: '/workspace/rating-edit',
	view: () => import('../app/views/View077.ts'),
	searchSchema,
	loader: loader077,
	storedSearchParams: ['show-rule']
});
