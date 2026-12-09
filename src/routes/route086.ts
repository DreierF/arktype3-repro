import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader086 } from '../loaders/loader086.ts';

const searchSchema = type({
	'variant-index': 'number = 0'
});

/** The agent-run view of the workspace section. */
export const Route = defineView({
	path: '/workspace/agent-run',
	view: () => import('../app/views/View086.ts'),
	searchSchema,
	loader: loader086
});
