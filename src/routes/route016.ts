import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader016 } from '../loaders/loader016.ts';

const searchSchema = type({
	'detail-index': 'number?'
});

/** The accounts view of the admin section. */
export const Route = defineView({
	path: '/admin/accounts',
	view: () => import('../app/views/View016.ts'),
	searchSchema,
	loader: loader016
});
