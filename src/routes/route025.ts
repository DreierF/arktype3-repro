import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader025 } from '../loaders/loader025.ts';

const searchSchema = type({
	'item-index': 'number?',
	legend: 'string?',
	'section-index': 'number?'
});

/** The samples view of the reports section. */
export const Route = defineView({
	path: '/reports/samples',
	view: () => import('../app/views/View025.ts'),
	searchSchema,
	loader: loader025
});
