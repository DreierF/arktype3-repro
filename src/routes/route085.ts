import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader085 } from '../loaders/loader085.ts';

const searchSchema = type({
	'overlay-index': 'number = 0'
});

/** The agent-roles view of the workspace section. */
export const Route = defineView({
	path: '/workspace/agent-roles',
	view: () => import('../app/views/View085.ts'),
	searchSchema,
	loader: loader085
});
