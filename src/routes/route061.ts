import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader061 } from '../loaders/loader061.ts';

const searchSchema = type({
	profile: 'string?',
	widget: 'string?',
	section: 'string?',
	owner: 'string?',
	'show-owner': 'boolean = false',
	snapshot: 'string?'
});

/** The templates view of the workspace section. */
export const Route = defineView({
	path: '/workspace/templates',
	view: () => import('../app/views/View061.ts'),
	searchSchema,
	loader: loader061,
	storedSearchParams: ['show-owner']
});
