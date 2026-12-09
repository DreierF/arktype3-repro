import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader011 } from '../loaders/loader011.ts';

const searchSchema = type({
	detail: 'string?'
});

/** The roles view of the admin section. */
export const Route = defineView({
	path: '/admin/roles',
	view: () => import('../app/views/View011.ts'),
	searchSchema,
	loader: loader011
});
