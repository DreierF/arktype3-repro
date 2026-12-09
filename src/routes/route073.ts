import { defineView } from '../base/defineView.ts';
import { loader073 } from '../loaders/loader073.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'show-node': v.optional(v.boolean(), false)
});

/** The item-descriptions view of the workspace section. */
export const Route = defineView({
	path: '/workspace/item-descriptions',
	view: () => import('../app/views/View073.ts'),
	searchSchema,
	loader: loader073,
	storedSearchParams: ['show-node']
});
