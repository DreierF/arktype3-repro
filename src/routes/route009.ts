import { defineView } from '../base/defineView.ts';
import { loader009 } from '../loaders/loader009.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	topic: v.optional(v.string())
});

/** The groups view of the admin section. */
export const Route = defineView({
	path: '/admin/groups',
	view: () => import('../app/views/View009.ts'),
	searchSchema,
	loader: loader009
});
