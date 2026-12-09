import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader066 } from '../loaders/loader066.ts';

const searchSchema = type({
	'target-mode': "'overview' | 'details' | 'history' = 'overview'"
});

/** The template-roles view of the workspace section. */
export const Route = defineView({
	path: '/workspace/template-roles',
	view: () => import('../app/views/View066.ts'),
	searchSchema,
	loader: loader066
});
