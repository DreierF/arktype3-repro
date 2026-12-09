import { defineView } from '../base/defineView.ts';
import { loader127 } from '../loaders/loader127.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	stage: v.optional(v.string())
});

/** The show view of the user section. */
export const Route = defineView({
	path: '/user/show',
	view: () => import('../app/views/View127.ts'),
	searchSchema,
	loader: loader127
});
