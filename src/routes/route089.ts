import { defineView } from '../base/defineView.ts';
import { loader089 } from '../loaders/loader089.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'chart-index': v.optional(v.number()),
	widget: v.optional(v.string()),
	account: v.optional(v.string()),
	'feature-index': v.optional(v.number()),
	'show-version': v.optional(v.boolean(), true),
	profile: v.optional(v.string())
});

/** The roles view of the workspace section. */
export const Route = defineView({
	path: '/workspace/roles',
	view: () => import('../app/views/View089.ts'),
	searchSchema,
	loader: loader089,
	storedSearchParams: ['show-version']
});
