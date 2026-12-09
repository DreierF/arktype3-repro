import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader023 } from '../loaders/loader023.ts';

const searchSchema = type({
	regions: type('string[]').default(() => [])
});

/** The names view of the reports section. */
export const Route = defineView({
	path: '/reports/names',
	view: () => import('../app/views/View023.ts'),
	searchSchema,
	loader: loader023
});
