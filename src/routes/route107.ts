import { defineView } from '../base/defineView.ts';
import { loader107 } from '../loaders/loader107.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	scope: v.optional(v.string()),
	column: v.optional(v.string()),
	'layout-index': v.optional(v.number(), 0)
});

/** The goal-edit view of the planning section. */
export const Route = defineView({
	path: '/planning/goal-edit',
	view: () => import('../app/views/View107.ts'),
	searchSchema,
	loader: loader107
});
