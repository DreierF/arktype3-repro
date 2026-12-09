import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader105 } from '../loaders/loader105.ts';

const searchSchema = type({
	'label-index': 'number = 0'
});

/** The report-print view of the planning section. */
export const Route = defineView({
	path: '/planning/report-print',
	view: () => import('../app/views/View105.ts'),
	searchSchema,
	loader: loader105
});
