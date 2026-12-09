import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader012 } from '../loaders/loader012.ts';

const searchSchema = type({
	'range-mode': "'table' | 'chart' | 'map' = 'table'"
});

/** The role-edit view of the admin section. */
export const Route = defineView({
	path: '/admin/role-edit',
	view: () => import('../app/views/View012.ts'),
	searchSchema,
	loader: loader012
});
