import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader104 } from '../loaders/loader104.ts';

const searchSchema = type({
	scope: 'string?',
	snapshot: 'string?',
	target: 'string?'
});

/** The report-present view of the planning section. */
export const Route = defineView({
	path: '/planning/report-present',
	view: () => import('../app/views/View104.ts'),
	searchSchema,
	loader: loader104
});
