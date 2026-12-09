import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader102 } from '../loaders/loader102.ts';

const searchSchema = type({
	'overlay-mode': "'list' | 'tree' = 'list'"
});

/** The reviews view of the planning section. */
export const Route = defineView({
	path: '/planning/reviews',
	view: () => import('../app/views/View102.ts'),
	searchSchema,
	loader: loader102
});
