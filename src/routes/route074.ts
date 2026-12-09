import { defineView } from '../base/defineView.ts';
import { loader074 } from '../loaders/loader074.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	node: v.optional(v.string(), '')
});

/** The measure-description-edit view of the workspace section. */
export const Route = defineView({
	path: '/workspace/measure-description-edit',
	view: () => import('../app/views/View074.ts'),
	searchSchema,
	loader: loader074
});
