import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader071 } from '../loaders/loader071.ts';

const searchSchema = type({
	'show-channel': 'boolean = false'
});

/** The edit view of the workspace section. */
export const Route = defineView({
	path: '/workspace/edit',
	view: () => import('../app/views/View071.ts'),
	searchSchema,
	loader: loader071,
	storedSearchParams: ['show-channel']
});
