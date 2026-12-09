import { defineView } from '../base/defineView.ts';
import { loader083 } from '../loaders/loader083.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	entry: v.optional(v.string()),
	'focus-mode': v.optional(v.picklist(['table', 'chart', 'map']), 'table')
});

/** The agent-create view of the workspace section. */
export const Route = defineView({
	path: '/workspace/agent-create',
	view: () => import('../app/views/View083.ts'),
	searchSchema,
	loader: loader083
});
