import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader131 } from '../loaders/loader131.ts';

const searchSchema = type({
	item: 'string?'
});

/** The sessions view of the user section. */
export const Route = defineView({
	path: '/user/sessions',
	view: () => import('../app/views/View131.ts'),
	searchSchema,
	loader: loader131
});
