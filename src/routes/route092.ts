import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader092 } from '../loaders/loader092.ts';

const searchSchema = type({
	container: 'string?',
	preview: 'string?',
	'goal-mode': "'list' | 'tree' = 'list'"
});

/** The webhooks view of the workspace section. */
export const Route = defineView({
	path: '/workspace/webhooks',
	view: () => import('../app/views/View092.ts'),
	searchSchema,
	loader: loader092
});
