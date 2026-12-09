import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader082 } from '../loaders/loader082.ts';

const searchSchema = type({
	node: 'string?',
	'show-grouping': 'boolean = false',
	'reviewer-index': 'number?',
	'connector-index': 'number = 0'
});

/** The agent-config view of the workspace section. */
export const Route = defineView({
	path: '/workspace/agent-config',
	view: () => import('../app/views/View082.ts'),
	searchSchema,
	loader: loader082,
	storedSearchParams: ['show-grouping']
});
