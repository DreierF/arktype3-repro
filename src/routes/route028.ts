import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader028 } from '../loaders/loader028.ts';

const searchSchema = type({
	section: 'string?'
});

/** The similar view of the reports section. */
export const Route = defineView({
	path: '/reports/similar',
	view: () => import('../app/views/View028.ts'),
	searchSchema,
	loader: loader028
});
