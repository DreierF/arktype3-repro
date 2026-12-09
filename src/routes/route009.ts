import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader009 } from '../loaders/loader009.ts';

const searchSchema = type({
	topic: 'string?'
});

/** The groups view of the admin section. */
export const Route = defineView({
	path: '/admin/groups',
	view: () => import('../app/views/View009.ts'),
	searchSchema,
	loader: loader009
});
