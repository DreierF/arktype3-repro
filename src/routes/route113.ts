import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader113 } from '../loaders/loader113.ts';

const searchSchema = type({
	item: 'string?'
});

/** The license view of the system section. */
export const Route = defineView({
	path: '/system/license',
	view: () => import('../app/views/View113.ts'),
	searchSchema,
	loader: loader113
});
