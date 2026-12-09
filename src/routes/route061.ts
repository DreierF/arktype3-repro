import { defineView } from '../base/defineView.ts';
import { loader061 } from '../loaders/loader061.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	profile: v.optional(v.string()),
	widget: v.optional(v.string()),
	section: v.optional(v.string()),
	owner: v.optional(v.string()),
	'show-owner': v.optional(v.boolean(), false),
	snapshot: v.optional(v.string())
});

/** The templates view of the workspace section. */
export const Route = defineView({
	path: '/workspace/templates',
	view: () => import('../app/views/View061.ts'),
	searchSchema,
	loader: loader061,
	storedSearchParams: ['show-owner']
});
