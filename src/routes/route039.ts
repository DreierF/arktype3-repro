import { defineView } from '../base/defineView.ts';
import { loader039 } from '../loaders/loader039.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	region: v.optional(v.string())
});

/** The collection-roles view of the boards section. */
export const Route = defineView({
	path: '/boards/collection-roles',
	view: () => import('../app/views/View039.ts'),
	searchSchema,
	loader: loader039
});
