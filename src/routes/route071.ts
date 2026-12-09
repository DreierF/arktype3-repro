import { defineView } from '../base/defineView.ts';
import { loader071 } from '../loaders/loader071.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'show-channel': v.optional(v.boolean(), false)
});

/** The edit view of the workspace section. */
export const Route = defineView({
	path: '/workspace/edit',
	view: () => import('../app/views/View071.ts'),
	searchSchema,
	loader: loader071,
	storedSearchParams: ['show-channel']
});
