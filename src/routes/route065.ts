import { defineView } from '../base/defineView.ts';
import { loader065 } from '../loaders/loader065.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	widgets: v.optional(v.array(v.string()), () => [])
});

/** The template-history view of the workspace section. */
export const Route = defineView({
	path: '/workspace/template-history',
	view: () => import('../app/views/View065.ts'),
	searchSchema,
	loader: loader065
});
