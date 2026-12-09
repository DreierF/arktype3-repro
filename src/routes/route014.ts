import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader014 } from '../loaders/loader014.ts';

const searchSchema = type({
	'show-focus': 'boolean = false'
});

/** The backup-status view of the admin section. */
export const Route = defineView({
	path: '/admin/backup-status',
	view: () => import('../app/views/View014.ts'),
	searchSchema,
	loader: loader014,
	storedSearchParams: ['show-focus']
});
