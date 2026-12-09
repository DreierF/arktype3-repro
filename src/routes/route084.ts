import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader084 } from '../loaders/loader084.ts';

const searchSchema = type({
	layout: 'string?',
	range: "string = ''",
	items: type('string[]').default(() => [])
});

/** The agent-edit view of the workspace section. */
export const Route = defineView({
	path: '/workspace/agent-edit',
	view: () => import('../app/views/View084.ts'),
	searchSchema,
	loader: loader084
});
