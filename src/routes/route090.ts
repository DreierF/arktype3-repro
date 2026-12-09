import { defineView } from '../base/defineView.ts';
import { loader090 } from '../loaders/loader090.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'selected-mode': v.optional(v.picklist(['list', 'tree']), 'list'),
	'region-index': v.optional(v.number())
});

/** The trigger view of the workspace section. */
export const Route = defineView({
	path: '/workspace/trigger',
	view: () => import('../app/views/View090.ts'),
	searchSchema,
	loader: loader090
});
