import { defineView } from '../base/defineView.ts';
import { loader080 } from '../loaders/loader080.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	item: v.optional(v.string())
});

/** The options view of the workspace section. */
export const Route = defineView({
	path: '/workspace/options',
	view: () => import('../app/views/View080.ts'),
	searchSchema,
	loader: loader080
});
