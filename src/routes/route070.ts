import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader070 } from '../loaders/loader070.ts';

const searchSchema = type({
	token: 'string?',
	groupings: type('string[]').default(() => []),
	channel: 'string?'
});

/** The create view of the workspace section. */
export const Route = defineView({
	path: '/workspace/create',
	view: () => import('../app/views/View070.ts'),
	searchSchema,
	loader: loader070
});
