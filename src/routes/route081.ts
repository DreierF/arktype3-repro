import { type } from 'arktype';
import { defineView } from '../base/defineView.ts';
import { loader081 } from '../loaders/loader081.ts';

const searchSchema = type({
	selecteds: type('string[]').default(() => [])
});

/** The rollbacks view of the workspace section. */
export const Route = defineView({
	path: '/workspace/rollbacks',
	view: () => import('../app/views/View081.ts'),
	searchSchema,
	loader: loader081
});
