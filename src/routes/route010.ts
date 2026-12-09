import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader010 } from '../loaders/loader010.ts';

const searchSchema = type({
	owner: 'string?'
});

/** The group-edit view of the admin section. */
export const Route = defineView({
	path: '/admin/group-edit',
	view: () => import('../app/views/View010.ts'),
	searchSchema,
	loader: loader010
});
