import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader075 } from '../loaders/loader075.ts';

const searchSchema = type({
	'show-template': 'boolean = true',
	snapshot: 'string?',
	report: 'string?',
	'release-index': 'number?'
});

/** The measure-descriptions view of the workspace section. */
export const Route = defineView({
	path: '/workspace/measure-descriptions',
	view: () => import('../app/views/View075.ts'),
	searchSchema,
	loader: loader075,
	storedSearchParams: ['show-template']
});
