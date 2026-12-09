import { defineView } from '../base/defineView.ts';
import { loader010 } from '../loaders/loader010.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	owner: v.optional(v.string())
});

/** The group-edit view of the admin section. */
export const Route = defineView({
	path: '/admin/group-edit',
	view: () => import('../app/views/View010.ts'),
	searchSchema,
	loader: loader010
});
