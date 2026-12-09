import { defineView } from '../base/defineView.ts';
import { loader016 } from '../loaders/loader016.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'detail-index': v.optional(v.number())
});

/** The accounts view of the admin section. */
export const Route = defineView({
	path: '/admin/accounts',
	view: () => import('../app/views/View016.ts'),
	searchSchema,
	loader: loader016
});
