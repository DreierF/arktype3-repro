import { defineView } from '../base/defineView.ts';
import { loader064 } from '../loaders/loader064.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	goal: v.optional(v.string(), ''),
	'source-index': v.optional(v.number(), 0),
	'show-anchor': v.optional(v.boolean(), false)
});

/** The template-edit view of the workspace section. */
export const Route = defineView({
	path: '/workspace/template-edit',
	view: () => import('../app/views/View064.ts'),
	searchSchema,
	loader: loader064,
	storedSearchParams: ['show-anchor']
});
