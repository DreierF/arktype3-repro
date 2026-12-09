import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader103 } from '../loaders/loader103.ts';

const searchSchema = type({
	channel: 'string?',
	focus: 'string?'
});

/** The task-view view of the planning section. */
export const Route = defineView({
	path: '/planning/task-view',
	view: () => import('../app/views/View103.ts'),
	searchSchema,
	loader: loader103
});
