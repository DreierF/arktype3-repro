import { defineView } from '../base/defineView.ts';
import { loader102 } from '../loaders/loader102.ts';
import { searchObject } from '../schema/utils.ts';
import * as v from 'valibot';

const searchSchema = searchObject({
	'overlay-mode': v.optional(v.picklist(['list', 'tree']), 'list')
});

/** The reviews view of the planning section. */
export const Route = defineView({
	path: '/planning/reviews',
	view: () => import('../app/views/View102.ts'),
	searchSchema,
	loader: loader102
});
