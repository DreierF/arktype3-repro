import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader068 } from '../loaders/loader068.ts';

const searchSchema = type({
	owner: 'string?'
});

/** The event-tree view of the workspace section. */
export const Route = defineView({
	path: '/workspace/event-tree',
	view: () => import('../app/views/View068.ts'),
	searchSchema,
	loader: loader068
});
