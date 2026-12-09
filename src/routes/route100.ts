import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader100 } from '../loaders/loader100.ts';

const searchSchema = type({
	'profile-index': 'number?',
	widget: 'string?',
	'show-grouping': 'boolean = false'
});

/** The review-edit view of the planning section. */
export const Route = defineView({
	path: '/planning/review-edit',
	view: () => import('../app/views/View100.ts'),
	searchSchema,
	loader: loader100,
	storedSearchParams: ['show-grouping']
});
