import { defineView } from '../base/defineView.ts';
import { loader130 } from '../loaders/loader130.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	anchor: v.optional(v.string())
});

/** The preferences view of the user section. */
export const Route = defineView({
	path: '/user/preferences',
	view: () => import('../app/views/View130.ts'),
	searchSchema,
	loader: loader130
});
