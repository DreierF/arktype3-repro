import { defineView } from '../base/defineView.ts';
import { loader087 } from '../loaders/loader087.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'show-entry': v.optional(v.boolean(), false),
	entry: v.optional(v.string()),
	token: v.optional(v.string()),
	section: v.optional(v.string()),
	mode: v.optional(v.string()),
	'widget-index': v.optional(v.number())
});

/** The agents view of the workspace section. */
export const Route = defineView({
	path: '/workspace/agents',
	view: () => import('../app/views/View087.ts'),
	searchSchema,
	loader: loader087,
	storedSearchParams: ['show-entry']
});
