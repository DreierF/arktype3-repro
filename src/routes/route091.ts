import { defineView } from '../base/defineView.ts';
import { loader091 } from '../loaders/loader091.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	container: v.optional(v.string(), ''),
	'preview-mode': v.optional(v.picklist(['all', 'changed', 'unchanged']), 'all'),
	target: v.optional(v.string()),
	'column-index': v.optional(v.number())
});

/** The labels view of the workspace section. */
export const Route = defineView({
	path: '/workspace/labels',
	view: () => import('../app/views/View091.ts'),
	searchSchema,
	loader: loader091
});
