import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader037 } from '../loaders/loader037.ts';

const searchSchema = type({
	'region-mode': "'all' | 'changed' | 'unchanged' = 'all'"
});

/** The collections view of the boards section. */
export const Route = defineView({
	path: '/boards/collections',
	view: () => import('../app/views/View037.ts'),
	searchSchema,
	loader: loader037
});
