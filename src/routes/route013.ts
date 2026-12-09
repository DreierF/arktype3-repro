import { defineView } from '../base/defineView.ts';
import { loader013 } from '../loaders/loader013.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	scope: v.optional(v.string())
});

/** The backups view of the admin section. */
export const Route = defineView({
	path: '/admin/backups',
	view: () => import('../app/views/View013.ts'),
	searchSchema,
	loader: loader013
});
