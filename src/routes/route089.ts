import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader089 } from '../loaders/loader089.ts';

const searchSchema = type({
	'chart-index': 'number?',
	widget: 'string?',
	account: 'string?',
	'feature-index': 'number?',
	'show-version': 'boolean = true',
	profile: 'string?'
});

/** The roles view of the workspace section. */
export const Route = defineView({
	path: '/workspace/roles',
	view: () => import('../app/views/View089.ts'),
	searchSchema,
	loader: loader089,
	storedSearchParams: ['show-version']
});
