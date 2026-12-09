import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader107 } from '../loaders/loader107.ts';

const searchSchema = type({
	scope: 'string?',
	column: 'string?',
	'layout-index': 'number = 0'
});

/** The goal-edit view of the planning section. */
export const Route = defineView({
	path: '/planning/goal-edit',
	view: () => import('../app/views/View107.ts'),
	searchSchema,
	loader: loader107
});
