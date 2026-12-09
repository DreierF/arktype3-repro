import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader091 } from '../loaders/loader091.ts';

const searchSchema = type({
	container: "string = ''",
	'preview-mode': "'all' | 'changed' | 'unchanged' = 'all'",
	target: 'string?',
	'column-index': 'number?'
});

/** The labels view of the workspace section. */
export const Route = defineView({
	path: '/workspace/labels',
	view: () => import('../app/views/View091.ts'),
	searchSchema,
	loader: loader091
});
