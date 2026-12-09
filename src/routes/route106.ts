import { defineView } from '../base/defineView.ts';
import { loader106 } from '../loaders/loader106.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	mode: v.optional(v.string())
});

/** The goals view of the planning section. */
export const Route = defineView({
	path: '/planning/goals',
	view: () => import('../app/views/View106.ts'),
	searchSchema,
	loader: loader106
});
