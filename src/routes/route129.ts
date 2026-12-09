import { defineView } from '../base/defineView.ts';
import { loader129 } from '../loaders/loader129.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'variant-mode': v.optional(v.picklist(['files', 'folders', 'items', 'events']), 'files')
});

/** The tokens view of the user section. */
export const Route = defineView({
	path: '/user/tokens',
	view: () => import('../app/views/View129.ts'),
	searchSchema,
	loader: loader129
});
