import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader106 } from '../loaders/loader106.ts';

const searchSchema = type({
	mode: 'string?'
});

/** The goals view of the planning section. */
export const Route = defineView({
	path: '/planning/goals',
	view: () => import('../app/views/View106.ts'),
	searchSchema,
	loader: loader106
});
