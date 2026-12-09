import { defineView } from '../base/defineView.ts';
import { loader113 } from '../loaders/loader113.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	item: v.optional(v.string())
});

/** The license view of the system section. */
export const Route = defineView({
	path: '/system/license',
	view: () => import('../app/views/View113.ts'),
	searchSchema,
	loader: loader113
});
