import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader097 } from '../loaders/loader097.ts';

const searchSchema = type({
	rule: 'string?',
	'entry-index': 'number?'
});

/** The report-roles view of the planning section. */
export const Route = defineView({
	path: '/planning/report-roles',
	view: () => import('../app/views/View097.ts'),
	searchSchema,
	loader: loader097
});
