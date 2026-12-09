import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader088 } from '../loaders/loader088.ts';

const searchSchema = type({
	'show-selected': 'boolean = true'
});

/** The overview view of the workspace section. */
export const Route = defineView({
	path: '/workspace/overview',
	view: () => import('../app/views/View088.ts'),
	searchSchema,
	loader: loader088,
	storedSearchParams: ['show-selected']
});
