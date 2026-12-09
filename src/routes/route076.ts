import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader076 } from '../loaders/loader076.ts';

const searchSchema = type({
	element: 'string?'
});

/** The rating-copy view of the workspace section. */
export const Route = defineView({
	path: '/workspace/rating-copy',
	view: () => import('../app/views/View076.ts'),
	searchSchema,
	loader: loader076
});
