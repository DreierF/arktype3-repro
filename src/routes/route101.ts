import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader101 } from '../loaders/loader101.ts';

const searchSchema = type({
	'show-range': 'boolean = true'
});

/** The review-roles view of the planning section. */
export const Route = defineView({
	path: '/planning/review-roles',
	view: () => import('../app/views/View101.ts'),
	searchSchema,
	loader: loader101,
	storedSearchParams: ['show-range']
});
