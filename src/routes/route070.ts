import { defineView } from '../base/defineView.ts';
import { loader070 } from '../loaders/loader070.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	token: v.optional(v.string()),
	groupings: v.optional(v.array(v.string()), () => []),
	channel: v.optional(v.string())
});

/** The create view of the workspace section. */
export const Route = defineView({
	path: '/workspace/create',
	view: () => import('../app/views/View070.ts'),
	searchSchema,
	loader: loader070
});
