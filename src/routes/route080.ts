import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader080 } from '../loaders/loader080.ts';

const searchSchema = type({
	item: 'string?'
});

/** The options view of the workspace section. */
export const Route = defineView({
	path: '/workspace/options',
	view: () => import('../app/views/View080.ts'),
	searchSchema,
	loader: loader080
});
