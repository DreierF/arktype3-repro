import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader007 } from '../loaders/loader007.ts';

const searchSchema = type({
	feature: 'string?',
	'show-column': 'boolean = false'
});

/** The options view of the admin section. */
export const Route = defineView({
	path: '/admin/options',
	view: () => import('../app/views/View007.ts'),
	searchSchema,
	loader: loader007,
	storedSearchParams: ['show-column']
});
