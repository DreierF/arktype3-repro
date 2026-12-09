import { defineView } from '../base/defineView.ts';
import { loader085 } from '../loaders/loader085.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'overlay-index': v.optional(v.number(), 0)
});

/** The agent-roles view of the workspace section. */
export const Route = defineView({
	path: '/workspace/agent-roles',
	view: () => import('../app/views/View085.ts'),
	searchSchema,
	loader: loader085
});
