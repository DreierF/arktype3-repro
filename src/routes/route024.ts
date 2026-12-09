import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader024 } from '../loaders/loader024.ts';

const searchSchema = type({
	'show-legend': 'boolean = false'
});

/** The licenses view of the reports section. */
export const Route = defineView({
	path: '/reports/licenses',
	view: () => import('../app/views/View024.ts'),
	searchSchema,
	loader: loader024,
	storedSearchParams: ['show-legend']
});
