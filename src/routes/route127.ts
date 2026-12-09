import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader127 } from '../loaders/loader127.ts';

const searchSchema = type({
	stage: 'string?'
});

/** The show view of the user section. */
export const Route = defineView({
	path: '/user/show',
	view: () => import('../app/views/View127.ts'),
	searchSchema,
	loader: loader127
});
