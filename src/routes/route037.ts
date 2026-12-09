import { defineView } from '../base/defineView.ts';
import { loader037 } from '../loaders/loader037.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'region-mode': v.optional(v.picklist(['all', 'changed', 'unchanged']), 'all')
});

/** The collections view of the boards section. */
export const Route = defineView({
	path: '/boards/collections',
	view: () => import('../app/views/View037.ts'),
	searchSchema,
	loader: loader037
});
