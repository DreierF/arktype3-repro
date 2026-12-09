import { defineView } from '../base/defineView.ts';
import { loader066 } from '../loaders/loader066.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'target-mode': v.optional(v.picklist(['overview', 'details', 'history']), 'overview')
});

/** The template-roles view of the workspace section. */
export const Route = defineView({
	path: '/workspace/template-roles',
	view: () => import('../app/views/View066.ts'),
	searchSchema,
	loader: loader066
});
