import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader027 } from '../loaders/loader027.ts';

const searchSchema = type({
	'show-grouping': 'boolean = true'
});

/** The stack view of the reports section. */
export const Route = defineView({
	path: '/reports/stack',
	view: () => import('../app/views/View027.ts'),
	searchSchema,
	loader: loader027,
	storedSearchParams: ['show-grouping']
});
