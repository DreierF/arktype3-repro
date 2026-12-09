import { defineView } from '../base/defineView.ts';
import { loader082 } from '../loaders/loader082.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	node: v.optional(v.string()),
	'show-grouping': v.optional(v.boolean(), false),
	'reviewer-index': v.optional(v.number()),
	'connector-index': v.optional(v.number(), 0)
});

/** The agent-config view of the workspace section. */
export const Route = defineView({
	path: '/workspace/agent-config',
	view: () => import('../app/views/View082.ts'),
	searchSchema,
	loader: loader082,
	storedSearchParams: ['show-grouping']
});
