import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader098 } from '../loaders/loader098.ts';

const searchSchema = type({
	'show-scope': 'boolean = false',
	'show-release': 'boolean = true'
});

/** The report-view view of the planning section. */
export const Route = defineView({
	path: '/planning/report-view',
	view: () => import('../app/views/View098.ts'),
	searchSchema,
	loader: loader098,
	storedSearchParams: ['show-scope', 'show-release']
});
