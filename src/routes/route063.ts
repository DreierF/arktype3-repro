import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader063 } from '../loaders/loader063.ts';

const searchSchema = type({
	'show-anchor': 'boolean = false'
});

/** The template-create view of the workspace section. */
export const Route = defineView({
	path: '/workspace/template-create',
	view: () => import('../app/views/View063.ts'),
	searchSchema,
	loader: loader063,
	storedSearchParams: ['show-anchor']
});
