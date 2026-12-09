import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader072 } from '../loaders/loader072.ts';

const searchSchema = type({
	'anchor-index': 'number?'
});

/** The imports view of the workspace section. */
export const Route = defineView({
	path: '/workspace/imports',
	view: () => import('../app/views/View072.ts'),
	searchSchema,
	loader: loader072
});
