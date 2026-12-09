import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader078 } from '../loaders/loader078.ts';

const searchSchema = type({
	'check-index': 'number?',
	'show-mode': 'boolean = false',
	'entry-index': 'number = 0',
	variant: 'string?'
});

/** The rating-roles view of the workspace section. */
export const Route = defineView({
	path: '/workspace/rating-roles',
	view: () => import('../app/views/View078.ts'),
	searchSchema,
	loader: loader078,
	storedSearchParams: ['show-mode']
});
