import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader064 } from '../loaders/loader064.ts';

const searchSchema = type({
	goal: "string = ''",
	'source-index': 'number = 0',
	'show-anchor': 'boolean = false'
});

/** The template-edit view of the workspace section. */
export const Route = defineView({
	path: '/workspace/template-edit',
	view: () => import('../app/views/View064.ts'),
	searchSchema,
	loader: loader064,
	storedSearchParams: ['show-anchor']
});
