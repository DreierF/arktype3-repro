import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader026 } from '../loaders/loader026.ts';

const searchSchema = type({
	'target-index': 'number = 0'
});

/** The strings view of the reports section. */
export const Route = defineView({
	path: '/reports/strings',
	view: () => import('../app/views/View026.ts'),
	searchSchema,
	loader: loader026
});
