import { defineView } from '../base/defineView.ts';
import { loader023 } from '../loaders/loader023.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	regions: v.optional(v.array(v.string()), () => [])
});

/** The names view of the reports section. */
export const Route = defineView({
	path: '/reports/names',
	view: () => import('../app/views/View023.ts'),
	searchSchema,
	loader: loader023
});
