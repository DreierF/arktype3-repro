import { defineView } from '../base/defineView.ts';
import { loader092 } from '../loaders/loader092.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	container: v.optional(v.string()),
	preview: v.optional(v.string()),
	'goal-mode': v.optional(v.picklist(['list', 'tree']), 'list')
});

/** The webhooks view of the workspace section. */
export const Route = defineView({
	path: '/workspace/webhooks',
	view: () => import('../app/views/View092.ts'),
	searchSchema,
	loader: loader092
});
