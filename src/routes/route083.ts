import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader083 } from '../loaders/loader083.ts';

const searchSchema = type({
	entry: 'string?',
	'focus-mode': "'table' | 'chart' | 'map' = 'table'"
});

/** The agent-create view of the workspace section. */
export const Route = defineView({
	path: '/workspace/agent-create',
	view: () => import('../app/views/View083.ts'),
	searchSchema,
	loader: loader083
});
