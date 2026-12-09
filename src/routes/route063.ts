import { defineView } from '../base/defineView.ts';
import { loader063 } from '../loaders/loader063.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'show-anchor': v.optional(v.boolean(), false)
});

/** The template-create view of the workspace section. */
export const Route = defineView({
	path: '/workspace/template-create',
	view: () => import('../app/views/View063.ts'),
	searchSchema,
	loader: loader063,
	storedSearchParams: ['show-anchor']
});
