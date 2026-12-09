import { defineView } from '../base/defineView.ts';
import { loader084 } from '../loaders/loader084.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	layout: v.optional(v.string()),
	range: v.optional(v.string(), ''),
	items: v.optional(v.array(v.string()), () => [])
});

/** The agent-edit view of the workspace section. */
export const Route = defineView({
	path: '/workspace/agent-edit',
	view: () => import('../app/views/View084.ts'),
	searchSchema,
	loader: loader084
});
