import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader021 } from '../loaders/loader021.ts';

const searchSchema = type({
	goal: 'string?',
	variant: 'string?',
	'show-feature': 'boolean = false'
});

/** The overview view of the reports section. */
export const Route = defineView({
	path: '/reports/overview',
	view: () => import('../app/views/View021.ts'),
	searchSchema,
	loader: loader021,
	storedSearchParams: ['show-feature']
});
