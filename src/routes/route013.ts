import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader013 } from '../loaders/loader013.ts';

const searchSchema = type({
	scope: 'string?'
});

/** The backups view of the admin section. */
export const Route = defineView({
	path: '/admin/backups',
	view: () => import('../app/views/View013.ts'),
	searchSchema,
	loader: loader013
});
