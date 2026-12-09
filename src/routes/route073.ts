import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader073 } from '../loaders/loader073.ts';

const searchSchema = type({
	'show-node': 'boolean = false'
});

/** The item-descriptions view of the workspace section. */
export const Route = defineView({
	path: '/workspace/item-descriptions',
	view: () => import('../app/views/View073.ts'),
	searchSchema,
	loader: loader073,
	storedSearchParams: ['show-node']
});
