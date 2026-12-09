import { defineView } from '../base/defineView.ts';
import { loader075 } from '../loaders/loader075.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'show-template': v.optional(v.boolean(), true),
	snapshot: v.optional(v.string()),
	report: v.optional(v.string()),
	'release-index': v.optional(v.number())
});

/** The measure-descriptions view of the workspace section. */
export const Route = defineView({
	path: '/workspace/measure-descriptions',
	view: () => import('../app/views/View075.ts'),
	searchSchema,
	loader: loader075,
	storedSearchParams: ['show-template']
});
