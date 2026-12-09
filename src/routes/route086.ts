import { defineView } from '../base/defineView.ts';
import { loader086 } from '../loaders/loader086.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'variant-index': v.optional(v.number(), 0)
});

/** The agent-run view of the workspace section. */
export const Route = defineView({
	path: '/workspace/agent-run',
	view: () => import('../app/views/View086.ts'),
	searchSchema,
	loader: loader086
});
