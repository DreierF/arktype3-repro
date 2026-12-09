import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader036 } from '../loaders/loader036.ts';

const searchSchema = type({
	check: 'string?',
	'show-node': 'boolean = false'
});

/** The sharing view of the boards section. */
export const Route = defineView({
	path: '/boards/sharing',
	view: () => import('../app/views/View036.ts'),
	searchSchema,
	loader: loader036,
	storedSearchParams: ['show-node']
});
