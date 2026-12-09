import { defineView } from '../base/defineView.ts';
import { loader088 } from '../loaders/loader088.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'show-selected': v.optional(v.boolean(), true)
});

/** The overview view of the workspace section. */
export const Route = defineView({
	path: '/workspace/overview',
	view: () => import('../app/views/View088.ts'),
	searchSchema,
	loader: loader088,
	storedSearchParams: ['show-selected']
});
