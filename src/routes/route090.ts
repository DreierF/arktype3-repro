import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader090 } from '../loaders/loader090.ts';

const searchSchema = type({
	'selected-mode': "'list' | 'tree' = 'list'",
	'region-index': 'number?'
});

/** The trigger view of the workspace section. */
export const Route = defineView({
	path: '/workspace/trigger',
	view: () => import('../app/views/View090.ts'),
	searchSchema,
	loader: loader090
});
