import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader065 } from '../loaders/loader065.ts';

const searchSchema = type({
	widgets: type('string[]').default(() => [])
});

/** The template-history view of the workspace section. */
export const Route = defineView({
	path: '/workspace/template-history',
	view: () => import('../app/views/View065.ts'),
	searchSchema,
	loader: loader065
});
