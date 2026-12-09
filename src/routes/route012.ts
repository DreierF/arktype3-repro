import { defineView } from '../base/defineView.ts';
import { loader012 } from '../loaders/loader012.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'range-mode': v.optional(v.picklist(['table', 'chart', 'map']), 'table')
});

/** The role-edit view of the admin section. */
export const Route = defineView({
	path: '/admin/role-edit',
	view: () => import('../app/views/View012.ts'),
	searchSchema,
	loader: loader012
});
