import { defineView } from '../base/defineView.ts';
import { loader072 } from '../loaders/loader072.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'anchor-index': v.optional(v.number())
});

/** The imports view of the workspace section. */
export const Route = defineView({
	path: '/workspace/imports',
	view: () => import('../app/views/View072.ts'),
	searchSchema,
	loader: loader072
});
